import { timingSafeEqualStrings } from '@bitgard/database';

export const VIGIL_DESKTOP_VERSION = '0.1.2';
export const VIGIL_DRIVER_APP_VERSION = '1.0.6';

export const VIGIL_EXE_OBJECT_PATH = `vigil/Vigil-Setup-v${VIGIL_DESKTOP_VERSION}-x64.exe`;
export const VIGIL_MSI_OBJECT_PATH = `vigil/Vigil-Setup-v${VIGIL_DESKTOP_VERSION}-x64.msi`;
export const VIGIL_APK_OBJECT_PATH = `vigil/Vigil-Driver-App-v${VIGIL_DRIVER_APP_VERSION}.apk`;

export const DEFAULT_VIGIL_EXE_URL =
  `https://zrlsaiygvlgaizedpbdr.supabase.co/storage/v1/object/public/bitgard-releases/${VIGIL_EXE_OBJECT_PATH}`;
export const DEFAULT_VIGIL_MSI_URL =
  `https://zrlsaiygvlgaizedpbdr.supabase.co/storage/v1/object/public/bitgard-releases/${VIGIL_MSI_OBJECT_PATH}`;
export const DEFAULT_VIGIL_APK_URL =
  `https://zrlsaiygvlgaizedpbdr.supabase.co/storage/v1/object/public/bitgard-releases/${VIGIL_APK_OBJECT_PATH}`;

export interface VigilDownloadLinks {
  windowsExe: string;
  windowsMsi: string;
  driverApk: string | null;
  canDownloadDriverApp: boolean;
  desktopVersion: string;
  driverAppVersion: string;
}

/** Driver Mobile App (.apk) is available exclusively to Professional and Enterprise subscribers. */
export function canTierDownloadDriverApp(tier: string | null | undefined): boolean {
  const normalized = (tier || '').trim().toUpperCase();
  return normalized === 'PROFESSIONAL' || normalized === 'ENTERPRISE';
}

/** Resolve configured Vigil installer and driver APK URLs from env overrides or defaults. */
export function getConfiguredVigilUrls(tier?: string | null): VigilDownloadLinks {
  const allowDriverApk = tier ? canTierDownloadDriverApp(tier) : true;
  return {
    windowsExe: process.env.NEXT_PUBLIC_VIGIL_WINDOWS_EXE_URL?.trim() || DEFAULT_VIGIL_EXE_URL,
    windowsMsi: process.env.NEXT_PUBLIC_VIGIL_WINDOWS_MSI_URL?.trim() || DEFAULT_VIGIL_MSI_URL,
    driverApk: allowDriverApk
      ? process.env.NEXT_PUBLIC_VIGIL_DRIVER_APK_URL?.trim() || DEFAULT_VIGIL_APK_URL
      : null,
    canDownloadDriverApp: allowDriverApk,
    desktopVersion: VIGIL_DESKTOP_VERSION,
    driverAppVersion: VIGIL_DRIVER_APP_VERSION,
  };
}

/** Check whether a VigilSubscription row grants active download access. */
export function isVigilSubscriptionActive(sub: {
  status: string;
  billingCycle?: string | null;
  currentPeriodEnd?: Date | null;
}): boolean {
  const allowedStatuses = new Set(['ACTIVE', 'TRIALING', 'LIFETIME']);
  if (!allowedStatuses.has(sub.status)) {
    return false;
  }
  if (sub.status !== 'LIFETIME' && sub.billingCycle !== 'LIFETIME' && sub.currentPeriodEnd) {
    return sub.currentPeriodEnd.getTime() > Date.now();
  }
  return true;
}

/** Check license key equivalence using timing-safe comparison. */
export function matchesVigilLicenseKey(providedKey: string, expectedKey: string): boolean {
  return timingSafeEqualStrings(
    providedKey.trim().toUpperCase(),
    expectedKey.trim().toUpperCase()
  );
}

/** Mask license key for display after email OTP verification. */
export function maskVigilLicenseKey(licenseKey: string): string {
  const clean = licenseKey.trim();
  if (clean.length <= 8) return '****';
  return `${clean.slice(0, 6)}••••${clean.slice(-4)}`;
}

async function signSupabaseReleaseObject(
  supabaseUrl: string,
  serviceRoleKey: string,
  objectPath: string,
  expiresInSeconds = 7200
): Promise<string | null> {
  try {
    const cleanBase = supabaseUrl.replace(/\/+$/, '');
    const res = await fetch(`${cleanBase}/storage/v1/object/sign/bitgard-releases/${objectPath}`, {
      method: 'POST',
      headers: {
        apikey: serviceRoleKey,
        Authorization: `Bearer ${serviceRoleKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({ expiresIn: expiresInSeconds }),
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return null;
    const data = (await res.json().catch(() => null)) as { signedURL?: string; signedUrl?: string } | null;
    const signedPath = data?.signedURL || data?.signedUrl;
    if (!signedPath) return null;
    if (signedPath.startsWith('http://') || signedPath.startsWith('https://')) {
      return signedPath;
    }
    return `${cleanBase}/storage/v1${signedPath.startsWith('/') ? '' : '/'}${signedPath}`;
  } catch {
    return null;
  }
}

/** Generate subscriber download URLs gated by subscription tier (Starter = Admin only, Pro/Enterprise = Admin + Driver APK). */
export async function getSubscriberVigilDownloadUrls(tier: string): Promise<VigilDownloadLinks> {
  const allowDriverApk = canTierDownloadDriverApp(tier);
  const fallback = getConfiguredVigilUrls(tier);
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim();
  const serviceKey = process.env.SUPABASE_SERVICE_ROLE_KEY?.trim();

  if (!supabaseUrl || !serviceKey || serviceKey.includes('your-service-role-key')) {
    return fallback;
  }

  const [signedExe, signedMsi, signedApk] = await Promise.all([
    process.env.NEXT_PUBLIC_VIGIL_WINDOWS_EXE_URL?.trim()
      ? Promise.resolve(null)
      : signSupabaseReleaseObject(supabaseUrl, serviceKey, VIGIL_EXE_OBJECT_PATH),
    process.env.NEXT_PUBLIC_VIGIL_WINDOWS_MSI_URL?.trim()
      ? Promise.resolve(null)
      : signSupabaseReleaseObject(supabaseUrl, serviceKey, VIGIL_MSI_OBJECT_PATH),
    allowDriverApk && !process.env.NEXT_PUBLIC_VIGIL_DRIVER_APK_URL?.trim()
      ? signSupabaseReleaseObject(supabaseUrl, serviceKey, VIGIL_APK_OBJECT_PATH)
      : Promise.resolve(null),
  ]);

  return {
    windowsExe: signedExe || fallback.windowsExe,
    windowsMsi: signedMsi || fallback.windowsMsi,
    driverApk: allowDriverApk ? signedApk || fallback.driverApk : null,
    canDownloadDriverApp: allowDriverApk,
    desktopVersion: VIGIL_DESKTOP_VERSION,
    driverAppVersion: VIGIL_DRIVER_APP_VERSION,
  };
}
