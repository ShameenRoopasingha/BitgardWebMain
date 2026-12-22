import crypto from "crypto";
import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import {
  checkDistributedRateLimit,
  timingSafeEqualStrings,
} from "@bitgard/database";
import { prisma } from "@/lib/db";

const requestResetSchema = z.object({
  action: z.literal("request"),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
});

const confirmResetSchema = z.object({
  action: z.literal("reset"),
  email: z.string().trim().email("Please enter a valid email address.").max(254),
  code: z.string().trim().regex(/^\d{6}$/, "Enter the 6-digit reset code."),
  newPassword: z
    .string()
    .min(8, "New password must be at least 8 characters long.")
    .max(128, "Password is too long."),
});

const forgotPasswordSchema = z.discriminatedUnion("action", [
  requestResetSchema,
  confirmResetSchema,
]);

function getOtpPepper(): string {
  const pepper =
    process.env.CMS_JWT_SECRET?.trim() ||
    process.env.AUTH_SECRET?.trim() ||
    process.env.BITGARD_SYNC_SECRET?.trim() ||
    "";
  if (!pepper && process.env.NODE_ENV === "production") {
    throw new Error("CMS_JWT_SECRET or AUTH_SECRET must be set in production.");
  }
  return pepper || "dev-only-bitgard-cms-reset-pepper";
}

function hashResetCode(email: string, code: string): string {
  return crypto
    .createHmac("sha256", getOtpPepper())
    .update(`cms-reset:${email.toLowerCase()}:${code.trim()}`, "utf8")
    .digest("hex");
}

function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

async function sendPasswordResetEmail(to: string, name: string, code: string): Promise<{
  success: boolean;
  error?: string;
  devFallback?: boolean;
}> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const hasRealResendKey = Boolean(resendKey && resendKey !== "re_123456789");

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#e5e5e5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;margin:0 auto;background:#111111;border:1px solid rgba(59,130,246,0.35);border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:24px;background:linear-gradient(135deg,#18181b 0%,#09090b 100%);border-bottom:1px solid rgba(255,255,255,0.08);">
        <div style="font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#3b82f6;">BITGARD CMS &bull; SECURITY</div>
        <h1 style="margin:8px 0 0;font-size:20px;color:#ffffff;">Reset your admin password</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#d4d4d8;">
          Hello ${escapeHtml(name || "Admin")}, enter this 6-digit verification code in the Bitgard CMS Mobile app to reset your password:
        </p>
        <div style="margin:20px 0;padding:18px;text-align:center;background:#09090b;border:1px solid rgba(59,130,246,0.45);border-radius:12px;">
          <div style="font-size:32px;font-weight:800;letter-spacing:8px;color:#3b82f6;font-family:monospace;">${escapeHtml(code)}</div>
          <div style="margin-top:8px;font-size:12px;color:#a1a1aa;">Expires in 10 minutes</div>
        </div>
        <p style="margin:0;font-size:12px;line-height:1.5;color:#71717a;">
          If you did not request a CMS password reset, you can safely ignore this email.
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  if (hasRealResendKey && resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || "Bitgard Security <noreply@bitgard.tech>";
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [to],
          subject: `${code} — Bitgard CMS Password Reset Code`,
          html,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        console.error("CMS reset email Resend error:", res.status, body);
        return { success: false, error: body.message || "Failed to send reset email." };
      }
      return { success: true };
    } catch (err) {
      console.error("CMS reset email error:", err);
      return { success: false, error: "Temporary email delivery error. Please try again." };
    }
  }

  if (process.env.NODE_ENV !== "production") {
    console.info(`\n[DEV CMS PASSWORD RESET] Email: ${to} | Code: ${code}\n`);
    return { success: true, devFallback: true };
  }

  return {
    success: false,
    error: "Email service (RESEND_API_KEY) is not configured on the CMS server.",
  };
}

export async function POST(request: Request) {
  try {
    const ip =
      request.headers.get("x-real-ip")?.trim() ||
      request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
      "unknown";

    const ipRl = await checkDistributedRateLimit(`cms_pw_reset_ip:${ip}`, 10, 15 * 60 * 1000);
    if (ipRl.limited) {
      return NextResponse.json(
        { error: "Too many password reset requests. Please try again in 15 minutes." },
        { status: 429 }
      );
    }

    const body = await request.json().catch(() => null);
    const parsed = forgotPasswordSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid request payload." },
        { status: 400 }
      );
    }

    const data = parsed.data;
    const email = data.email.toLowerCase();
    const recordKey = `cms-reset:${email}`;

    if (data.action === "request") {
      const emailRl = await checkDistributedRateLimit(`cms_pw_reset_req:${email}`, 3, 15 * 60 * 1000);
      if (emailRl.limited) {
        return NextResponse.json(
          { error: "Reset code limit reached for this email. Please wait 15 minutes." },
          { status: 429 }
        );
      }

      const admin = await prisma.admin.findUnique({
        where: { email },
        select: { id: true, name: true, email: true },
      });

      const genericMessage =
        "If an admin account exists for this email, a 6-digit reset code has been sent.";

      if (!admin) {
        return NextResponse.json(
          { success: true, message: genericMessage },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      const code = crypto.randomInt(100000, 1000000).toString();
      const otpHash = hashResetCode(email, code);
      const expiresAt = new Date(Date.now() + 10 * 60 * 1000);

      await prisma.checkoutEmailVerification.upsert({
        where: { email: recordKey },
        update: {
          otpHash,
          attempts: 0,
          verifiedAt: null,
          verifiedTokenHash: null,
          expiresAt,
        },
        create: {
          email: recordKey,
          otpHash,
          attempts: 0,
          expiresAt,
        },
      });

      const mail = await sendPasswordResetEmail(admin.email, admin.name, code);
      if (!mail.success) {
        return NextResponse.json(
          { error: mail.error || "Failed to send reset email." },
          { status: 502 }
        );
      }

      return NextResponse.json(
        {
          success: true,
          message: genericMessage,
          ...(mail.devFallback && process.env.NODE_ENV !== "production"
            ? { devCode: code }
            : {}),
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    // Confirm reset with 6-digit code
    const record = await prisma.checkoutEmailVerification.findUnique({
      where: { email: recordKey },
    });

    if (!record || record.expiresAt < new Date()) {
      return NextResponse.json(
        { error: "Reset code has expired or is invalid. Please request a new code." },
        { status: 400 }
      );
    }

    if (record.attempts >= 5) {
      await prisma.checkoutEmailVerification.delete({ where: { email: recordKey } }).catch(() => {});
      return NextResponse.json(
        { error: "Too many incorrect attempts. Please request a new reset code." },
        { status: 429 }
      );
    }

    const expectedHash = hashResetCode(email, data.code);
    if (!timingSafeEqualStrings(expectedHash, record.otpHash)) {
      await prisma.checkoutEmailVerification.update({
        where: { email: recordKey },
        data: { attempts: { increment: 1 } },
      });
      return NextResponse.json(
        { error: "Invalid 6-digit reset code. Please check your email and try again." },
        { status: 400 }
      );
    }

    const admin = await prisma.admin.findUnique({
      where: { email },
      select: { id: true },
    });
    if (!admin) {
      return NextResponse.json({ error: "Account not found." }, { status: 404 });
    }

    const passwordHash = await bcrypt.hash(data.newPassword, 12);
    await prisma.$transaction([
      prisma.admin.update({
        where: { id: admin.id },
        data: {
          passwordHash,
          tokenVersion: { increment: 1 },
        },
      }),
      prisma.checkoutEmailVerification.delete({
        where: { email: recordKey },
      }),
    ]);

    return NextResponse.json(
      {
        success: true,
        message: "Password reset successfully. You can now sign in with your new password.",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch (error) {
    console.error("CMS forgot-password error:", error);
    return NextResponse.json(
      { error: "Failed to process password reset request." },
      { status: 500 }
    );
  }
}
