import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { checkDistributedRateLimit, prisma } from '@bitgard/database';
import { z } from 'zod';
import {
  hashOtpSecret,
  sendCheckoutOtpEmail,
  verifyEmailSyntaxAndMx,
  verifyOtpHash,
} from '@/lib/checkout-email-otp';
import {
  getSubscriberVigilDownloadUrls,
  isVigilSubscriptionActive,
  maskVigilLicenseKey,
  matchesVigilLicenseKey,
} from '@/lib/vigil-releases';

export const dynamic = 'force-dynamic';

const MAX_OTP_ATTEMPTS = 5;

const requestSchema = z.discriminatedUnion('action', [
  z.object({
    action: z.literal('send_otp'),
    email: z.string().trim().email('Please enter your subscriber email address.').max(254),
  }),
  z.object({
    action: z.literal('verify_otp'),
    email: z.string().trim().email('Please enter your subscriber email address.').max(254),
    otpCode: z.string().trim().regex(/^\d{6}$/, 'Please enter the 6-digit verification code.'),
  }),
  z.object({
    action: z.literal('verify_license'),
    email: z.string().trim().email('Please enter your subscriber email address.').max(254),
    licenseKey: z.string().trim().min(6, 'Please enter your Vigil license key.').max(120),
  }),
]);

function getClientIp(request: Request): string {
  return (
    request.headers.get('x-real-ip')?.trim() ||
    request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
    'unknown'
  );
}

function getOtpKeyForDownloads(email: string): string {
  return `dl:${email.toLowerCase()}`;
}

function resolveVigilPortalBase(): string {
  const syncUrl =
    process.env.VIGIL_SYNC_URL?.trim() ||
    'https://vigil.bitgard.tech/api/bitgard/subscription-sync';
  try {
    return new URL(syncUrl).origin;
  } catch {
    return 'https://vigil.bitgard.tech';
  }
}

async function buildUnlockedDownloadResponse(sub: {
  email: string;
  companyName: string;
  tier: string;
  billingCycle: string;
  status: string;
  licenseKey: string;
}) {
  const downloadUrls = await getSubscriberVigilDownloadUrls(sub.tier);
  const portalBase = resolveVigilPortalBase();
  return NextResponse.json(
    {
      success: true,
      verified: true,
      subscriber: {
        email: sub.email,
        companyName: sub.companyName,
        tier: sub.tier,
        billingCycle: sub.billingCycle,
        status: sub.status,
        licenseHint: maskVigilLicenseKey(sub.licenseKey),
      },
      portalLoginUrl: `${portalBase}/login`,
      forgotPasswordUrl: `${portalBase}/forgot-password`,
      downloadUrls,
    },
    { headers: { 'Cache-Control': 'no-store' } }
  );
}

export async function POST(request: Request) {
  try {
    const clientIp = getClientIp(request);
    const ipRl = await checkDistributedRateLimit(`vigil-dl-ip:${clientIp}`, 25, 15 * 60 * 1000);
    if (ipRl.limited) {
      return NextResponse.json(
        { success: false, error: 'Too many requests. Please wait a few minutes and try again.' },
        { status: 429, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = requestSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid request payload.' },
        { status: 400, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const data = parsed.data;
    const normalizedEmail = data.email.trim().toLowerCase();

    if (data.action === 'send_otp') {
      const emailCheck = await verifyEmailSyntaxAndMx(normalizedEmail);
      if (!emailCheck.valid) {
        return NextResponse.json(
          { success: false, error: emailCheck.error },
          { status: 400, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const emailRl = await checkDistributedRateLimit(
        `vigil-dl-send:${emailCheck.normalizedEmail}`,
        5,
        15 * 60 * 1000
      );
      if (emailRl.limited) {
        return NextResponse.json(
          { success: false, error: 'Too many codes requested for this email. Please wait 15 minutes.' },
          { status: 429, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const subscription = await prisma.vigilSubscription.findUnique({
        where: { email: emailCheck.normalizedEmail },
      });

      // Avoid leaking subscriber status before email ownership is verified.
      if (!subscription || !isVigilSubscriptionActive(subscription)) {
        return NextResponse.json(
          {
            success: true,
            message:
              'If an active Vigil subscription is registered to this email, a 6-digit download verification code has been sent.',
          },
          { headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const otpCode = crypto.randomInt(100000, 1000000).toString();
      const otpScopeKey = getOtpKeyForDownloads(emailCheck.normalizedEmail);
      const otpHash = hashOtpSecret(`${otpScopeKey}:${otpCode}`);
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      await prisma.checkoutEmailVerification.upsert({
        where: { email: otpScopeKey },
        update: {
          otpHash,
          attempts: 0,
          verifiedTokenHash: null,
          verifiedAt: null,
          expiresAt,
        },
        create: {
          email: otpScopeKey,
          otpHash,
          attempts: 0,
          expiresAt,
        },
      });

      const mailResult = await sendCheckoutOtpEmail({
        to: emailCheck.normalizedEmail,
        otpCode,
        companyName: subscription.companyName,
        contactName: subscription.contactName ?? undefined,
        purpose: 'downloads',
      });

      if (!mailResult.success) {
        return NextResponse.json(
          { success: false, error: mailResult.error },
          { status: mailResult.isConfigError ? 503 : 502, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message:
            'If an active Vigil subscription is registered to this email, a 6-digit download verification code has been sent.',
          ...(mailResult.devFallback && mailResult.devOtpCode
            ? { devOtpCode: mailResult.devOtpCode }
            : {}),
        },
        { headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (data.action === 'verify_otp') {
      const otpScopeKey = getOtpKeyForDownloads(normalizedEmail);
      const record = await prisma.checkoutEmailVerification.findUnique({
        where: { email: otpScopeKey },
      });

      if (!record || !record.otpHash) {
        return NextResponse.json(
          { success: false, error: 'No active verification code found. Please request a new code.' },
          { status: 400, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      if (record.expiresAt < new Date()) {
        return NextResponse.json(
          { success: false, error: 'Verification code expired. Please request a new code.' },
          { status: 400, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      if (record.attempts >= MAX_OTP_ATTEMPTS) {
        return NextResponse.json(
          { success: false, error: 'Maximum verification attempts exceeded. Request a new code.' },
          { status: 429, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      const isMatch = verifyOtpHash(`${otpScopeKey}:${data.otpCode}`, record.otpHash);
      if (!isMatch) {
        const nextAttempts = record.attempts + 1;
        await prisma.checkoutEmailVerification.update({
          where: { email: otpScopeKey },
          data: {
            attempts: nextAttempts,
            ...(nextAttempts >= MAX_OTP_ATTEMPTS ? { otpHash: '' } : {}),
          },
        });
        return NextResponse.json(
          { success: false, error: 'Incorrect verification code. Please check your email and try again.' },
          { status: 400, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      await prisma.checkoutEmailVerification.update({
        where: { email: otpScopeKey },
        data: { otpHash: '', verifiedAt: new Date() },
      });

      const subscription = await prisma.vigilSubscription.findUnique({
        where: { email: normalizedEmail },
      });

      if (!subscription || !isVigilSubscriptionActive(subscription)) {
        return NextResponse.json(
          {
            success: false,
            error:
              'Your subscription is not currently active. Please renew your plan or contact Bitgard support.',
          },
          { status: 403, headers: { 'Cache-Control': 'no-store' } }
        );
      }

      return buildUnlockedDownloadResponse(subscription);
    }

    // action === 'verify_license'
    const keyRl = await checkDistributedRateLimit(
      `vigil-dl-key:${normalizedEmail}`,
      10,
      15 * 60 * 1000
    );
    if (keyRl.limited) {
      return NextResponse.json(
        { success: false, error: 'Too many verification attempts. Please wait 15 minutes.' },
        { status: 429, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    const subscription = await prisma.vigilSubscription.findUnique({
      where: { email: normalizedEmail },
    });

    if (!subscription || !matchesVigilLicenseKey(data.licenseKey, subscription.licenseKey)) {
      return NextResponse.json(
        {
          success: false,
          error: 'Subscriber email or license key is incorrect. You can also verify via Email OTP.',
        },
        { status: 401, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    if (!isVigilSubscriptionActive(subscription)) {
      return NextResponse.json(
        {
          success: false,
          error:
            'Your Vigil subscription is currently inactive or expired. Please renew to unlock installer downloads.',
        },
        { status: 403, headers: { 'Cache-Control': 'no-store' } }
      );
    }

    return buildUnlockedDownloadResponse(subscription);
  } catch (error) {
    console.error('Subscriber download verification error:', error);
    return NextResponse.json(
      { success: false, error: 'Failed to verify subscriber access. Please try again.' },
      { status: 500, headers: { 'Cache-Control': 'no-store' } }
    );
  }
}
