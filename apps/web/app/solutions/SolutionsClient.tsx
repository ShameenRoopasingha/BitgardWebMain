"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  Car,
  Briefcase,
  UserCircle,
  Activity,
  Building,
  Server,
  ArrowRight,
  CheckCircle2,
  Code2,
  MonitorSmartphone,
  Package,
} from "lucide-react";
import Link from "next/link";

export interface SolutionServiceItem {
  id: string;
  name: string;
  slug: string;
  description: string;
  features: string[];
  icon: string;
}

export interface SolutionProductItem {
  id: string;
  name: string;
  slug: string;
  tagline: string;
  description: string;
  features: string[];
}

const KNOWN_PRODUCT_ROUTES = new Set(["vigil", "pos", "hrm"]);

export function SolutionsClient({
  services,
  products,
}: {
  services: SolutionServiceItem[];
  products: SolutionProductItem[];
}) {
  const [activeRole, setActiveRole] = useState<"ceo" | "ops" | "it" | "hr">("ceo");

  const roles = {
    ceo: {
      title: "CEO & Founders",
      subtitle: "Protect profit margins with full operational visibility",
      desc: "Get a bird's-eye view of revenue, fleet utilization, and store sales across every location without waiting for end-of-month spreadsheets.",
      benefits: [
        "Unified real-time revenue & utilization dashboards",
        "Zero unbilled kilometer leakage across tour operations",
        "Automated multi-currency & branch performance reports",
        "Predictable software licensing that scales with growth",
      ],
    },
    ops: {
      title: "Operations Managers",
      subtitle: "Eliminate bottlenecks on the ground and at the counter",
      desc: "Streamline day-to-day dispatch, cashier lines, and branch transfers with offline-resilient desktop software that never stalls mid-shift.",
      benefits: [
        "Live GPS fleet radar and mobile driver dispatch",
        "Sub-second offline POS checkout without Wi-Fi freezes",
        "Real-time stock alerts and audited warehouse transfers",
        "Preventive vehicle maintenance & swap audit logs",
      ],
    },
    it: {
      title: "IT & Systems Leads",
      subtitle: "Deploy fast desktop software with zero local server headaches",
      desc: "Roll out signed Windows desktop installers backed by embedded SQLite storage and automatic encrypted cloud sync.",
      benefits: [
        "Native Tauri v2 desktop execution with local SQLite",
        "AES-256 tamper-proof audit logs & role-based access",
        "Instant cryptographic license provisioning",
        "Direct USB/network ESC/POS hardware compatibility",
      ],
    },
    hr: {
      title: "HR & People Leads",
      subtitle: "Automate attendance, leave, and payroll in one workspace",
      desc: "Run the entire employee lifecycle with Bitgard HRM—eliminating manual timesheets, spreadsheet payroll errors, and scattered leave requests.",
      benefits: [
        "Automated payroll calculations & tax deductions",
        "Shift attendance & self-service employee portal",
        "Streamlined leave approvals & onboarding workflows",
        "Structured performance review cycles",
      ],
    },
  };

  const roleTabs = [
    { id: "ceo" as const, icon: Building, label: "CEO & Founders" },
    { id: "ops" as const, icon: Activity, label: "Operations Managers" },
    { id: "it" as const, icon: Server, label: "IT & Systems Leads" },
    { id: "hr" as const, icon: UserCircle, label: "HR & People Leads" },
  ];

  const getProductIcon = (slug: string) => {
    if (slug === "vigil") return Car;
    if (slug === "pos") return MonitorSmartphone;
    if (slug === "hrm") return Briefcase;
    return Package;
  };

  return (
    <div className="min-h-screen bg-[#000000] text-foreground pb-24 overflow-hidden relative font-sans">
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-20 sm:pt-40 lg:pt-44 text-center border-b border-white/10 overflow-hidden">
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
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[740px] max-w-[95vw] h-[340px] rounded-full bg-primary/[0.11] blur-[140px]"
        />

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10 flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-200 text-[11px] font-medium uppercase tracking-[0.14em] mb-7">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(232,115,42,0.9)]" />
            <span>Products &amp; Engineering Services</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
            <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
              Purpose-built software
            </span>
            <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
              tailored for your industry
            </span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Every Bitgard platform and engineering service is built around the exact operational bottlenecks, hardware, and billing workflows of your sector.
          </p>
        </div>
      </section>

      {/* LIVE DB PRODUCTS & SERVICES GRID */}
      <section className="py-20 lg:py-28 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl space-y-16">
          {/* Active Products from DB */}
          {products.length > 0 ? (
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-8 tracking-tight">
                Industry Software Suites
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {products.map((prod, i) => {
                  const Icon = getProductIcon(prod.slug);
                  const href = KNOWN_PRODUCT_ROUTES.has(prod.slug)
                    ? `/products/${prod.slug}`
                    : "/products";
                  return (
                    <Link href={href} key={prod.id} className="group block h-full">
                      <motion.div
                        initial={{ opacity: 0, y: 18 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        transition={{ delay: i * 0.05, duration: 0.4 }}
                        className="relative bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/40 rounded-3xl p-7 sm:p-8 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                      >
                        <div className="flex items-center justify-between mb-6">
                          <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                            <Icon className="w-6 h-6 text-primary" />
                          </div>
                          <span className="text-[11px] font-mono text-neutral-400 bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-lg uppercase">
                            {prod.slug}
                          </span>
                        </div>
                        <h3 className="text-xl font-semibold text-white mb-2 tracking-tight group-hover:text-primary transition-colors">
                          {prod.name}
                        </h3>
                        <p className="text-xs font-medium text-primary mb-3">
                          {prod.tagline}
                        </p>
                        <p className="text-sm text-neutral-400 leading-relaxed mb-6 flex-1">
                          {prod.description}
                        </p>
                        <span className="text-primary font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all mt-auto">
                          <span>Explore platform</span>
                          <ArrowRight className="w-4 h-4" />
                        </span>
                      </motion.div>
                    </Link>
                  );
                })}
              </div>
            </div>
          ) : null}

          {/* Active Custom Services from DB */}
          {services.length > 0 ? (
            <div>
              <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-8 tracking-tight">
                Custom Engineering Services
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                {services.map((svc, i) => (
                  <Link href="/contact" key={svc.id} className="group block h-full">
                    <motion.div
                      initial={{ opacity: 0, y: 18 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.05, duration: 0.4 }}
                      className="relative bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/40 rounded-3xl p-7 sm:p-8 h-full flex flex-col transition-all duration-300 hover:-translate-y-1 overflow-hidden"
                    >
                      <div className="flex items-center justify-between mb-6">
                        <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center transition-colors">
                          <Code2 className="w-6 h-6 text-primary" />
                        </div>
                        <span className="text-[11px] font-mono text-neutral-400 bg-white/[0.03] border border-white/[0.08] px-2.5 py-1 rounded-lg">
                          Service
                        </span>
                      </div>

                      <h3 className="text-xl font-semibold text-white mb-3 tracking-tight group-hover:text-primary transition-colors">
                        {svc.name}
                      </h3>
                      <p className="text-sm text-neutral-400 leading-relaxed mb-6 flex-1">
                        {svc.description}
                      </p>

                      {svc.features.length > 0 ? (
                        <div className="flex flex-wrap gap-2 mb-6">
                          {svc.features.map((feat) => (
                            <span
                              key={feat}
                              className="inline-flex items-center gap-1.5 text-xs text-neutral-300 bg-white/[0.03] border border-white/10 px-2.5 py-1 rounded-lg"
                            >
                              <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                              {feat}
                            </span>
                          ))}
                        </div>
                      ) : null}

                      <span className="text-primary font-semibold text-xs sm:text-sm inline-flex items-center gap-1.5 group-hover:gap-2.5 transition-all mt-auto">
                        <span>Request consultation</span>
                        <ArrowRight className="w-4 h-4" />
                      </span>
                    </motion.div>
                  </Link>
                ))}
              </div>
            </div>
          ) : null}
        </div>
      </section>

      {/* FEATURES BY ROLE (TABS) */}
      <section className="py-24 bg-[#040404] border-t border-white/10 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Built For Every Team</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-3">
              Clear outcomes for every role
            </h2>
            <p className="text-neutral-400 text-base sm:text-lg max-w-xl">
              Different operational responsibilities, one reliable source of truth.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
            <div className="lg:col-span-4 flex flex-col gap-2">
              {roleTabs.map((tab) => {
                const isActive = activeRole === tab.id;
                return (
                  <button
                    key={tab.id}
                    type="button"
                    onClick={() => setActiveRole(tab.id)}
                    className={`flex items-center gap-3.5 p-4 rounded-2xl text-left transition-all border ${
                      isActive
                        ? "bg-gradient-to-b from-[#1a1410] to-[#110e0c] border-primary/40 shadow-[0_10px_30px_-10px_rgba(232,115,42,0.25)]"
                        : "bg-[#0b0b0b] border-white/[0.07] hover:border-white/15 text-neutral-400"
                    }`}
                  >
                    <div
                      className={`w-10 h-10 rounded-xl flex items-center justify-center border shrink-0 transition-colors ${
                        isActive
                          ? "bg-primary/15 border-primary/35 text-primary"
                          : "bg-white/[0.03] border-white/[0.08] text-neutral-500"
                      }`}
                    >
                      <tab.icon className="w-5 h-5" />
                    </div>
                    <span
                      className={`font-semibold text-sm sm:text-base ${
                        isActive ? "text-white" : "text-neutral-400"
                      }`}
                    >
                      {tab.label}
                    </span>
                  </button>
                );
              })}
            </div>

            <div className="lg:col-span-8">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeRole}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                  className="relative bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 rounded-3xl p-8 sm:p-10 h-full flex flex-col overflow-hidden"
                >
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/60 to-transparent"
                  />
                  <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-1.5 tracking-tight">
                    {roles[activeRole].title}
                  </h3>
                  <p className="text-sm font-medium text-primary mb-5">
                    {roles[activeRole].subtitle}
                  </p>
                  <p className="text-neutral-300 text-sm sm:text-base mb-8 leading-relaxed">
                    {roles[activeRole].desc}
                  </p>

                  <div className="mt-auto pt-6 border-t border-white/[0.08]">
                    <h4 className="text-[11px] font-semibold text-neutral-400 uppercase tracking-[0.14em] mb-4">
                      Delivered Capabilities
                    </h4>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
                      {roles[activeRole].benefits.map((benefit) => (
                        <div key={benefit} className="flex items-start gap-2.5">
                          <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                          <span className="text-neutral-300 text-xs sm:text-sm leading-relaxed">
                            {benefit}
                          </span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
