"use client";

import React from "react";
import { motion } from "framer-motion";
import {
  Zap,
  ShieldCheck,
  Rocket,
  Headphones,
  Globe2,
  Target,
  Users,
  ArrowRight,
} from "lucide-react";
import Link from "next/link";

export default function AboutPage() {
  const timeline = [
    {
      year: "2018",
      title: "The Foundation",
      desc: "Bitgard Technologies was founded with a mission to simplify complex business operations through offline-resilient software.",
    },
    {
      year: "2020",
      title: "Launch of POS v1",
      desc: "Bitgard POS + Inventory launched, becoming the fast, offline-capable retail and hospitality backbone for growing stores.",
    },
    {
      year: "2023",
      title: "Ecosystem Expansion",
      desc: "Introduced Vigil Tour Management & Fleet OS for travel and rental fleets alongside our standalone Bitgard HRM platform.",
    },
    {
      year: "Today",
      title: "Commercial Desktop & Cloud Suites",
      desc: "Delivering native desktop, cloud, and companion mobile software built to strict security standards for operators worldwide.",
    },
  ];

  const values = [
    {
      icon: Zap,
      title: "Speed First",
      desc: "Sub-second local execution via native desktop engines so checkout lines and dispatch desks never wait on network lag.",
    },
    {
      icon: ShieldCheck,
      title: "Security & Auditability",
      desc: "Tamper-proof logs, encrypted sync, and strict access controls protect every transaction and trip record.",
    },
    {
      icon: Rocket,
      title: "Built to Scale",
      desc: "Architectures engineered to grow cleanly from a single vehicle or store counter to multi-branch operations.",
    },
    {
      icon: Headphones,
      title: "Direct Engineering Support",
      desc: "We stand behind every release. Customers work directly with our technical team for smooth hardware and workflow rollout.",
    },
  ];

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
            <span>About Bitgard Technologies</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
            <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
              Dreams forged in code.
            </span>
            <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
              Built for real-world uptime.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            We engineer commercial desktop and cloud operating systems for modern tour fleets, retail businesses, and growing teams—designed to run reliably anywhere.
          </p>
        </div>
      </section>

      {/* MISSION & VISION */}
      <section className="py-20 lg:py-28 container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 rounded-3xl p-8 sm:p-10 transition-colors overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-white/25 to-transparent"
            />
            <div className="w-12 h-12 rounded-2xl bg-white/[0.04] border border-white/10 flex items-center justify-center mb-6">
              <Target className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight">
              Our Mission
            </h2>
            <p className="text-neutral-400 text-sm sm:text-base leading-relaxed">
              To equip operators of all sizes with native, commercial-grade software that eliminates manual logbooks, prevents billing leakage, and keeps daily operations moving even without internet access.
            </p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="relative bg-gradient-to-b from-[#1a130f] to-[#0a0a0a] border border-primary/35 rounded-3xl p-8 sm:p-10 shadow-[0_20px_60px_-25px_rgba(232,115,42,0.22)] overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/80 to-transparent"
            />
            <div className="w-12 h-12 rounded-2xl bg-primary/15 border border-primary/35 flex items-center justify-center mb-6">
              <Globe2 className="w-6 h-6 text-primary" />
            </div>
            <h2 className="text-2xl sm:text-3xl font-semibold text-white mb-4 tracking-tight">
              Our Vision
            </h2>
            <p className="text-neutral-300 text-sm sm:text-base leading-relaxed">
              To become the foundational offline-first software layer for fleet, hospitality, and retail operators worldwide—making multi-branch coordination as effortless as running a single desk.
            </p>
          </motion.div>
        </div>
      </section>

      {/* OUR JOURNEY TIMELINE */}
      <section className="py-24 bg-[#040404] border-y border-white/10 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          <div className="text-center mb-16 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Milestones</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-3">
              Our Journey
            </h2>
            <p className="text-neutral-400 text-base">
              Engineering reliable commercial platforms from Sri Lanka to the world.
            </p>
          </div>

          <div className="relative">
            <div
              aria-hidden="true"
              className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-primary/60 via-white/15 to-transparent md:-translate-x-1/2"
            />

            <div className="space-y-10">
              {timeline.map((item, i) => (
                <div
                  key={item.year}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 md:gap-12 ${
                    i % 2 === 0 ? "md:flex-row-reverse" : ""
                  }`}
                >
                  <div className="absolute left-4 md:left-1/2 w-3.5 h-3.5 rounded-full bg-primary ring-4 ring-black shadow-[0_0_14px_rgba(232,115,42,0.8)] -translate-x-1/2 mt-1.5 md:mt-0" />

                  <div className="hidden md:block w-1/2" />

                  <div
                    className={`w-full md:w-1/2 pl-12 md:pl-0 ${
                      i % 2 === 0 ? "md:pr-12 md:text-right" : "md:pl-12"
                    }`}
                  >
                    <div className="p-6 rounded-2xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10">
                      <span className="inline-block text-xs font-mono font-semibold text-primary bg-primary/10 border border-primary/25 px-2.5 py-0.5 rounded-md mb-3">
                        {item.year}
                      </span>
                      <h3 className="text-lg font-semibold text-white mb-2">
                        {item.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                        {item.desc}
                      </p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CORE VALUES */}
      <section className="py-24 relative z-10">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
          <div className="text-center mb-14 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              <span>Engineering Principles</span>
            </div>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-3">
              Core Values
            </h2>
            <p className="text-neutral-400 text-base">
              The principles behind every desktop and cloud build we ship.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {values.map((value) => (
              <div
                key={value.title}
                className="p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 transition-all duration-300 hover:-translate-y-1 flex flex-col group"
              >
                <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center mb-5 transition-colors">
                  <value.icon className="w-5 h-5 text-primary" />
                </div>
                <h3 className="text-lg font-semibold text-white mb-2.5 tracking-tight">
                  {value.title}
                </h3>
                <p className="text-neutral-400 text-xs sm:text-sm leading-relaxed">
                  {value.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAREERS & CONTACT CTA */}
      <section className="py-12 container mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl relative z-10">
        <div className="relative rounded-3xl bg-gradient-to-b from-[#141414] to-[#080808] border border-white/10 p-10 sm:p-14 text-center overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          />
          <div className="w-14 h-14 rounded-2xl bg-primary/15 border border-primary/30 mx-auto flex items-center justify-center mb-6">
            <Users className="w-7 h-7 text-primary" />
          </div>
          <h2 className="text-3xl sm:text-4xl font-semibold text-white tracking-tight mb-4">
            Build with the Bitgard engineering team
          </h2>
          <p className="text-sm sm:text-base text-neutral-400 mb-8 max-w-xl mx-auto leading-relaxed">
            Whether you&apos;re looking to deploy our platforms for your business or join our engineering team, we&apos;d love to connect.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
            <Link
              href="/careers"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] text-white font-semibold px-6 py-3.5 rounded-xl text-sm transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_24px_-4px_rgba(232,115,42,0.5)]"
            >
              <span>Explore Careers</span>
              <ArrowRight className="w-4 h-4" />
            </Link>
            <Link
              href="/contact"
              className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium px-6 py-3.5 rounded-xl text-sm transition-all"
            >
              <span>Contact Our Team</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
