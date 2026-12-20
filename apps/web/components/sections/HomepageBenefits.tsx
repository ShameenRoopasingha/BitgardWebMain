"use client";

import React from "react";
import { Zap, ShieldCheck, Database, RefreshCw } from "lucide-react";

export function HomepageBenefits() {
  const benefits = [
    {
      index: "01",
      icon: ShieldCheck,
      title: "Eliminate revenue leakage",
      desc: "Precision multi-currency invoicing calculates excess kilometers, waiting hours, and driver allowances automatically with zero manual rounding errors.",
      stat: "100% unbilled trip capture",
    },
    {
      index: "02",
      icon: Zap,
      title: "Accelerate cashier checkout",
      desc: "Barcode scanning, instant catalog search, and split tender payments process transactions in under a second so checkout lines never stall.",
      stat: "0.4s barcode latency",
    },
    {
      index: "03",
      icon: Database,
      title: "Total offline autonomy",
      desc: "Native desktop applications write directly to local SQLite storage. Bill customers, print receipts, and log vehicle movements without Wi-Fi.",
      stat: "Zero Wi-Fi dependency",
    },
    {
      index: "04",
      icon: RefreshCw,
      title: "Unify multi-location stock",
      desc: "Live inventory deduction updates stock balances across shops, dispatch depots, and warehouses automatically with low-stock warnings.",
      stat: "Instant cross-branch sync",
    },
  ];

  return (
    <section className="py-24 md:py-32 bg-[#000000] border-b border-white/10 relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="text-center mb-16 md:mb-20 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Measurable Business Outcomes</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-4 text-balance leading-[1.12]">
            Software built to protect profit margins
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 text-pretty max-w-2xl mx-auto">
            Every capability in our platforms is measured by tangible gains in throughput, billing accuracy, and operational uptime.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-5">
          {benefits.map((b) => (
            <div
              key={b.index}
              className="relative p-6 sm:p-7 rounded-2xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/40 hover:-translate-y-1 transition-all duration-300 flex flex-col justify-between group overflow-hidden"
            >
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 inset-x-0 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300"
              />

              <div>
                <div className="flex items-center justify-between mb-6">
                  <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center group-hover:border-primary/40 group-hover:bg-primary/10 transition-colors">
                    <b.icon className="w-5 h-5 text-primary" />
                  </div>
                  <span className="text-xs font-mono text-neutral-600 group-hover:text-neutral-400 transition-colors">
                    {b.index}
                  </span>
                </div>

                <h3 className="text-lg font-semibold text-white mb-2.5 tracking-tight">
                  {b.title}
                </h3>
                <p className="text-xs sm:text-sm text-neutral-400 leading-relaxed mb-6">
                  {b.desc}
                </p>
              </div>

              <div className="pt-4 border-t border-white/[0.06]">
                <span className="inline-flex items-center px-2.5 py-1 rounded-md bg-primary/10 border border-primary/20 text-[11px] font-mono font-medium text-primary">
                  {b.stat}
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
