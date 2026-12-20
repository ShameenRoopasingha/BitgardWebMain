"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { CheckCircle2, Play, Clock, TrendingUp, Store, MonitorSmartphone, Printer, CreditCard, Laptop, FileText, BarChart3, Package, Settings, Users, ArrowRight, ShieldCheck, Sparkles, Check, Lock, ShoppingCart } from "lucide-react";
import { GlareCard } from "@/components/magic/GlareCard";

export default function POSProductPage() {
  const [activeTab, setActiveTab] = useState("overview");

  return (
    <div className="min-h-screen bg-background text-foreground pb-24 overflow-hidden relative font-body">
      
      {/* Background Orbs */}
      <div className="absolute top-[10%] right-[10%] w-[50vw] h-[50vw] bg-primary/10 rounded-full blur-[150px] pointer-events-none" />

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
              <span>Bitgard POS &bull; Retail &amp; Inventory Suite</span>
            </div>

            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
              <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
                End checkout freezes &amp; stockouts
              </span>
              <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
                across every retail counter
              </span>
            </h1>

            <p className="text-base sm:text-lg text-neutral-400 max-w-2xl text-pretty leading-relaxed mb-9">
              Replace internet-dependent cashiers and manual stock counts with Bitgard POS—an offline-first desktop and cloud platform built for sub-second barcode checkout, instant receipts, and real-time multi-store inventory sync.
            </p>

            {/* Paired Action Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-9 w-full sm:w-auto">
              <a
                href="#pricing"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_32px_-4px_rgba(232,115,42,0.5)]"
              >
                <span>Subscribe to Bitgard POS</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <a
                href="#features"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.98] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300"
              >
                <span>Explore Features</span>
              </a>
            </div>

            {/* Minimal Inline Trust Strip */}
            <div className="flex flex-wrap items-center justify-center gap-y-2 text-xs text-neutral-400 sm:divide-x sm:divide-white/10">
              <span className="inline-flex items-center gap-1.5 px-3.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Local SQLite offline engine</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>ESC/POS thermal printer ready</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-3.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Instant license activation</span>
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
                    <span className="truncate text-neutral-300">bitgard-pos.desktop/checkout</span>
                    <span className="text-white/15">|</span>
                    <span className="inline-flex items-center gap-1.5 text-[11px] text-neutral-400">
                      <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                      <span>Local SQLite + Auto Cloud Sync</span>
                    </span>
                  </div>

                  <span className="inline-flex items-center gap-1.5 text-[11px] font-medium text-primary bg-primary/10 border border-primary/25 px-2.5 py-1 rounded-lg shrink-0">
                    <Sparkles className="w-3 h-3 shrink-0" />
                    <span>Bitgard POS</span>
                  </span>
                </div>

                {/* 3-Column Solution Deliverables Bar */}
                <div className="bg-[#0f0f0f] border-b border-white/10 px-4 py-3">
                  <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 sm:gap-0 sm:divide-x sm:divide-white/[0.08]">
                    {[
                      "0.4s offline barcode checkout",
                      "Split cash/card & ESC/POS receipts",
                      "Real-time stock & expiry alerts",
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
                    src="/pos-dashboard.png"
                    alt="Bitgard POS & Inventory Management Dashboard"
                    className="w-full h-full object-cover object-top block"
                  />

                  <div className="hidden md:block pointer-events-none absolute inset-x-0 bottom-0 h-36 bg-gradient-to-t from-black/90 via-black/45 to-transparent z-10" />

                  {/* Desktop Unified Floating Glass HUD */}
                  <div className="hidden md:flex items-center justify-between gap-4 absolute inset-x-4 bottom-4 z-20 bg-[#121212]/90 backdrop-blur-xl border border-white/10 rounded-xl px-4 py-3.5 shadow-[0_15px_40px_rgba(0,0,0,0.8)]">
                    <div className="flex items-center gap-3.5 min-w-0 text-left">
                      <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                        <ShoppingCart className="w-5 h-5 text-primary" />
                      </div>
                      <div className="min-w-0">
                        <div className="flex items-center gap-2.5 mb-0.5">
                          <span className="text-sm font-semibold text-white truncate">
                            Uninterrupted Checkout &amp; Live Stock
                          </span>
                          <span className="inline-flex items-center px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[11px] font-mono font-medium text-primary shrink-0">
                            0.4s barcode latency
                          </span>
                        </div>
                        <p className="text-xs text-neutral-300 truncate">
                          Keep billing at full speed when Wi-Fi drops, with automatic stock deductions and low-stock alerts.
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
                      Uninterrupted Checkout &amp; Live Stock
                    </span>
                    <span className="px-2 py-0.5 rounded-md bg-primary/10 border border-primary/20 text-[10px] font-mono font-medium text-primary shrink-0">
                      0.4s barcode latency
                    </span>
                  </div>
                  <p className="text-xs text-neutral-400 leading-relaxed">
                    Keep billing at full speed when Wi-Fi drops, with automatic stock deductions and low-stock alerts.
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

      {/* STICKY TABS */}
      <div className="sticky top-20 z-50 bg-black/60 backdrop-blur-xl border-b border-white/10">
        <div className="container mx-auto px-6 flex items-center gap-8 overflow-x-auto scrollbar-hide">
          {[
            { id: "overview", label: "Overview" },
            { id: "features", label: "Features" },
            { id: "hardware", label: "Hardware" },
            { id: "pricing", label: "Subscription Plans" }
          ].map((tab) => (
            <a
              key={tab.id}
              href={`#${tab.id}`}
              onClick={() => setActiveTab(tab.id)}
              className={`py-4 text-sm font-medium whitespace-nowrap transition-colors border-b-2 ${
                activeTab === tab.id ? "border-primary text-primary" : "border-transparent text-neutral-400 hover:text-white"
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
          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-6">Why Businesses Choose Our POS</h2>
          <p className="text-xl text-neutral-300 max-w-3xl mx-auto font-subheading">
            Stop losing sales to slow systems. Our <span className="text-primary font-bold">lightning-fast architecture</span> ensures you never keep a customer waiting, while our <span className="text-primary font-bold">real-time sync engine</span> guarantees your inventory is always accurate.
          </p>
        </div>

        {/* Workspace Preview Banner */}
        <div className="max-w-4xl mx-auto mb-20 relative rounded-2xl overflow-hidden border border-primary/30 aspect-video group bg-[#050505] shadow-[0_10px_50px_rgba(232,115,42,0.15)]">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src="/pos-dashboard.png"
            alt="POS System Live Workspace Preview"
            className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-55 transition-opacity duration-700 pointer-events-none"
          />
          <div className="absolute inset-0 bg-gradient-to-tr from-primary/15 via-black/40 to-black/80" />
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 text-center p-6 relative z-10">
            <div className="w-20 h-20 rounded-full bg-primary/20 backdrop-blur-md flex items-center justify-center border border-primary/50 group-hover:scale-110 transition-transform shadow-[0_0_30px_rgba(232,115,42,0.3)]">
              <Play className="w-8 h-8 text-primary ml-1" />
            </div>
            <div className="text-white font-heading font-bold text-xl">Bitgard POS + IMS Workspace</div>
            <p className="text-neutral-300 text-sm max-w-md">
              Real-time checkout register, automated batch expiry tracking, and instant sales analytics.
            </p>
          </div>
        </div>

        {/* Benefits Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {[
            { icon: Clock, title: "2x Faster Checkout", desc: "Process transactions in seconds with barcode scanning and smart search." },
            { icon: TrendingUp, title: "Zero Stockouts", desc: "Real-time alerts before you run out. Auto-reorder suggestions." },
            { icon: Store, title: "Multi-Location Sync", desc: "Manage 1 store or 100. Inventory syncs instantly across all locations." }
          ].map((benefit, i) => (
            <div key={i} className="bg-white/[0.02] border border-white/5 hover:border-primary/30 p-8 rounded-2xl backdrop-blur-md transition-all hover:-translate-y-2 hover:shadow-[0_10px_30px_rgba(232,115,42,0.1)] group">
              <benefit.icon className="w-10 h-10 text-primary mb-6 group-hover:scale-110 transition-transform" />
              <h3 className="text-xl font-bold text-white mb-3">{benefit.title}</h3>
              <p className="text-neutral-400 leading-relaxed">{benefit.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* FEATURES ZIGZAG */}
      <section id="features" className="py-24 bg-[#080808] border-y border-white/5 overflow-hidden">
        <div className="container mx-auto px-6">
          <div className="text-center mb-24">
            <h2 className="text-4xl md:text-5xl font-heading font-bold text-primary">Powerful Features</h2>
          </div>

          <div className="space-y-32">
            {[
              {
                id: "01",
                title: "Fast Checkout & Billing",
                desc: "Never keep a line waiting. Our interface is optimized for speed, supporting complex split payments, discounts, and custom items on the fly.",
                features: ["Barcode & QR scanning", "Custom item search", "Split & partial payments", "Digital receipts (SMS/Email)"],
                img: (
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-orange-500/20 to-primary/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10 bg-[#070709] border border-primary/30 hover:border-primary/60 rounded-2xl shadow-[0_20px_50px_-15px_rgba(232,115,42,0.25)] overflow-hidden transition-all duration-500">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/pos-checkout.png"
                        alt="Fast Checkout & POS Cashier Register"
                        className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                    </div>
                  </div>
                )
              },
              {
                id: "02",
                title: "Real-Time Inventory",
                desc: "Know exactly what you have, where it is, and what it's worth. Every sale instantly updates stock levels across your entire network.",
                features: ["Live stock tracking", "Low-stock alerts", "Stock transfers", "Batch & expiry tracking"],
                img: (
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-orange-500/20 to-primary/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10 bg-[#070709] border border-primary/30 hover:border-primary/60 rounded-2xl shadow-[0_20px_50px_-15px_rgba(232,115,42,0.25)] overflow-hidden transition-all duration-500">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/pos-inventory.png"
                        alt="Real-Time Inventory and Batch Tracking"
                        className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                    </div>
                  </div>
                ),
                reversed: true
              },
              {
                id: "03",
                title: "Sales Reports & Analytics",
                desc: "Turn data into profit. Identify your best-selling items, most profitable hours, and top-performing staff with visual dashboards.",
                features: ["Trend line charts", "Revenue heatmaps", "Staff performance", "Export to PDF/Excel"],
                img: (
                  <div className="relative group">
                    <div className="absolute -inset-1 bg-gradient-to-r from-primary/30 via-orange-500/20 to-primary/30 rounded-2xl blur-xl opacity-50 group-hover:opacity-75 transition-opacity duration-500 pointer-events-none" />
                    <div className="relative z-10 bg-[#070709] border border-primary/30 hover:border-primary/60 rounded-2xl shadow-[0_20px_50px_-15px_rgba(232,115,42,0.25)] overflow-hidden transition-all duration-500">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/pos-reports.png"
                        alt="Sales Analytics & Revenue Reports"
                        className="w-full h-auto object-cover rounded-2xl block border border-white/5 group-hover:scale-[1.01] transition-transform duration-500"
                      />
                      <div className="absolute inset-0 bg-gradient-to-tr from-transparent via-white/[0.03] to-transparent pointer-events-none" />
                    </div>
                  </div>
                )
              }
            ].map((block, i) => (
              <div key={i} className={`flex flex-col ${block.reversed ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-16 relative`}>
                {/* Huge Background Number */}
                <div className={`absolute ${block.reversed ? '-right-10' : '-left-10'} -top-20 text-[200px] font-heading font-bold text-primary/5 select-none pointer-events-none`}>
                  {block.id}
                </div>
                
                <div className="w-full lg:w-1/2 relative z-10">
                  {block.img}
                </div>
                <div className="w-full lg:w-1/2 relative z-10">
                  <h3 className="text-3xl font-heading font-bold text-white mb-4">{block.title}</h3>
                  <p className="text-neutral-400 text-lg mb-8">{block.desc}</p>
                  <ul className="space-y-4">
                    {block.features.map((feat, fi) => (
                      <li key={fi} className="flex items-center gap-3">
                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center border border-primary/50">
                          <CheckCircle2 className="w-3 h-3 text-primary" />
                        </div>
                        <span className="text-neutral-200">{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* HARDWARE COMPATIBILITY */}
      <section id="hardware" className="py-24 container mx-auto px-6 text-center">
        <h2 className="text-3xl md:text-4xl font-heading font-bold text-white mb-4">Works With Your Hardware</h2>
        <p className="text-neutral-400 mb-16 font-subheading">Works on any device with a modern browser.</p>

        <div className="flex flex-wrap justify-center gap-6 max-w-4xl mx-auto">
          {[
            { icon: MonitorSmartphone, label: "Tablet / iPad" },
            { icon: Laptop, label: "Touchscreen PC" },
            { icon: Printer, label: "Receipt Printer" },
            { icon: CreditCard, label: "Card Reader" }
          ].map((item, i) => (
            <div key={i} className="bg-white/[0.02] border border-white/5 rounded-2xl p-6 w-[160px] flex flex-col items-center gap-4 hover:border-primary/50 transition-colors cursor-default">
              <item.icon className="w-10 h-10 text-primary" strokeWidth={1.5} />
              <span className="text-sm font-medium text-neutral-300">{item.label}</span>
            </div>
          ))}
        </div>
      </section>

      {/* PRICING SECTION */}
      <section id="pricing" className="py-24 bg-black border-t border-primary/10 relative">
        <div className="container mx-auto px-6 text-center">
          <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/30 text-primary text-xs font-bold uppercase tracking-wider mb-4">
            <ShieldCheck className="w-4 h-4" />
            <span>Commercial Software Licensing</span>
          </div>

          <h2 className="text-3xl md:text-5xl font-heading font-bold text-white mb-4">Simple, Transparent Subscription Plans</h2>
          <p className="text-neutral-400 max-w-2xl mx-auto mb-16 text-sm sm:text-base">
            Choose your subscription tier. Once subscribed, you immediately receive access to deploy the Bitgard POS suite, connect your cashier terminals, and activate your license key.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
            {/* Starter */}
            <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 text-left">
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Starter</h3>
              <p className="text-neutral-400 text-sm mb-6">Perfect for single stores</p>
              <div className="text-4xl font-bold text-white mb-8">$29<span className="text-lg text-neutral-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>1 Location / Terminal</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Basic POS &amp; Cashier</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Instant License Activation</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold transition-colors">Subscribe to Starter</button>
            </div>

            {/* Business */}
            <div className="bg-primary/5 border border-primary rounded-3xl p-8 text-left relative transform md:-translate-y-4 shadow-[0_20px_50px_rgba(232,115,42,0.15)]">
              <div className="absolute top-0 right-8 -translate-y-1/2 bg-primary text-white text-xs font-bold px-3 py-1 rounded-full uppercase tracking-wide">Most Popular</div>
              <h3 className="text-2xl font-heading font-bold text-primary mb-2">Business</h3>
              <p className="text-neutral-400 text-sm mb-6">For growing retailers</p>
              <div className="text-4xl font-bold text-white mb-8">$79<span className="text-lg text-neutral-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Up to 5 Locations</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Advanced Inventory &amp; Expiry</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Sales Reports &amp; Analytics</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Priority Tech Support</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl bg-primary hover:bg-primary-600 text-white font-bold transition-colors shadow-[0_0_15px_rgba(232,115,42,0.3)]">Subscribe to Business</button>
            </div>

            {/* Enterprise */}
            <div className="bg-[#050505] border border-white/10 rounded-3xl p-8 text-left">
              <h3 className="text-2xl font-heading font-bold text-white mb-2">Enterprise</h3>
              <p className="text-neutral-400 text-sm mb-6">Unlimited scale &amp; branches</p>
              <div className="text-4xl font-bold text-white mb-8">$199<span className="text-lg text-neutral-500 font-normal">/mo</span></div>
              <ul className="space-y-4 mb-8">
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Unlimited Locations</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Full API &amp; ERP Access</li>
                <li className="flex items-center text-sm text-neutral-300"><CheckCircle2 className="w-4 h-4 text-primary mr-3"/>Dedicated Account Manager</li>
              </ul>
              <button className="w-full py-3.5 rounded-xl border border-white/20 hover:bg-white/10 text-white font-semibold transition-colors">Contact Sales</button>
            </div>
          </div>
        </div>
      </section>

    </div>
  );
}
