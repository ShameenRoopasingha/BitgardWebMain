import crypto from 'crypto';
import dns from 'dns';
import { timingSafeEqualStrings } from '@bitgard/database';

const DISPOSABLE_DOMAINS: ReadonlySet<string> = new Set([
  '10minutemail.com',
  '10minutemail.net',
  '20minutemail.it',
  'burnermail.io',
  'crazymailing.com',
  'dispostable.com',
  'dropmail.me',
  'fakemailgenerator.com',
  'getairmail.com',
  'guerrillamail.biz',
  'guerrillamail.block',
  'guerrillamail.com',
  'guerrillamail.de',
  'guerrillamail.net',
  'guerrillamail.org',
  'guerrillamailblock.com',
  'inboxkitten.com',
  'mailcatch.com',
  'maildrop.cc',
  'mailinator.com',
  'mailnesia.com',
  'mohmal.com',
  'mytrashmail.com',
  'nada.ltd',
  'sharklasers.com',
  'spam4.me',
  'spambog.com',
  'temp-mail.org',
  'temp-mail.ru',
  'tempail.com',
  'tempmail.com',
  'tempmail.net',
  'throwawaymail.com',
  'trashmail.com',
  'trashmail.net',
  'yopmail.com',
  'yopmail.fr',
  'yopmail.net',
]);

const DOMAIN_TYPO_MAP: Record<string, string> = {
  'gmil.com': 'gmail.com',
  'gmai.com': 'gmail.com',
  'gmial.com': 'gmail.com',
  'gmaill.com': 'gmail.com',
  'yaho.com': 'yahoo.com',
  'yahooo.com': 'yahoo.com',
  'hotmial.com': 'hotmail.com',
  'hotmaill.com': 'hotmail.com',
  'outlok.com': 'outlook.com',
};

const EMAIL_REGEX =
  /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]{0,61}[a-zA-Z0-9])?)+$/;

export const CHECKOUT_SESSION_COOKIE = 'bitgard_checkout_sid';

function getOtpPepper(): string {
  const pepper =
    process.env.AUTH_SECRET?.trim() ||
    process.env.BITGARD_SYNC_SECRET?.trim() ||
    '';
  if (!pepper && process.env.NODE_ENV === 'production') {
    throw new Error('SECURITY ERROR: AUTH_SECRET or BITGARD_SYNC_SECRET must be set in production.');
  }
  return pepper || 'dev-only-bitgard-otp-pepper';
}

export function hashOtpSecret(value: string): string {
  const pepper = getOtpPepper();
  const normalized = value.trim();
  return crypto.createHmac('sha256', pepper).update(normalized, 'utf8').digest('hex');
}

export function verifyOtpHash(provided: string, expectedHash: string): boolean {
  return timingSafeEqualStrings(hashOtpSecret(provided), expectedHash);
}

export function signCheckoutSessionCookieValue(sessionId: string): string {
  const cleanId = sessionId.trim();
  return `${cleanId}.${hashOtpSecret(`checkout-sid:${cleanId}`)}`;
}

export function verifyCheckoutSessionCookieValue(
  rawCookieHeader: string | null,
  sessionId: string
): boolean {
  if (!rawCookieHeader || !sessionId) return false;
  const cookiesList = rawCookieHeader.split(';');
  let cookieVal = '';
  for (const part of cookiesList) {
    const idx = part.indexOf('=');
    if (idx <= 0) continue;
    const name = part.slice(0, idx).trim();
    if (name === CHECKOUT_SESSION_COOKIE) {
      cookieVal = decodeURIComponent(part.slice(idx + 1).trim());
      break;
    }
  }
  if (!cookieVal) return false;
  const expected = signCheckoutSessionCookieValue(sessionId);
  return timingSafeEqualStrings(cookieVal, expected);
}

async function hasDomainMxRecord(domain: string, timeoutMs = 3500): Promise<boolean> {
  const cleanDomain = domain.trim().toLowerCase();
  if (!cleanDomain) return false;
  try {
    const mxPromise = dns.promises.resolveMx(cleanDomain);
    const timeoutPromise = new Promise<never>((_, reject) =>
      setTimeout(() => reject(new Error('DNS MX timeout')), timeoutMs)
    );
    const records = await Promise.race([mxPromise, timeoutPromise]);
    return Array.isArray(records) && records.length > 0;
  } catch (err: unknown) {
    const code = (err as { code?: string } | null)?.code;
    if (code === 'ENOTFOUND' || code === 'ENODATA' || code === 'SERVFAIL') {
      return false;
    }
    try {
      const aRecords = await dns.promises.resolve4(cleanDomain);
      return Array.isArray(aRecords) && aRecords.length > 0;
    } catch {
      return false;
    }
  }
}

export async function verifyEmailSyntaxAndMx(
  rawEmail: string
): Promise<{ valid: true; normalizedEmail: string } | { valid: false; error: string }> {
  const normalizedEmail = rawEmail.trim().toLowerCase();
  if (!normalizedEmail || normalizedEmail.length > 254 || !EMAIL_REGEX.test(normalizedEmail)) {
    return { valid: false, error: 'Please enter a valid business email address.' };
  }

  const parts = normalizedEmail.split('@');
  if (parts.length !== 2) {
    return { valid: false, error: 'Please enter a valid email address.' };
  }
  const [localPart, domain] = parts;
  if (!localPart || !domain || !domain.includes('.')) {
    return { valid: false, error: 'Email domain is incomplete.' };
  }

  if (DOMAIN_TYPO_MAP[domain]) {
    return {
      valid: false,
      error: `Possible typo in email domain. Did you mean ${localPart}@${DOMAIN_TYPO_MAP[domain]}?`,
    };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      valid: false,
      error: 'Temporary or disposable email addresses are not permitted for commercial licenses.',
    };
  }

  const hasMx = await hasDomainMxRecord(domain);
  if (!hasMx) {
    return {
      valid: false,
      error: `The domain "${domain}" cannot receive emails (no mail server found). Please check for typos.`,
    };
  }

  return { valid: true, normalizedEmail };
}

function escapeHtml(text: string): string {
  return text
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;')
    .replace(/'/g, '&#39;');
}

export async function sendCheckoutOtpEmail(options: {
  to: string;
  otpCode: string;
  companyName?: string;
  contactName?: string;
  purpose?: 'checkout' | 'downloads';
}): Promise<
  | { success: true; devFallback?: boolean; devOtpCode?: string }
  | { success: false; error: string; isConfigError?: boolean }
> {
  const resendKey = process.env.RESEND_API_KEY?.trim();
  const hasRealResendKey = Boolean(resendKey && resendKey !== 're_123456789');
  const isDownloadPurpose = options.purpose === 'downloads';

  const recipientLabel = escapeHtml(options.contactName?.trim() || options.companyName?.trim() || 'Operator');
  const badgeText = isDownloadPurpose
    ? 'BITGARD &bull; VIGIL SUBSCRIBER PORTAL'
    : 'BITGARD &bull; VIGIL LICENSE CHECKOUT';
  const headingText = isDownloadPurpose
    ? 'Unlock Vigil software downloads'
    : 'Verify your email address';
  const bodyLeadText = isDownloadPurpose
    ? `Hello ${recipientLabel}, enter this 6-digit verification code on the Bitgard download portal to unlock your Vigil Admin Desktop (.exe / .msi) and Vigil Driver Mobile App (.apk) downloads:`
    : `Hello ${recipientLabel}, enter this 6-digit verification code on the Bitgard checkout page to confirm your Vigil workspace email before payment:`;
  const footerText = isDownloadPurpose
    ? 'If you did not request subscriber installer access, you can safely ignore this email.'
    : 'If you did not initiate this Vigil subscription checkout, you can safely ignore this email.';
  const subjectText = isDownloadPurpose
    ? `${options.otpCode} — Bitgard Vigil Subscriber Download Code`
    : `${options.otpCode} — Bitgard Vigil Email Verification Code`;

  const html = `<!DOCTYPE html>
<html lang="en">
<body style="margin:0;padding:24px;background:#0a0a0a;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Arial,sans-serif;color:#e5e5e5;">
  <table width="100%" cellpadding="0" cellspacing="0" style="max-width:520px;margin:0 auto;background:#111111;border:1px solid rgba(232,115,42,0.35);border-radius:16px;overflow:hidden;">
    <tr>
      <td style="padding:24px;background:linear-gradient(135deg,#18181b 0%,#09090b 100%);border-bottom:1px solid rgba(255,255,255,0.08);">
        <div style="font-size:12px;font-weight:800;letter-spacing:1.5px;text-transform:uppercase;color:#e8732a;">${badgeText}</div>
        <h1 style="margin:8px 0 0;font-size:20px;color:#ffffff;">${headingText}</h1>
      </td>
    </tr>
    <tr>
      <td style="padding:24px;">
        <p style="margin:0 0 16px;font-size:14px;line-height:1.6;color:#d4d4d8;">
          ${bodyLeadText}
        </p>
        <div style="margin:20px 0;padding:18px;text-align:center;background:#09090b;border:1px solid rgba(232,115,42,0.45);border-radius:12px;">
          <div style="font-size:32px;font-weight:800;letter-spacing:8px;color:#e8732a;font-family:monospace;">${escapeHtml(options.otpCode)}</div>
          <div style="margin-top:8px;font-size:12px;color:#a1a1aa;">Expires in 10 minutes</div>
        </div>
        <p style="margin:0;font-size:12px;line-height:1.5;color:#71717a;">
          ${footerText}
        </p>
      </td>
    </tr>
  </table>
</body>
</html>`;

  if (hasRealResendKey && resendKey) {
    const fromEmail =
      process.env.RESEND_FROM_EMAIL?.trim() || 'Bitgard Security <noreply@bitgard.tech>';
    try {
      const res = await fetch('https://api.resend.com/emails', {
        method: 'POST',
        headers: {
          Authorization: `Bearer ${resendKey}`,
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          from: fromEmail,
          to: [options.to],
          subject: subjectText,
          html,
        }),
        signal: AbortSignal.timeout(10000),
      });

      if (!res.ok) {
        const body = (await res.json().catch(() => ({}))) as { message?: string };
        console.error('Resend checkout OTP dispatch error:', res.status, body);
        return {
          success: false,
          error: body.message || 'Failed to deliver verification email. Please verify your address and try again.',
        };
      }

      return { success: true };
    } catch (err) {
      console.error('Resend checkout OTP fetch failed:', err);
      return {
        success: false,
        error: 'Temporary email delivery error. Please try again in a moment.',
      };
    }
  }

  if (process.env.NODE_ENV !== 'production') {
    console.info(`\n[DEV PRE-CHECKOUT OTP] Email: ${options.to} | Code: ${options.otpCode}\n`);
    return { success: true, devFallback: true, devOtpCode: options.otpCode };
  }

  console.error('Checkout OTP rejected: RESEND_API_KEY is not configured in production.');
  return {
    success: false,
    isConfigError: true,
    error: 'Email verification service is temporarily unavailable. Please contact support@bitgard.com.',
  };
}
