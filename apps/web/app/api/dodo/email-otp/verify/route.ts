import crypto from 'crypto';
import { NextResponse } from 'next/server';
import { checkDistributedRateLimit, prisma } from '@bitgard/database';
import { z } from 'zod';
import { hashOtpSecret, verifyOtpHash } from '@/lib/checkout-email-otp';

const MAX_OTP_ATTEMPTS = 5;

const verifyOtpSchema = z.object({
  email: z.string().trim().email('Valid email is required.').max(254),
  otpCode: z.string().trim().regex(/^\d{6}$/, 'Please enter the 6-digit verification code.'),
});

export async function POST(request: Request) {
  try {
    const clientIp =
      request.headers.get('x-real-ip')?.trim() ||
      request.headers.get('x-forwarded-for')?.split(',')[0]?.trim() ||
      'unknown';

    const ipRl = await checkDistributedRateLimit(`dodo-otp-verify:${clientIp}`, 25, 15 * 60 * 1000);
    if (ipRl.limited) {
      return NextResponse.json(
        { success: false, error: 'Too many verification attempts. Please try again later.' },
        { status: 429 }
      );
    }

    const rawBody = await request.json().catch(() => null);
    const parsed = verifyOtpSchema.safeParse(rawBody);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: parsed.error.issues[0]?.message || 'Invalid verification code.' },
        { status: 400 }
      );
    }

    const email = parsed.data.email.toLowerCase();
    const record = await prisma.checkoutEmailVerification.findUnique({ where: { email } });

    if (!record || !record.otpHash) {
      return NextResponse.json(
        { success: false, error: 'No active verification code found. Please request a new code.' },
        { status: 400 }
      );
    }

    if (record.expiresAt < new Date()) {
      return NextResponse.json(
        { success: false, error: 'Verification code expired. Please request a new code.' },
        { status: 400 }
      );
    }

    if (record.attempts >= MAX_OTP_ATTEMPTS) {
      return NextResponse.json(
        { success: false, error: 'Too many failed attempts. Please request a new verification code.' },
        { status: 429 }
      );
    }

    const isMatch = verifyOtpHash(`${email}:${parsed.data.otpCode}`, record.otpHash);
    if (!isMatch) {
      const nextAttempts = record.attempts + 1;
      await prisma.checkoutEmailVerification.update({
        where: { email },
        data: {
          attempts: nextAttempts,
          ...(nextAttempts >= MAX_OTP_ATTEMPTS ? { otpHash: '' } : {}),
        },
      });
      return NextResponse.json(
        {
          success: false,
          error:
            nextAttempts >= MAX_OTP_ATTEMPTS
              ? 'Maximum attempts exceeded. Please request a new verification code.'
              : 'Incorrect verification code. Please check your inbox and try again.',
        },
        { status: 400 }
      );
    }

    const verificationToken = crypto.randomBytes(32).toString('hex');
    const checkoutWindowExpires = new Date(Date.now() + 30 * 60 * 1000); // 30 minutes to finish checkout

    await prisma.checkoutEmailVerification.update({
      where: { email },
      data: {
        otpHash: '',
        attempts: 0,
        verifiedTokenHash: hashOtpSecret(`${email}:${verificationToken}`),
        verifiedAt: new Date(),
        expiresAt: checkoutWindowExpires,
      },
    });

    return NextResponse.json(
      {
        success: true,
        email,
        verificationToken,
      },
      { headers: { 'Cache-Control': 'no-store' } }
    );
  } catch (err) {
    console.error('Pre-checkout OTP verify error:', err);
    return NextResponse.json(
      { success: false, error: 'Failed to verify code.' },
      { status: 500 }
    );
  }
}
