"use client";

import React, { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "framer-motion";
import { VIGIL_FAQS } from "@/lib/faq-data";
import {
  CheckCircle2,
  Play,
  MapPin,
  Calendar,
  TrendingUp,
  Package,
  Car,
  Bus,
  Download,
  ShieldCheck,
  Key,
  ArrowRight,
  Laptop,
  Check,
  AlertCircle,
  Sparkles,
  Smartphone,
  Gauge,
  FileText,
  DollarSign,
  Wrench,
  Navigation,
  Search,
  RefreshCw,
  Compass,
  ExternalLink,
  Loader2,
  Lock,
  Mail,
} from "lucide-react";

const VIGIL_PORTAL_BASE = "https://vigil.bitgard.tech";

interface SessionVerifyState {
  loading: boolean;
  verified?: boolean;
  pending?: boolean;
  email?: string;
  companyName?: string;
  tier?: string;
  billingCycle?: string;
  licenseKey?: string;
  passwordConfigured?: boolean;
  setupUrl?: string | null;
  portalLoginUrl?: string;
  windowsExeUrl?: string;
  windowsMsiUrl?: string;
  driverApkUrl?: string;
  desktopVersion?: string;
  driverAppVersion?: string;
  error?: string;
}

interface UnlockedSubscriberState {
  subscriber: {
    email: string;
    companyName: string;
    tier: string;
    billingCycle: string;
    status: string;
    licenseHint: string;
  };
  portalLoginUrl: string;
  forgotPasswordUrl: string;
  downloadUrls: {
    windowsExe: string;
    windowsMsi: string;
    driverApk: string | null;
    canDownloadDriverApp: boolean;
    desktopVersion: string;
    driverAppVersion: string;
  };
}

function StatusNotification() {
  const searchParams = useSearchParams();
  const status = searchParams.get("status");
  const plan = searchParams.get("plan");
  const billing = searchParams.get("billing");
  const sessionId = searchParams.get("session_id");

  const [verifyState, setVerifyState] = useState<SessionVerifyState>({
    loading: Boolean(status === "success" && sessionId),
  });

  useEffect(() => {
    if (status !== "success" || !sessionId || sessionId === "{CHECKOUT_SESSION_ID}") {
      setVerifyState({ loading: false });
      return;
    }

    let cancelled = false;
    setVerifyState({ loading: true });

    fetch(
      `/api/dodo/session-status?session_id=${encodeURIComponent(sessionId)}&plan=${encodeURIComponent(
        plan || ""
      )}&billing=${encodeURIComponent(billing || "")}`
    )
      .then((res) => res.json())
      .then((data) => {
        if (cancelled) return;
        setVerifyState({
          loading: false,
          verified: Boolean(data.verified),
          pending: Boolean(data.pending),
          email: data.email,
          companyName: data.companyName,
          tier: data.tier,
          billingCycle: data.billingCycle,
          licenseKey: data.licenseKey,
          passwordConfigured: Boolean(data.passwordConfigured),
          setupUrl: data.setupUrl || null,
          portalLoginUrl: data.portalLoginUrl || `${VIGIL_PORTAL_BASE}/login`,
          windowsExeUrl: data.downloadUrls?.windowsExe,
          windowsMsiUrl: data.downloadUrls?.windowsMsi,
          driverApkUrl: data.downloadUrls?.driverApk,
          desktopVersion: data.downloadUrls?.desktopVersion || "0.1.2",
          driverAppVersion: data.downloadUrls?.driverAppVersion || "1.0.7",
          error: data.error,
        });
      })
      .catch(() => {
        if (!cancelled) {
          setVerifyState({
            loading: false,
            portalLoginUrl: `${VIGIL_PORTAL_BASE}/login`,
          });
        }
      });

    return () => {
      cancelled = true;
    };
  }, [status, sessionId, plan, billing]);

  if (!status) return null;

  if (status === "success") {
    const exeHref = verifyState.windowsExeUrl;
    const msiHref = verifyState.windowsMsiUrl;
    const apkHref = verifyState.driverApkUrl;
    const desktopVer = verifyState.desktopVersion || "0.1.2";
    const driverVer = verifyState.driverAppVersion || "1.0.7";
    const loginHref = verifyState.portalLoginUrl || `${VIGIL_PORTAL_BASE}/login`;

    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-6 pt-28 pb-4"
      >
        <div className="bg-gradient-to-r from-emerald-950/80 via-emerald-900/60 to-black/80 border border-emerald-500/50 rounded-2xl p-6 backdrop-blur-xl shadow-[0_10px_40px_rgba(16,185,129,0.25)] space-y-5">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
            <div className="flex items-start gap-4">
              <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/50 flex items-center justify-center shrink-0">
                {verifyState.loading ? (
                  <Loader2 className="w-6 h-6 text-emerald-400 animate-spin" />
                ) : (
                  <Check className="w-6 h-6 text-emerald-400" />
                )}
              </div>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h3 className="text-white font-heading font-bold text-lg">
                    Subscription Active! Welcome to Vigil.
                  </h3>
                  {(verifyState.tier || plan) && (
                    <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                      {verifyState.tier || plan} Tier
                      {verifyState.billingCycle ? ` • ${verifyState.billingCycle}` : ""}
                    </span>
                  )}
                </div>
                <p className="text-emerald-200/80 text-sm mt-1">
                  {verifyState.loading
                    ? "Confirming your payment & provisioning your Vigil workspace..."
                    : verifyState.verified
                    ? verifyState.setupUrl
                      ? "Your workspace is provisioned. First set your login password, then download the Vigil desktop installer."
                      : "Your workspace is active! Download the Vigil desktop installer and sign in using the Business Email & Password you entered at checkout."
                    : "Your checkout completed. Use the buttons below to access your Vigil workspace and download the installer."}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 w-full md:w-auto">
              {verifyState.setupUrl ? (
                <a
                  href={verifyState.setupUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-600 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(232,115,42,0.4)] whitespace-nowrap flex items-center gap-2"
                >
                  <Key className="w-4 h-4" />
                  Set Password &amp; Login
                  <ExternalLink className="w-3.5 h-3.5" />
                </a>
              ) : (
                <a
                  href={loginHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-primary hover:bg-primary-600 text-white font-bold px-5 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(232,115,42,0.4)] whitespace-nowrap flex items-center gap-2"
                >
                  <ExternalLink className="w-4 h-4" />
                  Login to Vigil Portal
                </a>
              )}

              {exeHref && (
                <a
                  href={exeHref}
                  download={`Vigil-Setup-v${desktopVer}-x64.exe`}
                  className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-5 py-3 rounded-xl transition-all shadow-[0_0_20px_rgba(16,185,129,0.4)] whitespace-nowrap flex items-center gap-2"
                >
                  <Download className="w-4 h-4" />
                  Download Admin (.exe)
                </a>
              )}

              {apkHref && (
                <a
                  href={apkHref}
                  download={`Vigil-Driver-App-v${driverVer}.apk`}
                  className="bg-white/10 hover:bg-white/20 border border-white/20 text-white font-bold px-5 py-3 rounded-xl transition-all whitespace-nowrap flex items-center gap-2"
                >
                  <Smartphone className="w-4 h-4 text-primary" />
                  Driver APK (v{driverVer})
                </a>
              )}
            </div>
          </div>

          {verifyState.verified && (
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-4 border-t border-emerald-500/20 text-xs">
              <div className="rounded-xl bg-black/40 border border-white/10 p-3">
                <div className="text-neutral-400">Workspace Username (Email)</div>
                <div className="text-white font-semibold mt-0.5 break-all">{verifyState.email}</div>
              </div>
              <div className="rounded-xl bg-black/40 border border-white/10 p-3">
                <div className="text-neutral-400">License Key</div>
                <div className="text-emerald-300 font-mono font-semibold mt-0.5">{verifyState.licenseKey}</div>
              </div>
              <div className="rounded-xl bg-black/40 border border-white/10 p-3 flex items-center justify-between gap-2">
                <div>
                  <div className="text-neutral-400">Alternative Installers</div>
                  {msiHref && (
                    <a
                      href={msiHref}
                      download={`Vigil-Setup-v${desktopVer}-x64.msi`}
                      className="text-primary hover:underline font-semibold mt-0.5 inline-block mr-3"
                    >
                      Windows .MSI &rarr;
                    </a>
                  )}
                  {apkHref && (
                    <a
                      href={apkHref}
                      download={`Vigil-Driver-App-v${driverVer}.apk`}
                      className="text-emerald-300 hover:underline font-semibold mt-0.5 inline-block"
                    >
                      Android .APK &rarr;
                    </a>
                  )}
                </div>
                <a
                  href={`${VIGIL_PORTAL_BASE}/forgot-password`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-neutral-300 hover:text-white underline text-[11px]"
                >
                  Reset Password
                </a>
              </div>
            </div>
          )}
        </div>
      </motion.div>
    );
  }

  if (status === "cancel") {
    return (
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-6 pt-28 pb-4"
      >
        <div className="bg-amber-950/50 border border-amber-500/40 rounded-2xl p-5 backdrop-blur-xl flex items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-5 h-5 text-amber-400 shrink-0" />
            <p className="text-amber-200 text-sm">
              Checkout was not completed. You can review our plans below and subscribe whenever you are ready.
            </p>
          </div>
          <a
            href="#pricing"
            className="text-amber-300 hover:text-white text-xs font-semibold underline underline-offset-4"
          >
            View Plans
          </a>
        </div>
      </motion.div>
    );
  }

  return null;
}

interface PricingTier {
  id: "starter" | "professional" | "enterprise";
  name: string;
  subtitle: string;
  isPopular?: boolean;
  monthly: {
    priceFormatted: string;
    period: string;
    subtext?: string;
  };
  annual: {
    priceFormatted: string;
    period: string;
    subtext: string;
  };
  setupFee: {
    monthly: string;
    annual: string;
  };
  features: string[];
  ctaText: string;
  ctaHref: (billing: "monthly" | "annual") => string;
}

const PRICING_TIERS: PricingTier[] = [
  {
    id: "starter",
    name: "Starter",
    subtitle: "For small operators & independent rental fleets",
    monthly: {
      priceFormatted: "$21",
      period: "/mo",
      subtext: "Billed monthly",
    },
    annual: {
      priceFormatted: "$210",
      period: "/yr",
      subtext: "$17.50/mo billed annually",
    },
    setupFee: {
      monthly: "$0 self-serve setup (Optional assisted setup: $29)",
      annual: "Setup waived ($0) on Annual billing",
    },
    features: [
      "Up to 10 Vehicles (+$2.10/extra vehicle)",
      "1 Office Desktop App (.exe) + Cloud Web Portal",
      "Precision Invoicing & Quotations Engine",
      "Customer Directory & Travel History",
      "Instant Smart Search Across All Records",
      "Basic Service Due Reminders",
      "Automated Daily Cloud Backups",
      "Standard Support (Mon–Fri, 9 AM–5 PM)",
    ],
    ctaText: "Subscribe to Starter",
    ctaHref: (billing) => `/checkout/vigil?tier=starter&billing=${billing}`,
  },
  {
    id: "professional",
    name: "Professional",
    subtitle: "For growing tour agencies & commercial fleets",
    isPopular: true,
    monthly: {
      priceFormatted: "$45",
      period: "/mo",
      subtext: "Billed monthly",
    },
    annual: {
      priceFormatted: "$450",
      period: "/yr",
      subtext: "$37.50/mo billed annually",
    },
    setupFee: {
      monthly: "One-time onboarding & driver training: $44",
      annual: "Onboarding & driver training: $0 (Waived on Annual)",
    },
    features: [
      "Up to 25 Vehicles (+$1.80/extra vehicle)",
      "Up to 3 Office Desktop Apps (.exe) + Cloud Web Portal",
      "Everything in Starter, plus:",
      "Day-by-Day Tour Itinerary & Landmark Routing",
      "Live GPS Fleet Radar (30-Day Route History)",
      "Companion Mobile Driver App Sync",
      "Preventive Maintenance Milestone Alerts",
      "Trip Cost & Fuel Margin Tracking",
      "Priority Ticket Support (Mon–Sat, 8 AM–8 PM)",
    ],
    ctaText: "Subscribe to Professional",
    ctaHref: (billing) => `/checkout/vigil?tier=professional&billing=${billing}`,
  },
  {
    id: "enterprise",
    name: "Enterprise",
    subtitle: "For multi-branch operators & large fleet companies",
    monthly: {
      priceFormatted: "$117",
      period: "/mo",
      subtext: "Billed monthly",
    },
    annual: {
      priceFormatted: "$1,170",
      period: "/yr",
      subtext: "$97.50/mo billed annually",
    },
    setupFee: {
      monthly: "One-time multi-PC deployment & setup: $104",
      annual: "Multi-PC deployment & setup: $0 (Waived on Annual)",
    },
    features: [
      "Up to 75 Vehicles (+$1.56/extra vehicle)",
      "Up to 10 Multi-Branch Workstations + Cloud Web Portal",
      "Everything in Professional, plus:",
      "Multi-Currency Billing (USD, EUR, GBP, AUD, NZD & Custom)",
      "In-Field Vehicle Swap Audit Logging",
      "Role-Based Access (Managers, Dispatch & Accounts)",
      "90-Day Telemetry Archive & Custom Reports",
      "Dedicated Account Manager & Priority Ticket SLA",
    ],
    ctaText: "Subscribe to Enterprise",
    ctaHref: (billing) => `/checkout/vigil?tier=enterprise&billing=${billing}`,
  },
];

export default function VigilProductPage() {
  const [activeTab, setActiveTab] = useState("overview");
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [verifyMode, setVerifyMode] = useState<"license" | "otp">("license");
  const [downloadEmail, setDownloadEmail] = useState("");
  const [licenseKeyInput, setLicenseKeyInput] = useState("");
  const [otpInput, setOtpInput] = useState("");
  const [otpSent, setOtpSent] = useState(false);
  const [verifyingAccess, setVerifyingAccess] = useState(false);
  const [downloadError, setDownloadError] = useState<string | null>(null);
  const [downloadNotice, setDownloadNotice] = useState<string | null>(null);
  const [unlockedDownloads, setUnlockedDownloads] = useState<UnlockedSubscriberState | null>(null);

  const focusSubscriberVerifyForm = () => {
    const el = document.getElementById("subscriber-verify-form");
    el?.scrollIntoView({ behavior: "smooth", block: "center" });
    const emailInput = document.getElementById("subscriber-verify-email") as HTMLInputElement | null;
    emailInput?.focus();
  };

  const handleSendDownloadOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!downloadEmail.trim()) return;
    setVerifyingAccess(true);
    setDownloadError(null);
    setDownloadNotice(null);
    try {
      const res = await fetch("/api/vigil/subscriber-downloads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "send_otp", email: downloadEmail.trim() }),
      });
      const data = await res.json();
      if (!res.ok || !data.success) {
        setDownloadError(data.error || "Unable to send verification code.");
      } else {
        setOtpSent(true);
        setDownloadNotice(
          data.devOtpCode
            ? `${data.message} (Dev OTP: ${data.devOtpCode})`
            : data.message
        );
      }
    } catch {
      setDownloadError("Network error while requesting verification code.");
    } finally {
      setVerifyingAccess(false);
    }
  };

  const handleDownloadVerification = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!downloadEmail.trim()) return;
    setVerifyingAccess(true);
    setDownloadError(null);
    setDownloadNotice(null);

    try {
      const payload =
        verifyMode === "license"
          ? {
              action: "verify_license",
              email: downloadEmail.trim(),
              licenseKey: licenseKeyInput.trim(),
            }
          : {
              action: "verify_otp",
              email: downloadEmail.trim(),
              otpCode: otpInput.trim(),
            };

      const res = await fetch("/api/vigil/subscriber-downloads", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });
      const data = await res.json();
      if (!res.ok || !data.success || !data.downloadUrls) {
        setDownloadError(data.error || "Verification failed. Please check your details.");
        return;
      }

      setUnlockedDownloads({
        subscriber: data.subscriber,
        portalLoginUrl: data.portalLoginUrl,
        forgotPasswordUrl: data.forgotPasswordUrl,
        downloadUrls: data.downloadUrls,
      });
      setDownloadNotice("Active subscription verified. Vigil Admin & Driver App downloads are unlocked below.");
    } catch {
      setDownloadError("Network error while verifying subscription.");
    } finally {
      setVerifyingAccess(false);
    }
  };

  const navTabs = [
    { id: "overview", label: "Overview" },
    { id: "features", label: "Key Features" },
    { id: "itinerary-billing", label: "Tour & Billing Engine" },
    { id: "telematics-maintenance", label: "Telematics & Maintenance" },
    { id: "fleet-types", label: "Fleet Categories" },
    { id: "pricing", label: "Subscription Plans" },
    { id: "download", label: "Software Download" },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 overflow-hidden relative font-body">
      {/* Background Orbs */}
      <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />
      <div className="absolute bottom-[20%] left-[5%] w-[40vw] h-[40vw] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />

      {/* Payment Status Notification */}
      <Suspense fallback={null}>
        <StatusNotification />
      </Suspense>

      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 sm:pt-40 lg:pt-44 lg:pb-24 bg-[#000000] border-b border-white/10 overflow-hidden">
        {/* Architectural micro-grid with radial vignette fade */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 55% at 50% 26%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 55% at 50% 26%, black 15%, transparent 75%)",
          }}
        />

        {/* Atmospheric top-center warm spotlight behind headline */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-16 left-1/2 -translate-x-1/2 w-[780px] max-w-[95vw] h-[360px] rounded-full bg-primary/[0.11] blur-[140px]"
        />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          {/* Centered Focal Headline Block */}
          <div className="max-w-4xl mx-auto text-center flex flex-col items-center">
            <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-neutral-200 text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] mb-7">
              <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(232,115,42,0.9)]" />
              <span>Vigil Fleet OS &bull; Tour &amp; Fleet Management</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
              <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
                Eliminate unbilled kilometers
              </span>
              <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
                &amp; blind tour fleet dispatch
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl text-pretty leading-relaxed mb-9">
              Replace paper logbooks, missed excess mileage, and scattered driver updates with Vigil—the offline-first desktop and cloud platform for day-by-day itineraries, live GPS radar, and automated multi-currency billing.
            </p>

            {/* Paired Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-9 w-full sm:w-auto">
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_32px_-4px_rgba(232,115,42,0.5)]"
              >
                <span>Subscribe to Vigil</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#download"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.98] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300"
              >
                <Download className="w-4 h-4 text-primary shrink-0" />
                <span>Download Desktop App</span>
              </a>
            </div>

            {/* Minimal Inline Trust Strip */}
            <div className="flex flex-wrap items-center justify-center gap-y-2 text-xs text-neutral-400 sm:divide-x sm:divide-white/10">
              <span className="inline-flex items-center gap-1.5 px-3.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Subscription-based licensing</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Offline desktop suite (Tauri)</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Companion mobile driver app</span>
              </span>
            </div>
          </div>

          {/* Centered Double-Bezel App Stage */}
          <div className="relative max-w-5xl mx-auto mt-14 lg:mt-16">
            {/* Warm horizon rim-glow behind the showcase window */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-3/4 h-28 rounded-full bg-primary/[0.14] blur-[70px]"
            />

            <div className="relative rounded-[22px] p-2 sm:p-2.5 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/10 shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)]">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
              />

              <div className="relative rounded-2xl bg-[#0b0b0b] border border-white/10 overflow-hidden">
                {/* Window Chrome Header */}
                <div className="h-11 bg-[#141414] border-b border-white/10 flex items-center justify-between px-4 gap-3">
                  <div className="flex items-center gap-1.5 shrink-0">
                    <div className="w-2.5 h-2.5 rounded-full bg-white/15 border border-white/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/15 border border-white/10" />
                    <div className="w-2.5 h-2.5 rounded-full bg-white/15 border border-white/10" />
                  </div>

                  <div className="hidden sm:flex items-center gap-2.5 px-3 py-1 rounded-lg bg-black/50 border border-white/[0.07] text-xs text-neutral-400 font-mono min-w-0">
                    <Lock className="w-3 h-3 text-neutral-500 shrink-0" />
                    <span className="truncate text-neutral-300">vigil.bitgard.tech/operations</span>
                    <span className="text-white/15">|</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Desktop + Cloud + Driver App</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-lg shrink-0">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>Vigil Fleet OS</span>
                  </span>
                </div>

                {/* 3-Column Solution Deliverables Bar */}
                <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-0 sm:divide-x sm:divide-white/[0.08]">
                    {[
                      "Day-by-day itineraries & quotes",
                      "Live GPS radar & driver dispatch",
                      "Auto excess-km & LKR/USD billing",
                    ].map((capability, index) => (
                      <div
                        key={capability}
                        className={`flex items-center justify-start sm:justify-center gap-2 text-xs text-neutral-200 min-w-0 ${
                          index > 0 ? "sm:pl-3" : ""
                        } ${index < 2 ? "sm:pr-3" : ""}`}
                      >
                        <span className="w-4 h-4 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0">
                          <Check className="w-2.5 h-2.5 text-primary" />
                        </span>
                        <span className="truncate font-medium">{capability}</span>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Live Software Preview */}
                <div className="relative aspect-[16/10] bg-[#000000] overflow-hidden">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src="/vigil-dashboard.png"
                    alt="Vigil Tour Management Platform & Precision Billing Dashboard"
                    className="w-full h-full object-cover object-top block"
                  />

                  <div className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-10" />

                  {/* Desktop Unified Floating Glass HUD */}
                  <div className="hidden md:flex items-center justify-between gap-4 absolute inset-x-4 bottom-4 z-20 bg-[#121212]/90 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
                    <div className="flex items-center gap-3.5 min-w-0 text-left">
                      <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                        <Car className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-0.5">
                          <span className="text-sm font-semibold text-white truncate">
                            Live Fleet Radar &amp; Precision Billing
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-[11px] font-mono font-medium text-emerald-400 shrink-0">
                            100% billable capture
                          </span>
                        </div>
                        <p className="text-xs text-neutral-300 truncate">
                          Real-time GPS tracking, odometer verification, and automated multi-currency LKR/USD trip invoicing.
                        </p>
                      </div>
                    </div>

                    <a
                      href="#pricing"
                      className="inline-flex items-center gap-2 bg-white/[0.07] hover:bg-primary border border-white/15 hover:border-primary text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 shrink-0"
                    >
                      <span>View Plans</span>
                      <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                    </a>
                  </div>
                </div>

                {/* Mobile Docked Solution Footer */}
                <div className="md:hidden bg-[#121212] border-t border-white/10 p-4 flex flex-col gap-3 text-left">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-white">
                      Live Fleet Radar &amp; Precision Billing
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-emerald-500/10 border border-emerald-500/25 text-[10px] font-mono font-medium text-emerald-400 shrink-0">
                      100% billable capture
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Real-time GPS tracking, odometer verification, and automated multi-currency LKR/USD trip invoicing.
                  </p>
                  <a
                    href="#pricing"
                    className="inline-flex items-center justify-center gap-1.5 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
                  >
                    <span>View Plans</span>
                    <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* STICKY NAVIGATION TABS */}
      <div className="sticky top-20 z-40 bg-black/80 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 flex items-center gap-8 overflow-x-auto scrollbar-hide">
          {navTabs.map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id
                  ? "border-primary text-primary"
                  : "border-transparent text-neutral-400 hover:text-white"
              }`}
            >
              {tab.label}
            </a>
          ))}
        </div>
      </div>

      {/* OVERVIEW SECTION */}
      <section id="overview" className="py-24 container mx-auto px-6">
        <div className="text-center mb-16">
          <div className="inline-block py-1 px-3 rounded-full bg-white/5 border border-white/10 text-xs text-neutral-300 font-medium mb-3">
            Engineered For Serious Tour &amp; Vehicle Operators
          </div>
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">
            The Complete Operating System For Your Fleet
          </h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto font-subheading">
            Tired of lost mileage, unrecorded extra hours, forgotten maintenance dates, and messy paper invoices? Vigil centralizes every tour booking, driver assignment, fuel expense, and billing calculation into one high-performance command center.
          </p>
        </div>

        {/* Video / Workspace Preview Banner */}
        <div className="max-w-4xl mx-auto mb-20 relative rounded-2xl overflow-hidden border border-primary/30 aspect-video group bg-[#050505] shadow-[0_10px_50px_rgba(232,115,42,0.15)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/vigil-dashboard.png"
            alt="Vigil Tour Management Workspace Preview"
            className="absolute inset-0 w-full h-full object-cover opacity-35 group-hover:opacity-50 transition-opacity duration-700 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-black/40 to-black/80" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center p-6 relative z-10">
            <div className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/50 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(232,115,42,0.3)]">
              <Play className="w-8 h-8 text-primary ml-1" />
            </div>
            <div className="text-white font-heading font-bold text-xl">Vigil Tour Management Workspace</div>
            <p className="text-neutral-300 text-sm max-w-md">
              Real-time dispatch radar, day-by-day tour itineraries, instant quotation builder, maintenance intervals, and driver mobile sync.
            </p>
          </div>
        </div>

        {/* 3 Core Impact Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            {
              icon: DollarSign,
              title: "Zero Revenue Leakage",
              desc: "Automatically calculate package distance, extra KM charges, excess hours, waiting fees, driver night out allowance, tolls, and gate passes with dual LKR/USD currency billing.",
            },
            {
              icon: Navigation,
              title: "Live GPS Fleet Radar",
              desc: "Track every vehicle on a real-time live map. Monitor live coordinates, vehicle speed, driver status, and receive instant emergency SOS notifications from the road.",
            },
            {
              icon: Wrench,
              title: "Preventive Fleet Intelligence",
              desc: "Automated countdowns for engine oil (5,000 km), air filters, tyre lifespan, and wash intervals, plus proactive warnings before revenue licenses and insurance policies expire.",
            },
          ].map((benefit, i) => (
            <div
              key={i}
              className="bg-white/[0.02] border border-white/5 hover:border-primary/40 p-8 rounded-2xl backdrop-blur-md transition-all hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(232,115,42,0.15)] group"
            >
              <benefit.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-neutral-400 leading-relaxed text-sm">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* CORE FEATURES (ZIGZAG 1) */}
      <section id="features" className="py-24 bg-[#080808] border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Sparkles className="w-4 h-4" />
              <span>Showcase Architecture</span>
            </div>
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-white">
              Key Features Showcased on Vigil
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto mt-4 text-sm sm:text-base">
              Engineered specifically around the operational realities of tour operators, chauffeur services, and commercial vehicle rental companies.
            </p>
          </div>

          {/* 5-PILLAR SHOWCASE MATRIX */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mb-24">
            {/* Feature 1 */}
            <div className="bg-white/[0.02] border border-primary/20 hover:border-primary/50 rounded-2xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(232,115,42,0.15)] group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <DollarSign className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  Precision Billing &amp; Multi-Currency Quotation Engine
                </h3>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Automated calculations for base packages, included kilometers, excess KM rates, and extra hours.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Granular charges: driver accommodation, meals, expressway tolls/gate passes, and advance deductions.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Dual-currency billing (LKR and USD) with live exchange rate lock and one-click PDF invoices.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-primary font-semibold">
                <span>Dual-Currency LKR / USD</span>
                <span>Zero Revenue Leakage</span>
              </div>
            </div>

            {/* Feature 2 */}
            <div className="bg-white/[0.02] border border-primary/20 hover:border-primary/50 rounded-2xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(232,115,42,0.15)] group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Compass className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  Day-by-Day Tour Scheduling &amp; Landmark Engine
                </h3>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Multi-day tour planner with curated Sri Lankan landmarks (Sigiriya, Ella, Kandy, Yala) powered by typo-tolerant smart search autocomplete.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>OSRM road routing with automatic distance and driving duration estimation.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Permanent itinerary snapshots embedded with finalized invoices.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-primary font-semibold">
                <span>Fuzzy Landmark Search</span>
                <span>OSRM Routing Engine</span>
              </div>
            </div>

            {/* Feature 3 */}
            <div className="bg-white/[0.02] border border-primary/20 hover:border-primary/50 rounded-2xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(232,115,42,0.15)] group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Smartphone className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  Live Fleet Telematics &amp; Mobile Driver App Sync
                </h3>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Real-time GPS fleet radar with vehicle speed, live coordinates, and status.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Companion mobile driver app (vigil-driver-app) for duty assignment, milestone updates, and in-field expense logging (fuel, tolls).</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>One-tap Emergency SOS alerts with dispatcher acknowledgment.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-emerald-400 font-semibold font-mono">
                <span>LIVE RADAR ONLINE</span>
                <span>SOS Signal Dispatch</span>
              </div>
            </div>

            {/* Feature 4 */}
            <div className="bg-white/[0.02] border border-primary/20 hover:border-primary/50 rounded-2xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(232,115,42,0.15)] group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/10 border border-primary/30 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Wrench className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  Preventive Maintenance Intelligence &amp; Vehicle Swaps
                </h3>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Mileage countdowns for engine oil (5,000 KM), air filters (10,000 KM), tyre wear (40,000 KM), and routine washing.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>Revenue license &amp; insurance policy expiry countdown monitors.</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                    <span>In-field Vehicle Swap Audit Logging for breakdown replacements without disrupting active tour bookings.</span>
                  </li>
                </ul>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-primary font-semibold">
                <span>Audited Interval Timers</span>
                <span>Zero Tour Disruption</span>
              </div>
            </div>

            {/* Feature 5 (Spans 2 columns on lg) */}
            <div className="md:col-span-2 lg:col-span-2 bg-gradient-to-br from-primary/10 via-black to-neutral-950 border border-primary/30 hover:border-primary/60 rounded-2xl p-7 flex flex-col justify-between transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(232,115,42,0.2)] group">
              <div>
                <div className="w-12 h-12 rounded-xl bg-primary/20 border border-primary/40 flex items-center justify-center mb-5 group-hover:scale-110 transition-transform">
                  <Car className="w-6 h-6 text-primary" />
                </div>
                <h3 className="text-lg font-heading font-bold text-white mb-3">
                  Real-World Fleet Categories
                </h3>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-neutral-300">
                  <div className="p-3 rounded-xl bg-black/60 border border-white/10">
                    <div className="text-primary font-bold">Cars (CAR)</div>
                    <div className="text-white font-medium mt-0.5">Toyota Prius, Axio, Premio, Alto</div>
                    <div className="text-neutral-400 text-[11px]">Transfers &amp; city hires</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-white/10">
                    <div className="text-primary font-bold">Vans (VAN)</div>
                    <div className="text-white font-medium mt-0.5">Toyota KDH 200 Super GL, Caravan</div>
                    <div className="text-neutral-400 text-[11px]">Family tours &amp; corporate travel</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-white/10">
                    <div className="text-primary font-bold">SUVs (SUV)</div>
                    <div className="text-white font-medium mt-0.5">BYD Sealion 6, Land Cruiser Prado</div>
                    <div className="text-neutral-400 text-[11px]">Upcountry &amp; VIP luxury</div>
                  </div>
                  <div className="p-3 rounded-xl bg-black/60 border border-white/10">
                    <div className="text-primary font-bold">Coaches (BUS)</div>
                    <div className="text-white font-medium mt-0.5">Toyota Coaster 29-seater with Dual A/C</div>
                    <div className="text-neutral-400 text-[11px]">Tour delegations</div>
                  </div>
                  <div className="sm:col-span-2 p-3 rounded-xl bg-black/60 border border-white/10 flex items-center justify-between">
                    <div>
                      <span className="text-primary font-bold">Three-Wheelers (TUKTUK):</span>{" "}
                      <span className="text-white font-medium">Local excursions &amp; sightseeing</span>
                    </div>
                    <span className="text-[10px] text-neutral-400 font-mono">Custom Tariff Compatible</span>
                  </div>
                </div>
              </div>
              <div className="mt-6 pt-4 border-t border-white/5 flex items-center justify-between text-[11px] text-neutral-400">
                <span>Granular Per-Category Extra KM &amp; Overtime Tariff Support</span>
                <a href="#fleet-types" className="text-primary hover:underline font-semibold flex items-center gap-1">
                  <span>Explore All Vehicle Classes</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </a>
              </div>
            </div>
          </div>

          <div className="space-y-32">
            {/* BLOCK 1: Precision Billing & Multi-Currency */}
            <div className="flex flex-col lg:flex-row items-center gap-16 relative">
              <div className="absolute -left-10 -top-20 text-[200px] font-heading font-bold text-primary/5 select-none pointer-events-none">
                01
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                {/* Outer ambient glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-orange-500/20 to-primary/30 rounded-2xl blur-xl opacity-50 pointer-events-none" />

                <div className="relative z-10 bg-[#070709] border border-primary/40 hover:border-primary/70 rounded-2xl shadow-[0_20px_60px_-15px_rgba(232,115,42,0.25)] overflow-hidden transition-all duration-500 group">
                  {/* Genuine Invoice Screenshot */}
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/vigil-invoice.png"
                      alt="Vigil Precision Billing & Invoice Generator with Multi-Channel Sharing"
                      className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                    />
                    {/* Subtle glass reflective sweep */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/40 mb-4">
                  <DollarSign className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  Precision Billing &amp; Multi-Currency Quotation Engine
                </h3>
                <p className="text-neutral-400 text-base mb-6 leading-relaxed">
                  Eliminate manual spreadsheet math and bill customers with 100% auditable accuracy. Capture package inclusions, excess mileage, hourly overtime, night charges, expressway tolls, and driver meal allowances in seconds.
                </p>
                <ul className="space-y-3.5">
                  {[
                    "Automated calculations for base packages, included kilometers, excess KM rates, and extra hours.",
                    "Granular charges: driver accommodation, meals, expressway tolls/gate passes, and advance deductions.",
                    "Dual-currency billing (LKR and USD) with live exchange rate lock and one-click PDF invoices.",
                    "Granular extra kilometer and overtime hour rate cards configured per vehicle category.",
                    "Instant quotation builder convertible to finalized bills in a single click with zero revenue leakage.",
                  ].map((feat, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-neutral-200 text-sm font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* BLOCK 2: Tour Itinerary & Sri Lanka Landmarks */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 relative">
              <div className="absolute -right-10 -top-20 text-[200px] font-heading font-bold text-primary/5 select-none pointer-events-none">
                02
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                {/* Outer ambient glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-cyan-500/20 via-primary/30 to-cyan-500/20 rounded-2xl blur-xl opacity-50 pointer-events-none" />

                <div className="relative z-10 bg-[#070709] border border-primary/40 hover:border-primary/70 rounded-2xl shadow-[0_20px_60px_-15px_rgba(232,115,42,0.25)] overflow-hidden transition-all duration-500 group">
                  {/* Genuine Itinerary Screenshot */}
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/vigil-itinerary.png"
                      alt="Vigil Day-by-Day Tour Itinerary Planning and Pricing Breakdown"
                      className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                    />
                    {/* Subtle glass reflective sweep */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/40 mb-4">
                  <Compass className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  Day-by-Day Tour Scheduling &amp; Landmark Engine
                </h3>
                <p className="text-neutral-400 text-base mb-6 leading-relaxed">
                  Plan multi-day tour itineraries with automated routing. Pre-indexed with iconic Sri Lankan destinations and landmarks with typo-tolerant fuzzy autocomplete, so your dispatch team can craft accurate tour schedules effortlessly.
                </p>
                <ul className="space-y-3.5">
                  {[
                    "Multi-day tour planner with curated Sri Lankan landmarks (Sigiriya, Ella, Kandy, Yala) powered by typo-tolerant smart search autocomplete.",
                    "OSRM road routing with automatic distance and driving duration estimation.",
                    "Permanent itinerary snapshots embedded with finalized invoices.",
                    "Day-by-day itinerary schedule linked directly to billing quotations and driver assignments.",
                    "Printable guest itineraries and tour vouchers with complete day item breakdowns.",
                  ].map((feat, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-neutral-200 text-sm font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* BLOCK 3: Live Telematics & Mobile Driver App */}
            <div className="flex flex-col lg:flex-row items-center gap-16 relative">
              <div className="absolute -left-10 -top-20 text-[200px] font-heading font-bold text-primary/5 select-none pointer-events-none">
                03
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                {/* Outer ambient glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-emerald-500/20 via-primary/30 to-emerald-500/20 rounded-2xl blur-xl opacity-50 pointer-events-none" />

                <div className="relative z-10 bg-[#070709] border border-primary/40 hover:border-primary/70 rounded-2xl shadow-[0_20px_60px_-15px_rgba(16,185,129,0.25)] overflow-hidden transition-all duration-500 group">
                  {/* Genuine Telematics & Radar Screenshot */}
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/vigil-telematics.png"
                      alt="Vigil Live Fleet Radar, Real-Time GPS Tracking & Telematics Dispatch Center"
                      className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                    />
                    {/* Subtle glass reflective sweep */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/40 mb-4">
                  <Smartphone className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  Live Fleet Telematics &amp; Mobile Driver App Sync
                </h3>
                <p className="text-neutral-400 text-base mb-6 leading-relaxed">
                  Bridge the gap between your dispatch office and chauffeurs on the road. The companion <code className="text-primary font-mono font-bold">vigil-driver-app</code> feeds real-time GPS telemetry back to your desktop radar while allowing drivers to confirm duties and log fuel expenses.
                </p>
                <ul className="space-y-3.5">
                  {[
                    "Real-time GPS fleet radar with vehicle speed, live coordinates, and status.",
                    "Companion mobile driver app (vigil-driver-app) for duty assignment, milestone updates, and in-field expense logging (fuel, tolls).",
                    "One-tap Emergency SOS alerts with dispatcher acknowledgment.",
                    "In-field expense logging: drivers submit fuel, toll, and repair receipts during active tours.",
                    "Dispatcher emergency acknowledgment workflow with automated audit logging.",
                  ].map((feat, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-neutral-200 text-sm font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* BLOCK 4: Maintenance Intelligence & Vehicle Swaps */}
            <div className="flex flex-col lg:flex-row-reverse items-center gap-16 relative">
              <div className="absolute -right-10 -top-20 text-[200px] font-heading font-bold text-primary/5 select-none pointer-events-none">
                04
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                {/* Outer ambient glow */}
                <div className="absolute -inset-1 bg-gradient-to-r from-amber-500/20 via-primary/30 to-amber-500/20 rounded-2xl blur-xl opacity-50 pointer-events-none" />

                <div className="relative z-10 bg-[#070709] border border-primary/40 hover:border-primary/70 rounded-2xl shadow-[0_20px_60px_-15px_rgba(245,158,11,0.25)] overflow-hidden transition-all duration-500 group">
                  {/* Genuine Maintenance Screenshot */}
                  <div className="relative">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/vigil-maintenance.png"
                      alt="Vigil Preventive Fleet Maintenance Radar & Service Interval Intelligence"
                      className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                    />
                    {/* Subtle glass reflective sweep */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                  </div>
                </div>
              </div>
              <div className="w-full lg:w-1/2 relative z-10">
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/40 mb-4">
                  <Wrench className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-3xl font-heading font-bold text-white mb-4">
                  Preventive Maintenance Intelligence &amp; Vehicle Swaps
                </h3>
                <p className="text-neutral-400 text-base mb-6 leading-relaxed">
                  Stop surprise breakdowns and traffic fines. Vigil automatically tracks vehicle mileage against routine service intervals and alerts your fleet manager when oil changes, tyre rotations, or insurance policy renewals are due.
                </p>
                <ul className="space-y-3.5">
                  {[
                    "Mileage countdowns for engine oil (5,000 KM), air filters (10,000 KM), tyre wear (40,000 KM), and routine washing.",
                    "Revenue license & insurance policy expiry countdown monitors.",
                    "In-field Vehicle Swap Audit Logging for breakdown replacements without disrupting active tour bookings.",
                    "Fuel efficiency monitoring: track actual KM per Litre per vehicle and identify high-cost units.",
                    "Annual insurance and routine servicing cost analytics per vehicle identification number.",
                  ].map((feat, fi) => (
                    <li key={fi} className="flex items-start gap-3">
                      <div className="w-5 h-5 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50 shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      </div>
                      <span className="text-neutral-200 text-sm font-medium">{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* TYPO-TOLERANT SEARCH & CRM SECTION */}
      <section id="itinerary-billing" className="py-24 container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Search className="w-4 h-4" />
              <span>Intelligent Smart Search Engine</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
              Instant Typo-Tolerant Search &amp; Customer CRM
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-sm sm:text-base">
              Search through thousands of quotations, customers, tour schedules, and vehicle numbers instantly—even when customer names or car models are misspelled.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/40 mb-4">
                  <Search className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Instant Smart Search Across Every Table</h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                  Typing &ldquo;sealon&rdquo; instantly surfaces &ldquo;BYD Sealion 6&rdquo;. Searching &ldquo;sigriya&rdquo; matches &ldquo;Sigiriya Lion Rock&rdquo;. Your team never loses time to exact-string queries or search failures.
                </p>
                <div className="space-y-2 text-xs font-mono">
                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 text-neutral-300">
                    <span className="text-neutral-500">Query:</span> &ldquo;kdh&rdquo; &rarr; <span className="text-emerald-400 font-bold">Toyota KDH 200 Super GL</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 text-neutral-300">
                    <span className="text-neutral-500">Query:</span> &ldquo;ella bridge&rdquo; &rarr; <span className="text-emerald-400 font-bold">Nine Arches Bridge, Ella</span>
                  </div>
                  <div className="p-2.5 rounded-lg bg-black/60 border border-white/10 text-neutral-300">
                    <span className="text-neutral-500">Query:</span> &ldquo;coaster&rdquo; &rarr; <span className="text-emerald-400 font-bold">Toyota Coaster Bus (29 Seats)</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="p-8 rounded-2xl bg-white/[0.02] border border-white/10 flex flex-col justify-between">
              <div>
                <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center border border-primary/40 mb-4">
                  <FileText className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Complete Customer CRM &amp; Tour History</h3>
                <p className="text-neutral-400 text-sm leading-relaxed mb-6">
                  Maintain an exhaustive guest and agency profile directory. Track passport/NIC credentials, nationality, past tour itineraries, total spend, and contact records with automatic billing prefill.
                </p>
                <ul className="space-y-2.5 text-xs text-neutral-300">
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Passport &amp; National Identity Card (NIC) verification records</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Repeat guest history: see past tour packages, bills, and assigned drivers</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>One-click guest selection during quotation and tour schedule generation</span>
                  </li>
                  <li className="flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>Agency B2B vs individual traveler tagging with customized credit terms</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* VEHICLE CATEGORIES COMPATIBILITY */}
      <section id="fleet-types" className="py-24 container mx-auto px-6 text-center border-t border-white/5">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-4">
          <Car className="w-4 h-4" />
          <span>Vehicle Class Support</span>
        </div>
        <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
          Real-World Fleet Categories
        </h2>
        <p className="text-neutral-400 mb-16 font-subheading max-w-2xl mx-auto">
          From luxury chauffeur SUVs to 29-seater tour coaches, Vigil manages custom rate cards, seating capacities, and A/C configurations for every commercial vehicle category.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-6 max-w-6xl mx-auto">
          {[
            {
              icon: Car,
              label: "Cars (CAR)",
              models: "Toyota Prius, Axio, Premio, Alto",
              role: "Transfers & city hires",
            },
            {
              icon: Bus,
              label: "Vans (VAN)",
              models: "Toyota KDH 200 Super GL, Caravan",
              role: "Family tours & corporate travel",
            },
            {
              icon: Package,
              label: "SUVs (SUV)",
              models: "BYD Sealion 6, Land Cruiser Prado",
              role: "Upcountry & VIP luxury",
            },
            {
              icon: Bus,
              label: "Coaches (BUS)",
              models: "Toyota Coaster 29-seater with Dual A/C",
              role: "Tour delegations",
            },
            {
              icon: Compass,
              label: "Three-Wheelers (TUKTUK)",
              models: "Local excursions & sightseeing",
              role: "Custom tariff & tour itineraries",
            },
          ].map((item, i) => (
            <div
              key={i}
              className="bg-white/[0.02] border border-white/10 hover:border-primary/50 rounded-2xl p-6 flex flex-col items-center text-center transition-all hover:-translate-y-1 hover:shadow-[0_10px_30px_rgba(232,115,42,0.15)] group"
            >
              <div className="w-14 h-14 rounded-2xl bg-primary/10 border border-primary/20 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                <item.icon className="w-7 h-7 text-primary" strokeWidth={1.5} />
              </div>
              <div className="font-bold text-white text-base mb-1">{item.label}</div>
              <div className="text-primary text-xs font-semibold mb-2">{item.models}</div>
              <div className="text-neutral-400 text-xs mt-auto">{item.role}</div>
            </div>
          ))}
        </div>

        {/* Genuine Fleet Directory Showcase */}
        <div className="mt-16 max-w-5xl mx-auto relative z-10 text-left">
          <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-orange-500/20 to-primary/30 rounded-2xl blur-xl opacity-40 pointer-events-none" />
          <div className="relative z-10 bg-[#070709] border border-primary/40 hover:border-primary/70 rounded-2xl shadow-[0_20px_60px_-15px_rgba(232,115,42,0.25)] overflow-hidden transition-all duration-500 group">
            {/* Genuine Vehicles Screenshot */}
            <div className="relative">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src="/vigil-vehicles.png"
                alt="Vigil Comprehensive Commercial Fleet Management, Rate Cards & Capacities Table"
                className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
              />
              <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
            </div>
          </div>
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mt-4 px-2 text-xs text-neutral-400">
            <span className="flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4 text-primary" />
              Live fleet registry with package tariffs, daily rate baselines, and excess KM pricing.
            </span>
            <span className="font-mono text-primary font-semibold">12 Fleet Categories Supported</span>
          </div>
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 bg-black border-t border-primary/10 relative">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Commercial Software Licensing</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
            Simple, Transparent Subscription Plans
          </h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mb-10 text-sm sm:text-base">
            Choose your plan and complete your subscription via Dodo Payments. Once subscribed, you immediately receive access to download the Vigil Windows desktop suite, download the mobile driver APK, and activate your license key.
          </p>

          {/* Billing Toggle Pill */}
          <div className="flex items-center justify-center mb-14">
            <div className="inline-flex items-center p-1.5 rounded-full bg-white/[0.04] border border-white/10 backdrop-blur-md">
              <button
                type="button"
                onClick={() => setBillingCycle("monthly")}
                className={`px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 ${
                  billingCycle === "monthly"
                    ? "bg-primary text-white shadow-[0_0_20px_rgba(232,115,42,0.4)]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                Monthly Billing
              </button>
              <button
                type="button"
                onClick={() => setBillingCycle("annual")}
                className={`relative px-6 py-2.5 rounded-full text-sm font-semibold transition-all duration-300 flex items-center gap-2 ${
                  billingCycle === "annual"
                    ? "bg-primary text-white shadow-[0_0_20px_rgba(232,115,42,0.4)]"
                    : "text-neutral-400 hover:text-white"
                }`}
              >
                <span>Annual Billing</span>
                <span
                  className={`text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 rounded-full transition-colors ${
                    billingCycle === "annual"
                      ? "bg-black/30 text-white border border-white/20"
                      : "bg-primary/20 text-primary border border-primary/30"
                  }`}
                >
                  2 Months Free
                </span>
              </button>
            </div>
          </div>

          {/* Pricing Cards Grid */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto items-stretch">
            {PRICING_TIERS.map((tier) => {
              const currentPricing = billingCycle === "annual" ? tier.annual : tier.monthly;
              const isPopular = tier.isPopular;

              return (
                <div
                  key={tier.id}
                  className={`rounded-3xl p-8 text-left flex flex-col justify-between transition-all duration-300 ${
                    isPopular
                      ? "bg-primary/5 border-2 border-primary relative transform md:-translate-y-4 shadow-[0_20px_60px_rgba(232,115,42,0.2)]"
                      : "bg-[#050505] border border-white/10 hover:border-white/20"
                  }`}
                >
                  {/* Top Popular Badge */}
                  {isPopular && (
                    <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3.5 py-1 rounded-full uppercase tracking-wider shadow-[0_0_15px_rgba(232,115,42,0.6)] flex items-center gap-1.5">
                      <Sparkles className="w-3.5 h-3.5" />
                      <span>Most Popular</span>
                    </div>
                  )}

                  <div>
                    {/* Header */}
                    <h3
                      className={`text-2xl font-heading font-bold mb-1 ${
                        isPopular ? "text-primary" : "text-white"
                      }`}
                    >
                      {tier.name}
                    </h3>
                    <p className="text-neutral-400 text-xs mb-6 min-h-[32px]">
                      {tier.subtitle}
                    </p>

                    {/* Price with smooth animation */}
                    <div className="mb-4">
                      <AnimatePresence mode="wait">
                        <motion.div
                          key={billingCycle}
                          initial={{ opacity: 0, y: -6 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 6 }}
                          transition={{ duration: 0.2 }}
                        >
                          <div
                            className={`text-4xl font-bold font-heading ${
                              isPopular ? "text-primary" : "text-white"
                            }`}
                          >
                            {currentPricing.priceFormatted}
                            <span className="text-base text-neutral-500 font-normal font-sans ml-1">
                              {currentPricing.period}
                            </span>
                          </div>
                          <div className="text-xs text-neutral-400 mt-1 min-h-[18px]">
                            {currentPricing.subtext || "Billed monthly"}
                          </div>
                        </motion.div>
                      </AnimatePresence>
                    </div>

                    {/* Setup Fee Display */}
                    <div className="mb-6 pb-5 border-b border-white/10">
                      <div className="text-[11px] text-neutral-400 leading-snug flex items-start gap-1.5">
                        <span className="w-1.5 h-1.5 rounded-full bg-primary/60 shrink-0 mt-1" />
                        <span>{billingCycle === "annual" ? tier.setupFee.annual : tier.setupFee.monthly}</span>
                      </div>
                    </div>

                    {/* Feature List */}
                    <ul className="space-y-3.5 mb-8">
                      {tier.features.map((feat, fi) => {
                        const isSectionHeader = feat.startsWith("Everything in");
                        return (
                          <li key={fi} className="flex items-start text-sm">
                            <CheckCircle2 className="w-4 h-4 text-primary mr-3 shrink-0 mt-0.5" />
                            <span
                              className={
                                isSectionHeader
                                  ? "text-primary font-semibold"
                                  : isPopular
                                  ? "text-white font-medium"
                                  : "text-neutral-300"
                              }
                            >
                              {feat}
                            </span>
                          </li>
                        );
                      })}
                    </ul>
                  </div>

                  {/* CTA Button Aligned to Bottom */}
                  <div className="pt-2">
                    <Link href={tier.ctaHref(billingCycle)} className="block w-full">
                      <button
                        className={`w-full text-sm text-center font-bold transition-all ${
                          isPopular
                            ? "py-4 rounded-xl bg-primary hover:bg-primary-600 text-white shadow-[0_0_20px_rgba(232,115,42,0.4)]"
                            : "py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold"
                        }`}
                      >
                        {tier.ctaText}
                      </button>
                    </Link>
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add-On Strip Below Cards */}
          <div className="max-w-6xl mx-auto mt-8 p-5 rounded-2xl bg-[#080808] border border-white/10 text-neutral-300 text-xs sm:text-sm text-center md:text-left flex flex-col md:flex-row items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 rounded-xl bg-primary/10 border border-primary/20 flex items-center justify-center shrink-0">
                <Sparkles className="w-4 h-4 text-primary" />
              </div>
              <div className="leading-relaxed">
                <span className="text-white font-semibold">Custom Fleets &amp; Priority SLA:</span>{" "}
                Async <span className="text-primary font-semibold">Priority Ticket SLA</span> included on Enterprise. Managing more than 75 vehicles? Contact us for a custom fleet quote.
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center gap-1.5 text-primary hover:text-primary-400 font-semibold text-xs sm:text-sm whitespace-nowrap transition-colors"
            >
              <span>Contact for Custom Quote</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>

          {/* Commercial Policy Clarification Notice */}
          <div className="max-w-3xl mx-auto mt-12 p-6 rounded-2xl bg-white/[0.02] border border-white/10 text-neutral-400 text-xs text-left flex items-start gap-3">
            <ShieldCheck className="w-5 h-5 text-primary shrink-0 mt-0.5" />
            <div>
              <span className="text-white font-bold">Bitgard Commercial Licensing Policy:</span>{" "}
              Bitgard provides Vigil exclusively as a subscription-based commercial platform. We do not offer free tiers, ad-supported versions, or trial licenses. Subscribed operators receive complete desktop installer download rights, driver APK access, regular platform upgrades, and license key activation via Dodo Payments.
            </div>
          </div>

          {/* AEO/GEO Structured Comparison Table */}
          <div className="max-w-6xl mx-auto mt-14 rounded-2xl bg-[#080808] border border-white/10 overflow-hidden">
            <div className="p-6 border-b border-white/10">
              <h3 className="text-xl font-heading font-bold text-white">
                Vigil Plan Comparison &amp; Operator Guide
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400 mt-1">
                Built for Sri Lanka &amp; global tour agencies: compare fleet limits, workstation seats, GPS radar, and multi-currency invoicing across tiers.
              </p>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left border-collapse text-xs sm:text-sm">
                <thead>
                  <tr className="border-b border-white/10 bg-white/[0.02]">
                    <th className="p-4 text-neutral-300 font-semibold">Capability</th>
                    <th className="p-4 text-neutral-300 font-semibold">Starter ($21/mo)</th>
                    <th className="p-4 text-primary font-bold">Professional ($45/mo)</th>
                    <th className="p-4 text-white font-semibold">Enterprise ($117/mo)</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-white/5 text-neutral-300">
                  <tr>
                    <td className="p-4 font-medium text-white">Included Fleet Vehicles</td>
                    <td className="p-4">Up to 10 (+$2.10/extra)</td>
                    <td className="p-4">Up to 25 (+$1.80/extra)</td>
                    <td className="p-4">Up to 75 (+$1.56/extra)</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Office Workstations</td>
                    <td className="p-4">1 Workstation + Cloud</td>
                    <td className="p-4">3 Workstations + Cloud</td>
                    <td className="p-4">10 Workstations + Cloud</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Tour Quotations &amp; Multi-Currency Billing</td>
                    <td className="p-4">Included (LKR, USD, EUR, GBP)</td>
                    <td className="p-4">Included + Route OSRM Sync</td>
                    <td className="p-4">Included + Audit Swap Logs</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Live Driver GPS Radar &amp; Mobile Sync</td>
                    <td className="p-4 text-neutral-500">Upgrade to Pro</td>
                    <td className="p-4 text-emerald-400 font-medium">Included (Real-Time)</td>
                    <td className="p-4 text-emerald-400 font-medium">Included + Priority SLA</td>
                  </tr>
                  <tr>
                    <td className="p-4 font-medium text-white">Security Controls</td>
                    <td className="p-4">TOTP 2FA &amp; PostgreSQL RLS</td>
                    <td className="p-4">TOTP 2FA, RLS &amp; CSP Nonce</td>
                    <td className="p-4">Full Audit Trails &amp; Device Revoke</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </div>
        </div>
      </section>

      {/* SOFTWARE DOWNLOAD & ACTIVATION SECTION */}
      <section id="download" className="py-24 container mx-auto px-6">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/20 text-primary text-xs font-bold uppercase tracking-wider mb-3">
              <Download className="w-4 h-4" />
              <span>Subscriber Download Portal</span>
            </div>
            <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">
              Download Vigil Software Suite
            </h2>
            <p className="text-neutral-400 max-w-2xl mx-auto text-sm sm:text-base">
              Starter subscribers receive the Vigil Admin Desktop Suite. Professional and Enterprise subscribers unlock both Vigil Admin Desktop and the Vigil Driver Mobile App (.apk).
            </p>
          </div>

          {/* 3 Step Flow */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 relative">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm mb-4">
                1
              </div>
              <h3 className="text-white font-bold mb-2">1. Subscribe on Bitgard</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Choose a plan (Starter, Professional, or Enterprise) and complete checkout via Dodo Payments.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 relative">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm mb-4">
                2
              </div>
              <h3 className="text-white font-bold mb-2">2. Install Desktop Suite</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Download the official Vigil Windows setup installer (.exe) and run the setup wizard on your computers.
              </p>
            </div>
            <div className="p-6 rounded-2xl bg-white/[0.02] border border-white/10 relative">
              <div className="w-8 h-8 rounded-full bg-primary/20 text-primary font-bold flex items-center justify-center text-sm mb-4">
                3
              </div>
              <h3 className="text-white font-bold mb-2">3. Sign In &amp; Activate</h3>
              <p className="text-neutral-400 text-xs leading-relaxed">
                Launch Vigil, log in using your subscriber credentials provided during Bitgard registration, and start managing your fleet.
              </p>
            </div>
          </div>

          {/* Subscriber Verification Status Banner */}
          {unlockedDownloads && (
            <div className="mb-8 bg-gradient-to-r from-emerald-950/70 via-emerald-900/40 to-black border border-emerald-500/40 rounded-2xl p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <div className="flex flex-wrap items-center gap-2 mb-1">
                  <CheckCircle2 className="w-5 h-5 text-emerald-400" />
                  <span className="text-white font-bold">
                    {unlockedDownloads.subscriber.companyName}
                  </span>
                  <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold">
                    {unlockedDownloads.subscriber.tier} &bull; {unlockedDownloads.subscriber.status}
                  </span>
                </div>
                <p className="text-xs text-emerald-200/80">
                  Verified for {unlockedDownloads.subscriber.email} (License {unlockedDownloads.subscriber.licenseHint})
                </p>
              </div>
              <a
                href={unlockedDownloads.portalLoginUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white text-xs font-semibold transition-all whitespace-nowrap"
              >
                <ExternalLink className="w-3.5 h-3.5" />
                Open Admin Web Portal
              </a>
            </div>
          )}

          {/* Dual Download Boxes: Admin Desktop + Driver Mobile APK */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* 1. Vigil Admin Desktop Suite */}
            <div className="bg-gradient-to-b from-white/[0.04] to-black border border-primary/30 rounded-3xl p-8 shadow-[0_20px_60px_rgba(232,115,42,0.12)] flex flex-col justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-primary/20 border border-primary/40 flex items-center justify-center shrink-0">
                  <Laptop className="w-7 h-7 text-primary" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-xl font-heading font-bold text-white">
                      Vigil Admin Desktop Suite
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-primary/20 text-primary font-semibold border border-primary/30">
                      v{unlockedDownloads?.downloadUrls.desktopVersion || "0.1.2"}
                    </span>
                  </div>
                  <p className="text-neutral-400 text-sm mb-3">
                    Windows 10 / 11 / Windows Server (64-bit) &bull; Tour Dispatch, Settlements &amp; Fleet Radar
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                    <span>.EXE &amp; .MSI Installers</span>
                    <span>&bull;</span>
                    <span>Live Cloud Sync</span>
                    <span>&bull;</span>
                    <span>Subscriber Access</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {unlockedDownloads ? (
                  <>
                    <a
                      href={unlockedDownloads.downloadUrls.windowsExe}
                      download={`Vigil-Setup-v${unlockedDownloads.downloadUrls.desktopVersion}-x64.exe`}
                      className="bg-primary hover:bg-primary-600 text-white font-bold px-6 py-4 rounded-xl shadow-[0_0_20px_rgba(232,115,42,0.35)] transition-all flex items-center justify-center gap-2 text-center"
                    >
                      <Download className="w-5 h-5" />
                      <span>Download Admin Installer (.exe)</span>
                    </a>
                    <div className="flex items-center justify-center gap-3 text-xs text-neutral-400 py-1">
                      <a
                        href={unlockedDownloads.downloadUrls.windowsMsi}
                        download={`Vigil-Setup-v${unlockedDownloads.downloadUrls.desktopVersion}-x64.msi`}
                        className="hover:text-white underline transition-colors"
                      >
                        Download .MSI Package
                      </a>
                      <span>&bull;</span>
                      <a
                        href={unlockedDownloads.portalLoginUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="hover:text-white underline transition-colors"
                      >
                        Launch Web App &rarr;
                      </a>
                    </div>
                  </>
                ) : (
                  <button
                    type="button"
                    onClick={focusSubscriberVerifyForm}
                    className="bg-white/10 hover:bg-primary hover:text-white border border-white/15 text-neutral-200 font-bold px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4 text-primary" />
                    <span>Verify Subscription to Download (.exe / .msi)</span>
                  </button>
                )}
              </div>
            </div>

            {/* 2. Vigil Driver Mobile App APK (Professional & Enterprise Only) */}
            <div className="bg-gradient-to-b from-white/[0.04] to-black border border-emerald-500/30 rounded-3xl p-8 shadow-[0_20px_60px_rgba(16,185,129,0.1)] flex flex-col justify-between gap-8">
              <div className="flex items-start gap-5">
                <div className="w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/35 flex items-center justify-center shrink-0">
                  <Smartphone className="w-7 h-7 text-emerald-400" />
                </div>
                <div>
                  <div className="flex flex-wrap items-center gap-2 mb-1.5">
                    <h3 className="text-xl font-heading font-bold text-white">
                      Vigil Driver Mobile App
                    </h3>
                    <span className="text-xs px-2.5 py-0.5 rounded-full bg-emerald-500/15 text-emerald-300 font-semibold border border-emerald-500/30">
                      v{unlockedDownloads?.downloadUrls.driverAppVersion || "1.0.7"} APK
                    </span>
                    <span className="text-[11px] px-2 py-0.5 rounded-full bg-white/10 text-neutral-300 border border-white/15 font-medium">
                      Pro &amp; Enterprise
                    </span>
                  </div>
                  <p className="text-neutral-400 text-sm mb-3">
                    Android 8.0+ &bull; Active Tour Dispatch, Live GPS Tracking, Expenses &amp; Push Alerts
                  </p>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-neutral-500">
                    <span>Release Signed APK</span>
                    <span>&bull;</span>
                    <span>Background GPS</span>
                    <span>&bull;</span>
                    <span>Professional / Enterprise</span>
                  </div>
                </div>
              </div>

              <div className="flex flex-col gap-3">
                {unlockedDownloads ? (
                  unlockedDownloads.downloadUrls.canDownloadDriverApp &&
                  unlockedDownloads.downloadUrls.driverApk ? (
                    <>
                      <a
                        href={unlockedDownloads.downloadUrls.driverApk}
                        download={`Vigil-Driver-App-v${unlockedDownloads.downloadUrls.driverAppVersion}.apk`}
                        className="bg-emerald-500 hover:bg-emerald-400 text-black font-bold px-6 py-4 rounded-xl shadow-[0_0_20px_rgba(16,185,129,0.35)] transition-all flex items-center justify-center gap-2 text-center"
                      >
                        <Download className="w-5 h-5" />
                        <span>Download Driver App (.apk)</span>
                      </a>
                      <div className="flex items-center justify-center gap-3 text-xs text-neutral-400 py-1">
                        <span>Enable &ldquo;Install unknown apps&rdquo; on driver Android device</span>
                      </div>
                    </>
                  ) : (
                    <div className="space-y-3">
                      <div className="p-3.5 rounded-xl bg-amber-500/10 border border-amber-500/30 text-amber-200 text-xs leading-relaxed">
                        Driver Mobile App is included exclusively with{" "}
                        <span className="font-bold text-white">Professional</span> and{" "}
                        <span className="font-bold text-white">Enterprise</span> plans (Your plan:{" "}
                        <span className="font-semibold">{unlockedDownloads.subscriber.tier}</span>).
                      </div>
                      <Link
                        href="/checkout/vigil?tier=professional"
                        className="bg-white/10 hover:bg-primary hover:text-white border border-white/20 text-white font-bold px-6 py-3.5 rounded-xl transition-all flex items-center justify-center gap-2 text-sm"
                      >
                        <ArrowRight className="w-4 h-4" />
                        <span>Upgrade to Professional for Driver App</span>
                      </Link>
                    </div>
                  )
                ) : (
                  <button
                    type="button"
                    onClick={focusSubscriberVerifyForm}
                    className="bg-white/10 hover:bg-emerald-500 hover:text-black border border-white/15 text-neutral-200 font-bold px-6 py-4 rounded-xl transition-all flex items-center justify-center gap-2"
                  >
                    <Lock className="w-4 h-4 text-emerald-400" />
                    <span>Verify Pro / Enterprise Subscription (.apk)</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          {/* Subscriber Verification Form */}
          <div
            id="subscriber-verify-form"
            className="mt-10 bg-white/[0.02] border border-white/10 rounded-2xl p-6 sm:p-8"
          >
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-5">
              <div>
                <h4 className="text-white font-bold text-base flex items-center gap-2">
                  <ShieldCheck className="w-5 h-5 text-primary" />
                  Subscriber Verification Portal (Admin &amp; Driver App Access)
                </h4>
                <p className="text-neutral-400 text-xs mt-1">
                  Verify your active Vigil subscription using your registered company email and license key, or request a 6-digit email verification code.
                </p>
              </div>
              <div className="inline-flex p-1 rounded-xl bg-black/60 border border-white/10 self-start">
                <button
                  type="button"
                  onClick={() => {
                    setVerifyMode("license");
                    setDownloadError(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    verifyMode === "license"
                      ? "bg-primary text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  License Key
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setVerifyMode("otp");
                    setDownloadError(null);
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    verifyMode === "otp"
                      ? "bg-primary text-white"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  Email OTP Code
                </button>
              </div>
            </div>

            {verifyMode === "license" ? (
              <form onSubmit={handleDownloadVerification} className="grid grid-cols-1 md:grid-cols-3 gap-3">
                <input
                  id="subscriber-verify-email"
                  type="email"
                  required
                  value={downloadEmail}
                  onChange={(e) => setDownloadEmail(e.target.value)}
                  placeholder="Subscriber email (company@domain.com)"
                  className="bg-black/60 border border-white/15 focus:border-primary rounded-xl px-4 py-3 text-white text-sm outline-none"
                />
                <input
                  type="text"
                  required
                  value={licenseKeyInput}
                  onChange={(e) => setLicenseKeyInput(e.target.value)}
                  placeholder="Vigil License Key (e.g. VIGIL-XXXX-XXXX)"
                  className="bg-black/60 border border-white/15 focus:border-primary rounded-xl px-4 py-3 text-white text-sm font-mono outline-none"
                />
                <button
                  type="submit"
                  disabled={verifyingAccess}
                  className="bg-primary hover:bg-primary-600 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                >
                  {verifyingAccess ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Key className="w-4 h-4" />
                  )}
                  <span>Unlock Downloads</span>
                </button>
              </form>
            ) : (
              <div className="space-y-3">
                <form onSubmit={handleSendDownloadOtp} className="flex flex-col sm:flex-row gap-3">
                  <input
                    id="subscriber-verify-email"
                    type="email"
                    required
                    value={downloadEmail}
                    onChange={(e) => setDownloadEmail(e.target.value)}
                    placeholder="Registered subscriber email (company@domain.com)"
                    className="flex-1 bg-black/60 border border-white/15 focus:border-primary rounded-xl px-4 py-3 text-white text-sm outline-none"
                  />
                  <button
                    type="submit"
                    disabled={verifyingAccess}
                    className="bg-white/10 hover:bg-white/20 disabled:opacity-60 border border-white/20 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                  >
                    {verifyingAccess ? (
                      <Loader2 className="w-4 h-4 animate-spin" />
                    ) : (
                      <Mail className="w-4 h-4" />
                    )}
                    <span>{otpSent ? "Resend 6-Digit Code" : "Send 6-Digit Code"}</span>
                  </button>
                </form>

                {otpSent && (
                  <form onSubmit={handleDownloadVerification} className="flex flex-col sm:flex-row gap-3">
                    <input
                      type="text"
                      inputMode="numeric"
                      pattern="\d{6}"
                      maxLength={6}
                      required
                      value={otpInput}
                      onChange={(e) => setOtpInput(e.target.value.replace(/\D/g, ""))}
                      placeholder="Enter 6-digit code from email"
                      className="flex-1 bg-black/60 border border-primary/40 focus:border-primary rounded-xl px-4 py-3 text-white text-sm font-mono tracking-widest outline-none"
                    />
                    <button
                      type="submit"
                      disabled={verifyingAccess || otpInput.length !== 6}
                      className="bg-primary hover:bg-primary-600 disabled:opacity-60 text-white font-semibold px-6 py-3 rounded-xl text-sm transition-all flex items-center justify-center gap-2 whitespace-nowrap"
                    >
                      {verifyingAccess ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <CheckCircle2 className="w-4 h-4" />
                      )}
                      <span>Verify &amp; Unlock</span>
                    </button>
                  </form>
                )}
              </div>
            )}

            {downloadError && (
              <div className="mt-4 p-4 rounded-xl bg-red-500/10 border border-red-500/30 text-red-300 text-xs flex items-center gap-2">
                <AlertCircle className="w-4 h-4 shrink-0" />
                <span>{downloadError}</span>
              </div>
            )}

            {downloadNotice && (
              <div className="mt-4 p-4 rounded-xl bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 shrink-0" />
                <span>{downloadNotice}</span>
              </div>
            )}
          </div>
        </div>
      </section>

      {/* VISIBLE FAQ SECTION (ALIGNED WITH FAQPAGE JSON-LD) */}
      <section className="py-20 border-t border-white/10 bg-[#050507]">
        <div className="container mx-auto px-6 max-w-4xl">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-4xl font-heading font-bold text-white mb-3">
              Frequently Asked Questions About Vigil
            </h2>
            <p className="text-sm text-neutral-400">
              Vigil is Bitgard&apos;s dedicated Tour Management, Vehicle Hire Billing, &amp; Live GPS Fleet OS.
            </p>
          </div>
          <div className="space-y-4">
            {VIGIL_FAQS.map((item, idx) => (
              <div
                key={idx}
                className="rounded-2xl bg-white/[0.02] border border-white/10 p-6"
              >
                <h3 className="text-base font-heading font-semibold text-white mb-2">
                  {item.q}
                </h3>
                <p className="text-sm text-neutral-300 leading-relaxed">
                  {item.a}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
