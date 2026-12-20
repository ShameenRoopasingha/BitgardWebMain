"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  MonitorSmartphone,
  Package,
  Briefcase,
  ChevronRight,
  CheckCircle2,
  ArrowRight,
  Lock,
  Sparkles,
  Users,
  CalendarDays,
  Wallet,
} from "lucide-react";

export default function ProductsOverviewPage() {
  return (
    <div className="min-h-screen bg-[#000000] text-foreground pb-24 overflow-hidden relative font-sans">
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 sm:pt-40 lg:pt-44 border-b border-white/10 overflow-hidden">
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
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-12 left-1/2 -translate-x-1/2 w-[720px] max-w-[95vw] h-[320px] rounded-full bg-primary/[0.11] blur-[140px]"
        />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center flex flex-col items-center">
          <div className="flex items-center justify-center gap-2 text-xs text-neutral-400 mb-6">
            <Link href="/" className="hover:text-white transition-colors">
              Home
            </Link>
            <ChevronRight className="w-3.5 h-3.5 text-neutral-600" />
            <span className="text-neutral-200">Products</span>
          </div>

          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-200 text-[11px] font-medium uppercase tracking-[0.14em] mb-7">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(232,115,42,0.9)]" />
            <span>Bitgard Software Ecosystem</span>
          </div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6"
          >
            <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
              Dedicated software platforms
            </span>
            <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
              built for real-world operations
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, delay: 0.08, ease: [0.22, 1, 0.36, 1] }}
            className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed"
          >
            Three specialized, standalone suites—Vigil Fleet OS, Bitgard POS + Inventory, and Bitgard HRM—engineered for speed, offline resilience, and zero revenue leakage.
          </motion.p>
        </div>
      </section>

      {/* PRODUCT CARDS SECTION */}
      <section className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-20 lg:py-28">
        <div className="space-y-12">
          {/* CARD 1 — VIGIL */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 p-6 sm:p-10 lg:p-12 overflow-hidden transition-all duration-500 group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-semibold uppercase tracking-[0.12em] mb-5 w-fit">
                  <Sparkles className="w-3 h-3" />
                  <span>Tour &amp; Fleet Operations</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-2">
                  Vigil Fleet OS
                </h2>
                <p className="text-sm font-medium text-primary mb-5">
                  Tour Operating &bull; Precision Billing &bull; Live Telematics
                </p>
                <p className="text-sm sm:text-base text-neutral-400 mb-7 leading-relaxed">
                  Commercial fleet and tour operating software by Bitgard Technologies. Manage itineraries, live dispatch, GPS radar, driver rosters, and multi-currency invoices from one offline-first desktop platform.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Multi-Currency Quotations & Billing",
                    "Day-by-Day Tour Scheduling",
                    "Live Fleet Telematics & GPS Radar",
                    "Mobile Driver App & Receipts",
                    "Preventive Maintenance Logs",
                    "Cars, Vans & Coach Categories",
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-neutral-300">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/products/vigil"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-[#d6641f] text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_-4px_rgba(232,115,42,0.45)]"
                  >
                    <span>Explore Vigil</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/products/vigil#pricing"
                    className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium px-5 py-3 rounded-xl transition-all text-sm"
                  >
                    <span>Plans from $21/mo</span>
                  </Link>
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
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                        <Lock className="w-3 h-3 text-neutral-500" />
                        vigil.bitgard.tech
                      </span>
                      <span className="w-8" />
                    </div>
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/vigil-dashboard.png"
                        alt="Vigil Tour Management Platform"
                        className="w-full h-full object-cover object-top block group-hover:scale-[1.015] transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 2 — POS + INVENTORY */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 p-6 sm:p-10 lg:p-12 overflow-hidden transition-all duration-500 group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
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
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                        <Lock className="w-3 h-3 text-neutral-500" />
                        bitgard-pos.desktop
                      </span>
                      <span className="w-8" />
                    </div>
                    <div className="aspect-[16/10] overflow-hidden">
                      {/* eslint-disable-next-line @next/next/no-img-element */}
                      <img
                        src="/pos-dashboard.png"
                        alt="Bitgard POS and Inventory Dashboard"
                        className="w-full h-full object-cover object-top block group-hover:scale-[1.015] transition-transform duration-700"
                      />
                    </div>
                  </div>
                </div>
              </div>

              <div className="lg:col-span-5 order-1 lg:order-2 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-semibold uppercase tracking-[0.12em] mb-5 w-fit">
                  <MonitorSmartphone className="w-3 h-3" />
                  <span>Retail &amp; Hospitality</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-2">
                  Bitgard POS + Inventory
                </h2>
                <p className="text-sm font-medium text-primary mb-5">
                  Sub-Second Offline Checkout &bull; Live Stock Control
                </p>
                <p className="text-sm sm:text-base text-neutral-400 mb-7 leading-relaxed">
                  High-throughput point-of-sale powered by a local SQLite engine so registers never freeze when Wi-Fi drops, paired with real-time stock sync, batch expiry alerts, and sales analytics.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "0.4s Barcode Checkout",
                    "Local SQLite Offline Resilience",
                    "Multi-Location Stock Sync",
                    "ESC/POS Thermal Receipts",
                    "Batch & Expiry Alerts",
                    "Live Sales Analytics",
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-neutral-300">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/products/pos"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-[#d6641f] text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_-4px_rgba(232,115,42,0.45)]"
                  >
                    <span>Explore Bitgard POS</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/products/pos#pricing"
                    className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium px-5 py-3 rounded-xl transition-all text-sm"
                  >
                    <span>Plans from $29/mo</span>
                  </Link>
                </div>
              </div>
            </div>
          </motion.div>

          {/* CARD 3 — BITGARD HRM */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            className="relative rounded-3xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 p-6 sm:p-10 lg:p-12 overflow-hidden transition-all duration-500 group"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent opacity-60 group-hover:opacity-100 transition-opacity"
            />

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
              <div className="lg:col-span-5 flex flex-col justify-center">
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-[11px] font-semibold uppercase tracking-[0.12em] mb-5 w-fit">
                  <Briefcase className="w-3 h-3" />
                  <span>Workforce &amp; Payroll</span>
                </div>
                <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-2">
                  Bitgard HRM
                </h2>
                <p className="text-sm font-medium text-primary mb-5">
                  Automated Payroll &bull; Attendance &bull; Employee Lifecycle
                </p>
                <p className="text-sm sm:text-base text-neutral-400 mb-7 leading-relaxed">
                  Standalone human resource management built to eliminate manual timesheets and payroll spreadsheets—covering attendance, leave workflows, recruitment, and performance reviews.
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                  {[
                    "Automated Payroll & Taxes",
                    "Attendance & Shift Tracking",
                    "Leave Approval Workflows",
                    "Recruitment Pipelines",
                    "Performance Reviews",
                    "Employee Self-Service Portal",
                  ].map((feat) => (
                    <div key={feat} className="flex items-start gap-2">
                      <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                      <span className="text-xs sm:text-sm text-neutral-300">
                        {feat}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="flex flex-wrap items-center gap-3.5">
                  <Link
                    href="/products/hrm"
                    className="inline-flex items-center gap-2 bg-primary hover:bg-[#d6641f] text-white font-semibold px-6 py-3 rounded-xl transition-all text-sm shadow-[inset_0_1px_0_rgba(255,255,255,0.22),0_0_24px_-4px_rgba(232,115,42,0.45)]"
                  >
                    <span>Explore Bitgard HRM</span>
                    <ArrowRight className="w-4 h-4" />
                  </Link>
                  <Link
                    href="/pricing"
                    className="inline-flex items-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium px-5 py-3 rounded-xl transition-all text-sm"
                  >
                    <span>From $2 / emp / mo</span>
                  </Link>
                </div>
              </div>

              {/* Clean Architectural HRM Overview Module */}
              <div className="lg:col-span-7">
                <div className="rounded-2xl p-2 bg-white/[0.03] border border-white/10 shadow-[0_25px_70px_-20px_rgba(0,0,0,0.9)]">
                  <div className="rounded-xl bg-[#080808] border border-white/10 overflow-hidden">
                    <div className="h-9 bg-[#141414] border-b border-white/10 flex items-center justify-between px-3.5">
                      <div className="flex items-center gap-1.5">
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                        <span className="w-2.5 h-2.5 rounded-full bg-white/15" />
                      </div>
                      <span className="inline-flex items-center gap-1.5 text-[11px] font-mono text-neutral-400">
                        <Lock className="w-3 h-3 text-neutral-500" />
                        hrm.bitgard.tech/workspace
                      </span>
                      <span className="w-8" />
                    </div>
                    <div className="p-6 sm:p-8 space-y-5 bg-gradient-to-b from-[#0c0c0c] to-[#060606]">
                      <div className="grid grid-cols-3 gap-3">
                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                          <Users className="w-4 h-4 text-primary mb-2" />
                          <div className="text-[11px] text-neutral-400">Active Staff</div>
                          <div className="text-xl font-semibold text-white font-mono mt-0.5">245</div>
                        </div>
                        <div className="p-4 rounded-xl bg-primary/10 border border-primary/25">
                          <Wallet className="w-4 h-4 text-primary mb-2" />
                          <div className="text-[11px] text-neutral-300">Payroll Status</div>
                          <div className="text-sm font-semibold text-primary font-mono mt-1.5">Auto-Ready</div>
                        </div>
                        <div className="p-4 rounded-xl bg-white/[0.03] border border-white/[0.08]">
                          <CalendarDays className="w-4 h-4 text-primary mb-2" />
                          <div className="text-[11px] text-neutral-400">On Leave</div>
                          <div className="text-xl font-semibold text-white font-mono mt-0.5">12</div>
                        </div>
                      </div>

                      <div className="rounded-xl bg-white/[0.02] border border-white/[0.08] divide-y divide-white/[0.06]">
                        {[
                          { role: "Operations & Dispatch", staff: "64 members", badge: "98% attendance" },
                          { role: "Retail Store Teams", staff: "138 members", badge: "Shifts synced" },
                          { role: "Finance & Admin", staff: "43 members", badge: "Payroll verified" },
                        ].map((row) => (
                          <div key={row.role} className="flex items-center justify-between px-4 py-3 text-xs">
                            <div>
                              <div className="text-white font-medium">{row.role}</div>
                              <div className="text-neutral-500">{row.staff}</div>
                            </div>
                            <span className="px-2.5 py-1 rounded-md bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 font-mono text-[11px]">
                              {row.badge}
                            </span>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* ECOSYSTEM SECTION */}
      <section className="py-20 border-t border-white/10 relative">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl text-center">
          <div className="relative rounded-3xl bg-gradient-to-b from-[#131313] to-[#080808] border border-white/10 p-10 sm:p-14 overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
            />
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Modular Architecture</span>
            </div>
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white mb-10">
              Use one standalone suite—or connect all three
            </h2>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-6 sm:gap-12 mb-10 relative">
              <div
                aria-hidden="true"
                className="hidden sm:block absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/40 to-transparent"
              />
              {[
                { icon: MonitorSmartphone, label: "Bitgard POS", href: "/products/pos" },
                { icon: Package, label: "Vigil Fleet OS", href: "/products/vigil", featured: true },
                { icon: Briefcase, label: "Bitgard HRM", href: "/products/hrm" },
              ].map((item) => (
                <Link
                  key={item.label}
                  href={item.href}
                  className={`relative z-10 flex flex-col items-center gap-3 px-6 py-5 rounded-2xl border transition-all duration-300 hover:-translate-y-1 ${
                    item.featured
                      ? "bg-[#161210] border-primary/40 shadow-[0_12px_40px_-12px_rgba(232,115,42,0.3)]"
                      : "bg-[#0d0d0d] border-white/10 hover:border-primary/35"
                  }`}
                >
                  <item.icon className="w-8 h-8 text-primary" />
                  <span className="text-sm font-semibold text-white">{item.label}</span>
                </Link>
              ))}
            </div>

            <p className="text-sm sm:text-base text-neutral-400 max-w-2xl mx-auto leading-relaxed">
              Every Bitgard product is engineered to work completely independently with zero forced bundling—while sharing unified security, licensing, and engineering reliability across your organization.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}
