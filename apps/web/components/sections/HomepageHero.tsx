"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import {
  ArrowRight,
  ArrowUpRight,
  CheckCircle2,
  Car,
  ShoppingCart,
  Sparkles,
  Check,
  Lock,
} from "lucide-react";

type SolutionId = "fleet" | "retail";

interface SolutionItem {
  id: SolutionId;
  tabLabel: string;
  icon: React.ComponentType<{ className?: string }>;
  productName: string;
  architectureTag: string;
  windowUrl: string;
  deliverables: [string, string, string];
  image: string;
  imageAlt: string;
  summaryTitle: string;
  summaryDesc: string;
  metric: string;
  ctaLabel: string;
  ctaHref: string;
}

const SOLUTIONS: SolutionItem[] = [
  {
    id: "fleet",
    tabLabel: "Tour & Fleet Ops",
    icon: Car,
    productName: "Vigil Fleet OS",
    architectureTag: "Desktop + Cloud + Driver App",
    windowUrl: "vigil.bitgard.tech/operations",
    deliverables: [
      "Day-by-day itineraries & quotes",
      "Live GPS radar & driver dispatch",
      "Auto excess-km & multi-currency billing",
    ],
    image: "/vigil-dashboard.png",
    imageAlt: "Vigil Tour Operating System and Live Telematics Fleet Dashboard",
    summaryTitle: "End-to-End Tour & Fleet Control",
    summaryDesc:
      "Plan multi-day itineraries, monitor every vehicle live on GPS radar, and automate trip invoicing in one platform.",
    metric: "100% billable trip capture",
    ctaLabel: "Explore Vigil Fleet OS",
    ctaHref: "/products/vigil",
  },
  {
    id: "retail",
    tabLabel: "Offline Retail POS",
    icon: ShoppingCart,
    productName: "Bitgard POS",
    architectureTag: "Local SQLite + Auto Cloud Sync",
    windowUrl: "bitgard-pos.desktop/checkout",
    deliverables: [
      "0.4s offline barcode checkout",
      "Split cash/card & ESC/POS receipts",
      "Uninterrupted billing without Wi-Fi",
    ],
    image: "/pos-checkout.png",
    imageAlt: "Bitgard Point of Sale Offline Cashier and Barcode Checkout Screen",
    summaryTitle: "High-Speed Offline Retail Billing",
    summaryDesc:
      "Native desktop POS engineered for rapid barcode scanning, split tender payments, and instant receipt printing.",
    metric: "0.4s barcode scan latency",
    ctaLabel: "Explore Bitgard POS",
    ctaHref: "/products/pos",
  },
];

export function HomepageHero() {
  const [activeId, setActiveId] = useState<SolutionId>("fleet");
  const prefersReducedMotion = useReducedMotion();

  const activeSolution =
    SOLUTIONS.find((item) => item.id === activeId) ?? SOLUTIONS[0];
  const ActiveIcon = activeSolution.icon;

  return (
    <section className="relative pt-36 pb-20 sm:pt-40 lg:pt-44 lg:pb-28 bg-[#000000] border-b border-white/10 overflow-hidden">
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
          {/* Refined glass eyebrow badge */}
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 shadow-[inset_0_1px_0_rgba(255,255,255,0.08)] text-neutral-200 text-[11px] sm:text-xs font-medium uppercase tracking-[0.14em] mb-7">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(232,115,42,0.9)]" />
            <span>Offline-First Business Solutions</span>
          </div>

          {/* Balanced 2-line Problem-to-Solution Headline */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
            <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
              Eliminate downtime &amp; revenue loss
            </span>
            <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
              in your fleet &amp; retail operations
            </span>
          </h1>

          {/* Concise problem-to-solution subheading */}
          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl text-pretty leading-relaxed mb-9">
            Replace paper logs, unbilled kilometers, and internet-dependent cashiers with offline-first desktop and cloud software that automates tour billing, live GPS dispatch, and sub-second POS checkout.
          </p>

          {/* Paired Action Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-9 w-full sm:w-auto">
            <a
              href="#products"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_32px_-4px_rgba(232,115,42,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
            >
              <span>Explore our solutions</span>
              <ArrowRight className="w-4 h-4 shrink-0" />
            </a>
            <Link
              href="/solutions"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.98] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20"
            >
              <span>All industry solutions</span>
              <ArrowUpRight className="w-4 h-4 text-neutral-400 shrink-0" />
            </Link>
          </div>

          {/* Minimal Inline Trust Strip */}
          <div className="flex flex-wrap items-center justify-center gap-y-2 text-xs text-neutral-400 sm:divide-x sm:divide-white/10">
            <span className="inline-flex items-center gap-1.5 px-3.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Native desktop + cloud sync</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Local SQLite offline engine</span>
            </span>
            <span className="inline-flex items-center gap-1.5 px-3.5">
              <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Instant license activation</span>
            </span>
          </div>
        </div>

        {/* Centered Interactive Solution Stage */}
        <div className="relative max-w-5xl mx-auto mt-14 lg:mt-16">
          {/* Warm horizon rim-glow behind the showcase window */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-10 left-1/2 -translate-x-1/2 w-3/4 h-28 rounded-full bg-primary/[0.14] blur-[70px]"
          />

          {/* Centered Segmented Solution Switcher */}
          <div className="flex justify-center mb-5 relative z-10">
            <div
              role="tablist"
              aria-label="Explore Bitgard solutions"
              className="inline-flex flex-wrap items-center justify-center p-1.5 bg-[#111111]/90 backdrop-blur-md border border-white/10 rounded-2xl gap-1 shadow-[0_10px_30px_rgba(0,0,0,0.6)]"
            >
              {SOLUTIONS.map((item) => {
                const Icon = item.icon;
                const isActive = item.id === activeSolution.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    onClick={() => setActiveId(item.id)}
                    className={`relative flex items-center gap-2 px-4 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                      isActive
                        ? "text-white"
                        : "text-neutral-400 hover:text-neutral-200"
                    }`}
                  >
                    {isActive && (
                      <motion.span
                        layoutId="heroSolutionActivePill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-xl bg-gradient-to-b from-[#262626] to-[#1a1a1a] border border-primary/35 shadow-[0_0_20px_rgba(232,115,42,0.18)]"
                      />
                    )}
                    <Icon
                      className={`relative z-10 w-4 h-4 shrink-0 transition-colors ${
                        isActive ? "text-primary" : "text-neutral-500"
                      }`}
                    />
                    <span className="relative z-10">{item.tabLabel}</span>
                  </button>
                );
              })}
            </div>
          </div>

          {/* Outer Double-Bezel Stage Frame */}
          <div className="relative rounded-[22px] p-2 sm:p-2.5 bg-gradient-to-b from-white/[0.08] via-white/[0.03] to-white/[0.01] border border-white/10 shadow-[0_35px_100px_-20px_rgba(0,0,0,0.95)]">
            {/* Top specular orange hairline */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-px left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
            />

            {/* Inner Application Window */}
            <div className="relative rounded-2xl bg-[#0b0b0b] border border-white/10 overflow-hidden">
              {/* Window Chrome Header */}
              <div className="h-11 bg-[#141414] border-b border-white/10 flex items-center justify-between px-4 gap-3">
                {/* Window controls */}
                <div className="flex items-center gap-1.5 shrink-0">
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 border border-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 border border-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-white/15 border border-white/10" />
                </div>

                {/* Centered address & architecture pill */}
                <div className="hidden sm:flex items-center gap-2.5 px-3 py-1 rounded-lg bg-black/50 border border-white/[0.07] text-xs text-neutral-400 font-mono min-w-0">
                  <Lock className="w-3 h-3 text-neutral-500 shrink-0" />
                  <span className="truncate text-neutral-300">
                    {activeSolution.windowUrl}
                  </span>
                  <span className="text-white/15">|</span>
                  <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                    <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                    <span>{activeSolution.architectureTag}</span>
                  </span>
                </div>

                {/* Product Suite Badge */}
                <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-lg shrink-0">
                  <Sparkles className="w-3 h-3 shrink-0" />
                  <span>{activeSolution.productName}</span>
                </span>
              </div>

              {/* 3-Column Solution Deliverables Bar */}
              <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-3">
                <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-0 sm:divide-x sm:divide-white/[0.08]">
                  {activeSolution.deliverables.map((capability, index) => (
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
                <AnimatePresence mode="wait">
                  <motion.div
                    key={activeSolution.id}
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.992 }
                    }
                    animate={
                      prefersReducedMotion
                        ? { opacity: 1 }
                        : { opacity: 1, scale: 1 }
                    }
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, scale: 0.992 }
                    }
                    transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                    className="relative w-full h-full"
                  >
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src={activeSolution.image}
                      alt={activeSolution.imageAlt}
                      className="w-full h-full object-cover object-top block"
                    />
                  </motion.div>
                </AnimatePresence>

                {/* Bottom vignette for floating HUD legibility on desktop */}
                <div className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-10" />

                {/* Desktop Unified Floating Glass Solution HUD */}
                <div className="hidden md:flex items-center justify-between gap-4 absolute inset-x-4 bottom-4 z-20 bg-[#121212]/90 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
                  <div className="flex items-center gap-3.5 min-w-0 text-left">
                    <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                      <ActiveIcon className="w-5 h-5 text-primary" />
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-2.5 mb-0.5">
                        <span className="text-sm font-semibold text-white truncate">
                          {activeSolution.summaryTitle}
                        </span>
                        <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[11px] font-mono font-medium text-primary shrink-0">
                          {activeSolution.metric}
                        </span>
                      </div>
                      <p className="text-xs text-neutral-300 truncate">
                        {activeSolution.summaryDesc}
                      </p>
                    </div>
                  </div>

                  <Link
                    href={activeSolution.ctaHref}
                    className="inline-flex items-center gap-2 bg-white/[0.07] hover:bg-primary border border-white/15 hover:border-primary text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-all duration-300 shrink-0"
                  >
                    <span>{activeSolution.ctaLabel}</span>
                    <ArrowRight className="w-3.5 h-3.5 shrink-0" />
                  </Link>
                </div>
              </div>

              {/* Mobile / Small-Tablet Docked Solution Footer */}
              <div className="md:hidden bg-[#121212] border-t border-white/10 p-4 flex flex-col gap-3 text-left">
                <div className="flex items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-white">
                    {activeSolution.summaryTitle}
                  </span>
                  <span className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] font-mono font-medium text-primary shrink-0">
                    {activeSolution.metric}
                  </span>
                </div>
                <p className="text-xs text-neutral-400 leading-relaxed">
                  {activeSolution.summaryDesc}
                </p>
                <Link
                  href={activeSolution.ctaHref}
                  className="inline-flex items-center justify-center gap-1.5 bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-white text-xs font-semibold px-4 py-2.5 rounded-xl transition-colors"
                >
                  <span>{activeSolution.ctaLabel}</span>
                  <ArrowRight className="w-3.5 h-3.5 text-primary shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
