"use client";

import React, { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { CheckCircle2, X, ChevronDown, ArrowRight, Sparkles } from "lucide-react";

type ProductKey = "vehicle" | "pos" | "hrm";

interface PricingTier {
  name: string;
  price: string;
  unit?: string;
  desc: string;
  popular?: boolean;
  features: string[];
  ctaLabel: string;
  ctaHref: string;
}

export default function PricingPage() {
  const [billingCycle, setBillingCycle] = useState<"monthly" | "annual">("annual");
  const [activeProduct, setActiveProduct] = useState<ProductKey>("vehicle");
  const [activeFaq, setActiveFaq] = useState<number | null>(0);

  const pricingData: Record<ProductKey, PricingTier[]> = {
    vehicle: [
      {
        name: "Starter",
        price: billingCycle === "monthly" ? "21" : "17.50",
        desc: "For small tour operators & independent fleets.",
        features: [
          "Up to 10 Vehicles (+$2.10/extra)",
          "1 Office Desktop App",
          "Precision Billing & Multi-Currency Quotes",
          "Standard Support",
        ],
        ctaLabel: "Subscribe to Starter",
        ctaHref: `/checkout/vigil?tier=starter&billing=${billingCycle}`,
      },
      {
        name: "Professional",
        price: billingCycle === "monthly" ? "45" : "37.50",
        desc: "For growing tour agencies & active rental fleets.",
        popular: true,
        features: [
          "Up to 25 Vehicles (+$1.80/extra)",
          "Day-by-Day Itinerary & Live GPS Radar",
          "Driver Mobile App Sync",
          "Priority Support",
        ],
        ctaLabel: "Subscribe to Professional",
        ctaHref: `/checkout/vigil?tier=professional&billing=${billingCycle}`,
      },
      {
        name: "Enterprise",
        price: billingCycle === "monthly" ? "117" : "97.50",
        desc: "For multi-branch fleet companies & large operators.",
        features: [
          "Up to 75 Vehicles (+$1.56/extra)",
          "10 Workstations & Multi-Currency",
          "Vehicle Swap Audit Logs",
          "Dedicated Account Manager",
        ],
        ctaLabel: "Subscribe to Enterprise",
        ctaHref: `/checkout/vigil?tier=enterprise&billing=${billingCycle}`,
      },
    ],
    pos: [
      {
        name: "Starter",
        price: billingCycle === "monthly" ? "29" : "24",
        desc: "Ideal for single retail counters & cafes.",
        features: [
          "1 Location & Offline SQLite POS",
          "Barcode & ESC/POS Thermal Printing",
          "Real-Time Cloud Backup",
          "Standard Support",
        ],
        ctaLabel: "Explore POS Starter",
        ctaHref: "/products/pos#pricing",
      },
      {
        name: "Professional",
        price: billingCycle === "monthly" ? "79" : "64",
        desc: "Built for growing multi-location retailers.",
        popular: true,
        features: [
          "Up to 5 Locations & Cross-Branch Sync",
          "Batch, Expiry & Low-Stock Alerts",
          "Advanced Sales & Margin Analytics",
          "Priority Support",
        ],
        ctaLabel: "Get POS Professional",
        ctaHref: "/products/pos#pricing",
      },
      {
        name: "Enterprise",
        price: billingCycle === "monthly" ? "199" : "159",
        desc: "Unlimited scale for supermarket chains.",
        features: [
          "Unlimited Locations & Registers",
          "API Access & Custom ERP Bridges",
          "Custom Reporting Workflows",
          "24/7 Direct Technical Support",
        ],
        ctaLabel: "Contact Sales",
        ctaHref: "/contact",
      },
    ],
    hrm: [
      {
        name: "Starter",
        price: billingCycle === "monthly" ? "2" : "1.60",
        unit: "/emp/mo",
        desc: "Core attendance & directory for growing teams.",
        features: [
          "Attendance & Shift Tracking",
          "Leave Request Management",
          "Central Employee Directory",
          "Standard Support",
        ],
        ctaLabel: "Explore HRM",
        ctaHref: "/products/hrm",
      },
      {
        name: "Professional",
        price: billingCycle === "monthly" ? "5" : "4",
        unit: "/emp/mo",
        desc: "Complete payroll & performance automation.",
        popular: true,
        features: [
          "Automated Payroll Processing",
          "Recruitment Pipeline Management",
          "Performance Review Cycles",
          "Priority Support",
        ],
        ctaLabel: "Get HRM Professional",
        ctaHref: "/contact",
      },
      {
        name: "Enterprise",
        price: billingCycle === "monthly" ? "8" : "6.40",
        unit: "/emp/mo",
        desc: "Enterprise compliance & custom HR workflows.",
        features: [
          "Custom Approval Workflows",
          "Multi-Entity Compliance",
          "API Access & SSO",
          "Dedicated Support Engineer",
        ],
        ctaLabel: "Contact Sales",
        ctaHref: "/contact",
      },
    ],
  };

  const currentTiers = pricingData[activeProduct];

  const faqs = [
    {
      q: "Can I switch plans later?",
      a: "Yes. You can upgrade or downgrade your plan at any time, and prorated adjustments apply automatically.",
    },
    {
      q: "What payment methods do you accept?",
      a: "We accept major credit and debit cards (Visa, MasterCard, Amex) via secure commercial checkout, plus wire transfers for annual Enterprise deployments.",
    },
    {
      q: "Is there a setup fee?",
      a: "No. Starter and Professional tiers have zero setup fees and include instant desktop installer access and cryptographic license activation.",
    },
    {
      q: "Does the software keep running if my internet goes down?",
      a: "Yes. Vigil and Bitgard POS store active transactional data locally via SQLite and automatically sync to the cloud portal once connectivity returns.",
    },
  ];

  return (
    <div className="min-h-screen bg-[#000000] text-foreground pb-24 overflow-hidden relative font-sans">
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-12 sm:pt-40 lg:pt-44 text-center overflow-hidden">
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
            <span>Commercial Software Licensing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
            <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
              Transparent pricing
            </span>
            <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
              built to scale with your ops
            </span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto mb-10 leading-relaxed">
            Straightforward monthly or annual commercial licensing with instant installer download and zero hidden onboarding fees.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center gap-3.5 px-4 py-2 rounded-2xl bg-[#0e0e0e] border border-white/10 mb-8">
            <span
              className={`text-xs sm:text-sm font-medium transition-colors ${
                billingCycle === "monthly" ? "text-white" : "text-neutral-500"
              }`}
            >
              Monthly
            </span>
            <button
              type="button"
              onClick={() =>
                setBillingCycle((prev) =>
                  prev === "monthly" ? "annual" : "monthly"
                )
              }
              aria-label="Toggle billing cycle"
              className="relative w-14 h-7 rounded-full bg-white/10 border border-white/15 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary"
            >
              <motion.div
                className="absolute top-0.5 bottom-0.5 w-6 rounded-full bg-primary shadow-[0_0_12px_rgba(232,115,42,0.6)]"
                animate={{
                  left: billingCycle === "monthly" ? "2px" : "calc(100% - 26px)",
                }}
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
              />
            </button>
            <div className="flex items-center gap-2">
              <span
                className={`text-xs sm:text-sm font-medium transition-colors ${
                  billingCycle === "annual" ? "text-white" : "text-neutral-500"
                }`}
              >
                Annual
              </span>
              <span className="bg-primary/15 text-primary text-[10px] font-semibold px-2 py-0.5 rounded-md uppercase tracking-wider border border-primary/30">
                Save ~17%
              </span>
            </div>
          </div>

          {/* Product Selector Tabs */}
          <div className="inline-flex flex-wrap items-center justify-center bg-[#111111] border border-white/10 rounded-2xl p-1.5 gap-1 mb-6">
            {(
              [
                { id: "vehicle", label: "Vigil Tour & Fleet OS" },
                { id: "pos", label: "Bitgard POS + Inventory" },
                { id: "hrm", label: "Bitgard HRM" },
              ] as const
            ).map((prod) => (
              <button
                key={prod.id}
                type="button"
                onClick={() => setActiveProduct(prod.id)}
                className={`relative px-5 py-2.5 rounded-xl text-xs sm:text-sm font-medium transition-colors whitespace-nowrap ${
                  activeProduct === prod.id
                    ? "text-white"
                    : "text-neutral-400 hover:text-neutral-200"
                }`}
              >
                {activeProduct === prod.id && (
                  <motion.span
                    layoutId="pricingActiveProduct"
                    className="absolute inset-0 bg-gradient-to-b from-[#262626] to-[#1a1a1a] border border-primary/35 rounded-xl shadow-[0_0_18px_rgba(232,115,42,0.18)]"
                    transition={{ type: "spring", stiffness: 380, damping: 32 }}
                  />
                )}
                <span className="relative z-10">{prod.label}</span>
              </button>
            ))}
          </div>

          {activeProduct === "vehicle" && (
            <div className="max-w-xl mx-auto px-4 py-2.5 rounded-xl bg-primary/10 border border-primary/20 text-xs text-neutral-300">
              <span className="text-primary font-semibold">Commercial license:</span>{" "}
              Signed Windows desktop installer and cryptographic license key delivered immediately upon checkout.
            </div>
          )}
        </div>
      </section>

      {/* PRICING CARDS */}
      <section className="relative z-10 pt-8 pb-24">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
            {currentTiers.map((tier, idx) => (
              <motion.div
                key={`${activeProduct}-${tier.name}`}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06, duration: 0.35 }}
                className={`relative rounded-3xl p-8 flex flex-col overflow-hidden transition-all duration-300 ${
                  tier.popular
                    ? "bg-gradient-to-b from-[#1a130f] to-[#0a0a0a] border border-primary/50 shadow-[0_24px_70px_-20px_rgba(232,115,42,0.28)]"
                    : "bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-white/20"
                }`}
              >
                <div
                  aria-hidden="true"
                  className={`pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 h-px bg-gradient-to-r from-transparent to-transparent ${
                    tier.popular ? "w-2/3 via-primary/80" : "w-1/2 via-white/20"
                  }`}
                />

                <div className="flex items-center justify-between gap-2 mb-3">
                  <h3
                    className={`text-xl font-semibold tracking-tight ${
                      tier.popular ? "text-primary" : "text-white"
                    }`}
                  >
                    {tier.name}
                  </h3>
                  {tier.popular && (
                    <span className="inline-flex items-center gap-1 bg-primary/15 border border-primary/35 text-primary text-[10px] font-semibold px-2.5 py-1 rounded-full uppercase tracking-wider">
                      <Sparkles className="w-3 h-3" />
                      Most Popular
                    </span>
                  )}
                </div>

                <p className="text-neutral-400 text-xs sm:text-sm mb-6 leading-relaxed">
                  {tier.desc}
                </p>

                <div className="flex items-baseline gap-1 mb-8 pb-6 border-b border-white/[0.08]">
                  <span className="text-4xl sm:text-5xl font-semibold tracking-tight text-white">
                    ${tier.price}
                  </span>
                  <span className="text-sm text-neutral-500 font-mono">
                    {tier.unit || "/mo"}
                  </span>
                </div>

                <ul className="space-y-3.5 mb-8 flex-1">
                  {tier.features.map((feat) => (
                    <li
                      key={feat}
                      className="flex items-start gap-2.5 text-xs sm:text-sm text-neutral-300"
                    >
                      <CheckCircle2
                        className={`w-4 h-4 shrink-0 mt-0.5 ${
                          tier.popular ? "text-primary" : "text-neutral-400"
                        }`}
                      />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href={tier.ctaHref}
                  className={`w-full py-3.5 px-5 rounded-xl font-semibold text-sm inline-flex items-center justify-center gap-2 transition-all mt-auto ${
                    tier.popular
                      ? "bg-primary hover:bg-[#d6641f] text-white shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_24px_-4px_rgba(232,115,42,0.5)]"
                      : "bg-white/[0.05] hover:bg-white/[0.1] border border-white/10 hover:border-white/20 text-white"
                  }`}
                >
                  <span>{tier.ctaLabel}</span>
                  <ArrowRight className="w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DETAILED COMPARISON TABLE */}
      <section className="py-24 border-y border-white/10 bg-[#040404]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
          <div className="text-center mb-14">
            <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-3">
              Compare capabilities
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base">
              Clear capability boundaries across every licensing tier.
            </p>
          </div>

          <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
            <table className="w-full text-left border-collapse">
              <thead className="bg-[#111111]">
                <tr>
                  <th className="p-5 border-b border-white/10 text-white font-semibold text-sm w-1/3">
                    Capability
                  </th>
                  <th className="p-5 border-b border-white/10 text-neutral-300 font-semibold text-sm text-center">
                    Starter
                  </th>
                  <th className="p-5 border-b border-primary/30 bg-primary/[0.06] text-primary font-semibold text-sm text-center">
                    Professional
                  </th>
                  <th className="p-5 border-b border-white/10 text-white font-semibold text-sm text-center">
                    Enterprise
                  </th>
                </tr>
              </thead>
              <tbody className="text-xs sm:text-sm">
                {[
                  { category: "Core Platform" },
                  { name: "Workstations / Users", s: "1", p: "Up to 10", e: "Unlimited" },
                  { name: "Locations / Depots", s: "1", p: "Up to 5", e: "Unlimited" },
                  { name: "Cloud Syncing", s: true, p: true, e: true },
                  { name: "Offline SQLite Resilience", s: true, p: true, e: true },
                  { category: "Analytics & Reporting" },
                  { name: "Operational Dashboard", s: true, p: true, e: true },
                  { name: "Advanced Margin & Fleet Reports", s: false, p: true, e: true },
                  { name: "Custom Export Templates", s: false, p: false, e: true },
                  { category: "Support & Integrations" },
                  { name: "Email Technical Support", s: true, p: true, e: true },
                  { name: "Priority Support Channel", s: false, p: true, e: true },
                  { name: "API & Webhook Access", s: false, p: false, e: true },
                  { name: "Dedicated Account Engineer", s: false, p: false, e: true },
                ].map((row, i) =>
                  "category" in row && row.category ? (
                    <tr key={`cat-${i}`}>
                      <td
                        colSpan={4}
                        className="px-5 py-3 bg-white/[0.03] font-semibold text-neutral-300 border-b border-white/[0.08] uppercase tracking-[0.12em] text-[11px]"
                      >
                        {row.category}
                      </td>
                    </tr>
                  ) : (
                    <tr
                      key={`row-${i}`}
                      className="hover:bg-white/[0.02] transition-colors"
                    >
                      <td className="px-5 py-4 border-b border-white/[0.05] text-neutral-300 font-medium">
                        {row.name}
                      </td>
                      <td className="px-5 py-4 border-b border-white/[0.05] text-center text-neutral-400">
                        {typeof row.s === "boolean" ? (
                          row.s ? (
                            <CheckCircle2 className="w-4 h-4 mx-auto text-neutral-400" />
                          ) : (
                            <X className="w-4 h-4 mx-auto text-neutral-700" />
                          )
                        ) : (
                          row.s
                        )}
                      </td>
                      <td className="px-5 py-4 border-b border-white/[0.05] text-center bg-primary/[0.03] text-white font-medium">
                        {typeof row.p === "boolean" ? (
                          row.p ? (
                            <CheckCircle2 className="w-4 h-4 mx-auto text-primary" />
                          ) : (
                            <X className="w-4 h-4 mx-auto text-neutral-700" />
                          )
                        ) : (
                          row.p
                        )}
                      </td>
                      <td className="px-5 py-4 border-b border-white/[0.05] text-center text-neutral-200">
                        {typeof row.e === "boolean" ? (
                          row.e ? (
                            <CheckCircle2 className="w-4 h-4 mx-auto text-white" />
                          ) : (
                            <X className="w-4 h-4 mx-auto text-neutral-700" />
                          )
                        ) : (
                          row.e
                        )}
                      </td>
                    </tr>
                  )
                )}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* FAQ SECTION */}
      <section className="py-24 container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-14">
          <h2 className="text-3xl sm:text-4xl font-semibold tracking-[-0.03em] text-white mb-3">
            Licensing FAQ
          </h2>
          <p className="text-neutral-400 text-sm sm:text-base">
            Common questions about billing, upgrades, and offline licensing. View our full{" "}
            <Link href="/pricing-policy" className="text-primary hover:underline">
              Pricing Policy
            </Link>{" "}
            and{" "}
            <Link href="/terms" className="text-primary hover:underline">
              Terms of Service
            </Link>
            .
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => {
            const isOpen = activeFaq === i;
            return (
              <div
                key={faq.q}
                className={`rounded-2xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border transition-colors overflow-hidden ${
                  isOpen ? "border-primary/35" : "border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setActiveFaq(isOpen ? null : i)}
                  className="w-full p-5 sm:p-6 text-left flex items-center justify-between gap-4"
                  aria-expanded={isOpen}
                >
                  <span className="font-semibold text-sm sm:text-base text-white">
                    {faq.q}
                  </span>
                  <span
                    className={`w-7 h-7 rounded-lg flex items-center justify-center shrink-0 transition-colors ${
                      isOpen
                        ? "bg-primary/15 text-primary border border-primary/30"
                        : "bg-white/[0.04] text-neutral-400 border border-white/[0.08]"
                    }`}
                  >
                    <ChevronDown
                      className={`w-4 h-4 transition-transform duration-300 ${
                        isOpen ? "rotate-180" : ""
                      }`}
                    />
                  </span>
                </button>
                <AnimatePresence initial={false}>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.25, ease: [0.22, 1, 0.36, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="px-5 pb-5 sm:px-6 sm:pb-6 pt-3 text-xs sm:text-sm text-neutral-400 leading-relaxed border-t border-white/[0.06]">
                        {faq.a}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            );
          })}
        </div>
      </section>
    </div>
  );
}
