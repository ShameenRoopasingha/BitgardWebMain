"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence, useReducedMotion } from "framer-motion";
import { ArrowRight, CheckCircle2, Monitor, Car, Shield, Activity } from "lucide-react";

export function HomepageHero() {
  const [activeTab, setActiveTab] = useState<"vigil" | "pos">("vigil");
  const prefersReducedMotion = useReducedMotion();

  return (
    <section className="relative pt-24 pb-16 lg:pt-28 lg:pb-20 bg-[#000000] border-b border-white/10 overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Offer, Copy, Primary CTA, Trust Proof */}
          <div className="lg:col-span-5 text-center lg:text-left flex flex-col items-center lg:items-start">
            {/* Eyebrow badge */}
            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#181818] border border-white/10 text-neutral-200 text-xs font-medium uppercase tracking-wider mb-5">
              <Shield className="w-3.5 h-3.5 text-primary shrink-0" />
              <span>Independent desktop and cloud software</span>
            </div>

            {/* Heading: Left-to-right gradient text (#FFFFFF -> #9B9B9B), max-w-[680px], text-balance, meaningful line break */}
            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-semibold tracking-tight max-w-[680px] text-balance bg-gradient-to-r from-white to-[#9B9B9B] bg-clip-text text-transparent leading-tight mb-5">
              Dedicated software for
              <br />
              fleets and retail stores
            </h1>

            {/* Subheading: max-w-[680px], text-pretty */}
            <p className="text-base sm:text-lg text-neutral-300 max-w-[680px] text-pretty leading-relaxed mb-7">
              Standalone products engineered for each industry. Choose Vigil for tour operations and live GPS fleet tracking, or Bitgard POS for offline retail billing and inventory control.
            </p>

            {/* Primary CTA + Non-competing secondary link */}
            <div className="flex flex-col sm:flex-row items-center gap-4 mb-7 w-full sm:w-auto">
              <a
                href="#products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-primary-600 active:scale-[0.98] text-white font-semibold text-base px-5 py-3 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[0_0_25px_rgba(232,115,42,0.35)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span>Explore products and pricing</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <Link
                href="/products/vigil#download"
                className="inline-flex items-center justify-center text-sm font-medium text-neutral-300 hover:text-white underline underline-offset-4 transition-colors duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/20 rounded-md px-2 py-1"
              >
                Download Vigil (.exe)
              </Link>
            </div>

            {/* Commercial Terms / Proof Signal */}
            <div className="flex flex-wrap items-center justify-center lg:justify-start gap-2.5 text-xs text-neutral-200">
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Commercial licensing</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Instant key activation</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-[#181818] border border-white/10">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Offline desktop ready</span>
              </span>
            </div>
          </div>

          {/* Right Column: Interactive Product Showcase Mockup */}
          <div className="lg:col-span-7 w-full">
            <div className="flex items-center justify-center lg:justify-between flex-wrap gap-3 mb-3">
              {/* Tab selector */}
              <div className="inline-flex items-center p-1 bg-[#181818] border border-white/10 rounded-xl">
                <button
                  type="button"
                  onClick={() => setActiveTab("vigil")}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeTab === "vigil"
                      ? "bg-[#272727] text-white border border-white/10"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Car className="w-4 h-4 text-primary shrink-0" />
                  <span>Vigil Fleet OS</span>
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("pos")}
                  className={`flex items-center gap-2 px-3.5 py-2 rounded-lg text-xs sm:text-sm font-medium transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                    activeTab === "pos"
                      ? "bg-[#272727] text-white border border-white/10"
                      : "text-neutral-400 hover:text-white"
                  }`}
                >
                  <Monitor className="w-4 h-4 text-primary shrink-0" />
                  <span>Bitgard POS</span>
                </button>
              </div>

              <div className="hidden sm:flex items-center gap-2 text-xs text-neutral-400 font-mono">
                <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                <span>Live Cloud + Offline Sync</span>
              </div>
            </div>

            {/* Window Mockup Frame */}
            <div className="relative rounded-2xl bg-[#181818] border border-white/10 shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)] overflow-hidden">
              {/* Window header */}
              <div className="h-9 bg-[#181818] border-b border-white/10 flex items-center justify-between px-4">
                <div className="flex items-center gap-2">
                  <div className="w-2.5 h-2.5 rounded-full bg-[#313131] border border-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#313131] border border-white/10" />
                  <div className="w-2.5 h-2.5 rounded-full bg-[#313131] border border-white/10" />
                  <span className="text-xs text-neutral-400 font-mono ml-2">
                    {activeTab === "vigil" ? "vigil.bitgard.tech" : "bitgard-pos.desktop"}
                  </span>
                </div>
                <span className="text-[11px] text-neutral-400 font-mono">v0.1.1</span>
              </div>

              {/* Mockup screen with smooth transition */}
              <div className="relative aspect-[16/10] bg-[#000000] overflow-hidden">
                <AnimatePresence mode="wait">
                  {activeTab === "vigil" ? (
                    <motion.div
                      key="vigil"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full h-full"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/vigil-dashboard.png"
                        alt="Vigil Tour Operating System and Live Telematics Fleet Dashboard"
                        className="w-full h-full object-cover object-top block"
                      />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="pos"
                      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      animate={prefersReducedMotion ? { opacity: 1 } : { opacity: 1, scale: 1 }}
                      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.99 }}
                      transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                      className="relative w-full h-full"
                    >
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/pos-dashboard.png"
                        alt="Bitgard Point of Sale and Inventory Management Dashboard"
                        className="w-full h-full object-cover object-top block"
                      />
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Floating Stat Overlay */}
                <div className="hidden sm:block absolute left-4 bottom-4 z-20 bg-[#181818]/95 backdrop-blur-md border border-white/10 rounded-xl p-3 text-left shadow-lg max-w-[260px]">
                  <div className="flex items-center gap-2 mb-1">
                    <Activity className="w-4 h-4 text-primary shrink-0" />
                    <span className="text-xs font-semibold text-white">
                      {activeTab === "vigil" ? "Live Telematics Stream" : "Fast Offline Checkout"}
                    </span>
                  </div>
                  <p className="text-xs text-neutral-300">
                    {activeTab === "vigil"
                      ? "Continuous GPS radar and automated excess mileage billing."
                      : "Local SQLite billing synchronized automatically when online."}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
