"use client";

import React from "react";
import Link from "next/link";
import { ArrowRight, CheckCircle2, ArrowUpRight } from "lucide-react";

export function HomepageCta() {
  return (
    <section className="py-24 md:py-32 bg-[#000000] relative overflow-hidden">
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-5xl">
        <div className="relative p-8 sm:p-14 md:p-16 rounded-3xl bg-gradient-to-b from-[#141414] to-[#080808] border border-white/10 text-center overflow-hidden shadow-[0_30px_90px_-20px_rgba(0,0,0,0.9)]">
          {/* Top orange specular hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
          />

          {/* Subtle architectural micro-grid inside CTA */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 opacity-[0.04]"
            style={{
              backgroundImage:
                "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
              backgroundSize: "48px 48px",
              maskImage:
                "radial-gradient(ellipse 70% 70% at 50% 40%, black 10%, transparent 80%)",
              WebkitMaskImage:
                "radial-gradient(ellipse 70% 70% at 50% 40%, black 10%, transparent 80%)",
            }}
          />

          {/* Ambient centered warm spotlight */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-20 left-1/2 -translate-x-1/2 w-[520px] max-w-[90vw] h-[240px] rounded-full bg-primary/[0.14] blur-[110px]"
          />

          <div className="relative z-10 flex flex-col items-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.04] border border-white/10 text-neutral-200 text-[11px] font-medium uppercase tracking-[0.14em] mb-6">
              <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_8px_rgba(232,115,42,0.9)]" />
              <span>Commercial Software Licensing</span>
            </div>

            <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent mb-5 text-balance max-w-2xl mx-auto leading-[1.12]">
              Ready to run your fleet or retail operations without limits?
            </h2>

            <p className="text-sm sm:text-base md:text-lg text-neutral-400 max-w-xl mx-auto text-pretty mb-10 leading-relaxed">
              Join growing tour operators and multi-branch retailers running on Bitgard software. Subscribe today for instant desktop installer access and license activation.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-10 w-full sm:w-auto">
              <a
                href="#products"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-primary hover:bg-[#d6641f] active:scale-[0.98] text-white font-semibold text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300 shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_32px_-4px_rgba(232,115,42,0.5)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2 focus-visible:ring-offset-black"
              >
                <span>Explore solutions &amp; subscribe</span>
                <ArrowRight className="w-4 h-4 shrink-0" />
              </a>
              <Link
                href="/contact"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 bg-white/[0.04] hover:bg-white/[0.08] active:scale-[0.98] border border-white/10 hover:border-white/20 text-neutral-200 hover:text-white font-medium text-sm sm:text-base px-6 py-3.5 rounded-xl transition-all duration-300"
              >
                <span>Speak with technical team</span>
                <ArrowUpRight className="w-4 h-4 text-neutral-400 shrink-0" />
              </Link>
            </div>

            {/* Risk Reversal Guarantee Strip */}
            <div className="flex flex-wrap items-center justify-center gap-y-2 text-xs text-neutral-400 pt-7 border-t border-white/[0.08] w-full max-w-2xl sm:divide-x sm:divide-white/10">
              <span className="inline-flex items-center gap-1.5 px-4">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Instant license key delivery</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-4">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Cancel subscription anytime</span>
              </span>
              <span className="inline-flex items-center gap-1.5 px-4">
                <CheckCircle2 className="w-3.5 h-3.5 text-primary shrink-0" />
                <span>Direct priority support</span>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
