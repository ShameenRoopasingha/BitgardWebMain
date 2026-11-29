import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { checkDistributedRateLimit, prisma } from '@bitgard/database';
import { z } from 'zod';
import {
  hashOtpSecret,
  sendCheckoutOtpEmail,
  verifyEmailSyntaxAndMx,
} from '@/lib/checkout-email-otp';

const sendOtpSchema = z.object({
  email: z.string().trim().email('Please enter a valid email address.').max(254),
  companyName: z.string().trim().max(120).optional(),
  contactName: z.string().trim().max(120).optional(),
});

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get('x-real-ip')?.trim() ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    const ipRl = await checkDistributedRateLimit(`dodo-otp-send-ip:${clientIp}`, 10, 15 * 60 * 1000);
    if (ipRl.limited) {
      return NextResponse.json(
        { success: false, error: 'Too many verification code requests. Please wait a few minutes.' },
        { status: 429 }
      );
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = sendOtpSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid email address.' },
        { status: 400 }
      );
    }

    const emailCheck = await verifyEmailSyntaxAndMx(parsed.data.email);
    if (!emailCheck.valid) {
      return NextResponse.json({ success: false, error: emailCheck.error }, { status: 400 });
    }

    const email = emailCheck.normalizedEmail;
    const emailRl = await checkDistributedRateLimit(`dodo-otp-send-email:${email}`, 5, 15 * 60 * 1000);
    if (emailRl.limited) {
      return NextResponse.json(
        { success: false, error: 'Verification code limit reached for this email. Please wait 15 minutes.' },
        { status: 429 }
      );
    }

    const otpCode = crypto.randomInt(100000, 1000000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes
    const otpHash = hashOtpSecret(`${email}:${otpCode}`);

    await prisma.checkoutEmailVerification
      .deleteMany({ where: { expiresAt: { lt: new Date() } } })
      .catch(() => {});

    await prisma.checkoutEmailVerification.upsert({
      where: { email },
      update: {
        otpHash,
        attempts: 0,
        verifiedTokenHash: null,
        verifiedAt: null,
        expiresAt,
      },
      create: {
        email,
        otpHash,
        attempts: 0,
        expiresAt,
      },
    });

    const mailResult = await sendCheckoutOtpEmail({
      to: email,
      otpCode,
      companyName: parsed.data.companyName,
      contactName: parsed.data.contactName,
    });

    if (!mailResult.success) {
      return NextResponse.json(
        { success: false, error: mailResult.error },
        { status: mailResult.isConfigError ? 503 : 502 }
      );
    }

    return NextResponse.json(
      {
        success: true,
        message: `A 6-digit verification code has been sent to ${email}.`,
        ...(mailResult.devFallback && process.env.NODE_ENV !== 'production'
          ? { devOtpCode: mailResult.devOtpCode }
          : {}),
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Pre-checkout OTP send error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to send verification code.' },
      { status: 500 }
    );
  }
}
