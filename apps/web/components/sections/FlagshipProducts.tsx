"use client";

import React from "react";
import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  ShieldCheck,
  AlertCircle,
  X,
  Lock,
  Sparkles,
} from "lucide-react";

export function FlagshipProducts() {
  return (
    <section
      id="products"
      className="py-24 md:py-32 bg-[#000000] border-b border-white/10 relative overflow-hidden"
    >
      {/* Subtle section ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-[720px] max-w-[90vw] h-[280px] rounded-full bg-primary/[0.05] blur-[130px]"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        {/* PROBLEM TO SOLUTION COMPARISON */}
        <div className="max-w-5xl mx-auto mb-28 md:mb-36">
          <div className="text-center mb-14 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>The Operational Bottleneck</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-4 text-balance leading-[1.12]">
              Fragmented software costs your business time and revenue
            </h2>
            <p className="text-sm sm:text-base text-neutral-400 text-pretty max-w-2xl mx-auto leading-relaxed">
              Most businesses still run critical operations on disconnected spreadsheets, manual paper log sheets, and fragile web apps that stall whenever the internet drops.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {/* The Legacy Dilemma */}
            <div className="relative p-7 sm:p-9 rounded-3xl bg-gradient-to-b from-[#121212] to-[#090909] border border-white/10 overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-red-500/45 to-transparent"
              />
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-red-500/10 border border-red-500/20 text-red-400 text-xs font-medium mb-5">
                  <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                  <span>The legacy dilemma</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-5 tracking-tight">
                  Disconnected and fragile systems
                </h3>
                <ul className="space-y-4 text-sm text-neutral-400">
                  {[
                    "Paper log sheets lead to unbilled kilometers and lost trip fees",
                    "Web cashier terminals freeze completely when Wi-Fi drops",
                    "Stock levels desynchronize across branches, causing surprise stockouts",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-red-500/10 border border-red-500/25 flex items-center justify-center shrink-0 mt-0.5">
                        <X className="w-3 h-3 text-red-400" />
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* The Bitgard Architecture */}
            <div className="relative p-7 sm:p-9 rounded-3xl bg-gradient-to-b from-[#161210] to-[#0a0a0a] border border-primary/30 shadow-[0_20px_60px_-25px_rgba(232,115,42,0.22)] overflow-hidden flex flex-col justify-between">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent"
              />
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-medium mb-5">
                  <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
                  <span>The Bitgard architecture</span>
                </div>
                <h3 className="text-xl font-semibold text-white mb-5 tracking-tight">
                  Native desktop speed with automatic cloud sync
                </h3>
                <ul className="space-y-4 text-sm text-neutral-200">
                  {[
                    "Local SQLite engines run transactions continuously with zero downtime",
                    "Automated telematics track every kilometer and calculate excess billing",
                    "Real-time cloud synchronization keeps all branches and fleet hubs aligned",
                  ].map((item) => (
                    <li key={item} className="flex items-start gap-3">
                      <span className="w-5 h-5 rounded-full bg-primary/15 border border-primary/35 flex items-center justify-center shrink-0 mt-0.5">
                        <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                      </span>
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </div>

        {/* SECTION HEADER: CORE PRODUCTS */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Proprietary Software Suites</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-4 text-balance leading-[1.12] max-w-3xl">
            Two specialized platforms engineered for revenue growth
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 text-pretty max-w-2xl mx-auto">
            Choose the dedicated platform built for your industry. Download the installer, activate your license key, and start operating without delay.
          </p>
        </div>

        {/* PRODUCT 01: VIGIL FLEET & TOUR OS */}
        <div className="relative mb-10 p-6 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 transition-all duration-500 overflow-hidden group">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-5 flex flex-col justify-center">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-semibold uppercase tracking-[0.12em] mb-5 w-fit">
                <Sparkles className="w-3 h-3" />
                <span>Flagship 01 &bull; Fleet &amp; Tour Ops</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight leading-snug">
                Vigil Tour Management &amp; Live Telematics Suite
              </h3>
              <p className="text-sm sm:text-base text-neutral-400 mb-7 leading-relaxed text-pretty">
                The complete operating system for modern tour operators and vehicle rental companies. Plan complex multi-day itineraries, monitor vehicles on live GPS radar, and generate multi-currency invoices with zero revenue leakage.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    title: "Day-by-day itinerary planning",
                    desc: "Map landmarks, accommodations, and driver night halts with automated quote generation.",
                  },
                  {
                    title: "Live telematics & excess billing",
                    desc: "Track odometer discrepancies, waiting hours, and excess mileage automatically.",
                  },
                  {
                    title: "Mobile driver app dispatch",
                    desc: "Send trip itineraries directly to drivers with digital start and end odometer captures.",
                  },
                ].map((feat) => (
                  <div key={feat.title} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{feat.title}</h4>
                      <p className="text-xs text-neutral-400 leading-relaxed mt-0.5">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/products/vigil"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_-4px_rgba(232,115,42,0.45)]"
                >
                  <span>Explore Vigil &amp; subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-mono text-neutral-400 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                  From $21 / month
                </span>
              </div>
            </div>

            <div className="lg:col-span-7">
              <div className="rounded-2xl p-2 bg-white/[0.03] border border-white/10 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.9)]">
                <div className="rounded-xl bg-[#080808] border border-white/10 overflow-hidden">
                  <div className="h-9 bg-[#141414] border-b border-white/10 flex items-center justify-between px-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                      <Lock className="w-3 h-3 text-neutral-500" />
                      <span>vigil.bitgard.tech/fleet</span>
                    </div>
                    <span className="w-10" />
                  </div>
                  <div className="relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/vigil-fleet.png"
                      alt="Vigil Live Fleet Management and Dispatch Dashboard"
                      className="w-full h-auto object-cover block group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* PRODUCT 02: BITGARD POS + INVENTORY */}
        <div className="relative p-6 sm:p-10 lg:p-12 rounded-3xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 transition-all duration-500 overflow-hidden group">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
          />

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <div className="rounded-2xl p-2 bg-white/[0.03] border border-white/10 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.9)]">
                <div className="rounded-xl bg-[#080808] border border-white/10 overflow-hidden">
                  <div className="h-9 bg-[#141414] border-b border-white/10 flex items-center justify-between px-3.5">
                    <div className="flex items-center gap-1.5">
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                    </div>
                    <div className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                      <Lock className="w-3 h-3 text-neutral-500" />
                      <span>bitgard-pos.desktop/register</span>
                    </div>
                    <span className="w-10" />
                  </div>
                  <div className="relative overflow-hidden">
                    {/* eslint-disable-next-line @next/next/no-img-element */}
                    <img
                      src="/pos-checkout.png"
                      alt="Bitgard POS Cashier Register and Barcode Checkout Screen"
                      className="w-full h-auto object-cover block group-hover:scale-[1.015] transition-transform duration-700 ease-out"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col justify-center order-1 lg:order-2">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-semibold uppercase tracking-[0.12em] mb-5 w-fit">
                <Sparkles className="w-3 h-3" />
                <span>Flagship 02 &bull; Retail &amp; Inventory</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight leading-snug">
                Bitgard Point of Sale &amp; Inventory Management
              </h3>
              <p className="text-sm sm:text-base text-neutral-400 mb-7 leading-relaxed text-pretty">
                Lightning-fast checkout and stock management built for retail stores, supermarkets, and multi-location businesses. Process lines quickly, automate reorders, and audit every item batch.
              </p>

              <div className="space-y-4 mb-8">
                {[
                  {
                    title: "Sub-second barcode checkout",
                    desc: "Supports split cash and card payments, instant item discounts, and custom ESC/POS receipts.",
                  },
                  {
                    title: "Automated batch & expiry tracking",
                    desc: "Receive alerts before goods spoil or stock levels dip below reorder thresholds.",
                  },
                  {
                    title: "Multi-branch stock transfers",
                    desc: "Transfer items between store rooms and warehouses with full audit logs.",
                  },
                ].map((feat) => (
                  <div key={feat.title} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0 mt-0.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-primary" />
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-white">{feat.title}</h4>
                      <p className="text-xs text-neutral-400 leading-relaxed mt-0.5">
                        {feat.desc}
                      </p>
                    </div>
                  </div>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <Link
                  href="/products/pos"
                  className="inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white font-semibold text-sm px-6 py-3 rounded-xl transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_-4px_rgba(232,115,42,0.45)]"
                >
                  <span>Explore POS &amp; subscribe</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
                <span className="text-xs font-mono text-neutral-400 px-3 py-1.5 rounded-lg bg-white/[0.03] border border-white/[0.08]">
                  From $29 / month
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
