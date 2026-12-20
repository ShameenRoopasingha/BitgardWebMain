"use client";

import React from "react";
import {
  Download,
  Key,
  MonitorPlay,
  Cpu,
  CheckCircle2,
} from "lucide-react";

export function HowItWorks() {
  const steps = [
    {
      step: "01",
      icon: Key,
      title: "Select your software plan",
      desc: "Choose the exact tier matching your fleet size or checkout counter count. Straightforward monthly or annual billing with zero lock-in contracts.",
    },
    {
      step: "02",
      icon: Download,
      title: "Download & activate instantly",
      desc: "Receive your signed production desktop installer along with your cryptographic license key immediately following checkout confirmation.",
    },
    {
      step: "03",
      icon: MonitorPlay,
      title: "Connect hardware & launch",
      desc: "Open the desktop app, connect thermal receipt printers or barcode scanners, or link the companion driver APK to begin live operations.",
    },
  ];

  const specs = [
    { label: "Execution engine", value: "Tauri v2 Desktop Core" },
    { label: "Local storage", value: "Embedded SQLite Database" },
    { label: "Security & audit", value: "AES-256 Tamper-Proof Logs" },
    { label: "Provisioning", value: "Instant License Key Dispatch" },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#040404] border-b border-white/10 relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl">
        {/* HOW IT WORKS HEADER */}
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Rapid Deployment</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-4 text-balance leading-[1.12]">
            Up and running in three simple steps
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 text-pretty max-w-2xl mx-auto">
            No weeks of consulting or cumbersome local server setups. Deploy directly to your Windows workstations today.
          </p>
        </div>

        {/* 3-STEP CONNECTED GRID */}
        <div className="relative grid grid-cols-1 md:grid-cols-3 gap-6 mb-20">
          {/* Connecting hairline on desktop */}
          <div
            aria-hidden="true"
            className="hidden md:block pointer-events-none absolute top-14 inset-x-16 h-px bg-gradient-to-r from-transparent via-white/15 to-transparent"
          />

          {steps.map((s) => (
            <div
              key={s.step}
              className="relative p-7 sm:p-8 rounded-2xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 transition-all duration-300 flex flex-col justify-between group"
            >
              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 group-hover:border-primary/40 group-hover:bg-primary/10 flex items-center justify-center text-primary transition-colors">
                    <s.icon className="w-5 h-5" />
                  </div>
                  <span className="text-sm font-mono font-semibold px-2.5 py-1 rounded-lg bg-white/[0.03] border border-white/[0.08] text-neutral-400 group-hover:text-primary group-hover:border-primary/25 transition-colors">
                    {s.step}
                  </span>
                </div>
                <h3 className="text-lg font-semibold text-white mb-3 tracking-tight">
                  {s.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed">
                  {s.desc}
                </p>
              </div>
            </div>
          ))}
        </div>

        {/* PROOF & RELIABILITY SPECIFICATIONS */}
        <div className="relative p-8 sm:p-10 rounded-3xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
          />

          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-5">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-primary/10 border border-primary/25 text-primary text-xs font-medium mb-4">
                <Cpu className="w-3.5 h-3.5" />
                <span>Under the hood</span>
              </div>
              <h3 className="text-2xl sm:text-3xl font-semibold text-white mb-3 tracking-tight">
                Engineering specifications
              </h3>
              <p className="text-sm text-neutral-400 leading-relaxed text-pretty">
                We reject bloated browser apps that stall during peak hours. Our suites are compiled natively with Rust and modern TypeScript for instant local execution.
              </p>
            </div>

            <div className="md:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3.5">
              {specs.map((spec) => (
                <div
                  key={spec.label}
                  className="p-4 rounded-xl bg-[#070707] border border-white/[0.08] hover:border-white/15 transition-colors"
                >
                  <div className="text-[11px] text-neutral-500 font-medium uppercase tracking-wider mb-1.5">
                    {spec.label}
                  </div>
                  <div className="text-sm font-semibold text-white font-mono flex items-center gap-2">
                    <CheckCircle2 className="w-4 h-4 text-primary shrink-0" />
                    <span>{spec.value}</span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
