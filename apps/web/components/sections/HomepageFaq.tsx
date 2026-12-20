"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { HOMEPAGE_FAQS } from "@/lib/faq-data";

export function HomepageFaq() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);
  const faqs = HOMEPAGE_FAQS;

  return (
    <section
      id="faq"
      className="py-24 md:py-32 bg-[#000000] border-b border-white/10 relative overflow-hidden"
    >
      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
        <div className="text-center mb-14 flex flex-col items-center">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-5">
            <span className="w-1.5 h-1.5 rounded-full bg-primary" />
            <span>Questions &amp; Answers</span>
          </div>
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] bg-gradient-to-b from-white via-white to-neutral-400 bg-clip-text text-transparent mb-4 text-balance leading-[1.12]">
            Frequently asked questions
          </h2>
          <p className="text-base sm:text-lg text-neutral-400 text-pretty max-w-2xl">
            Everything you need to know about our commercial licensing, hardware compatibility, and offline-first architecture.
          </p>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, index) => {
            const isOpen = openIndex === index;
            return (
              <div
                key={index}
                className={`rounded-2xl bg-gradient-to-b from-[#131313] to-[#0a0a0a] border transition-colors duration-300 overflow-hidden ${
                  isOpen
                    ? "border-primary/35 shadow-[0_12px_32px_-12px_rgba(232,115,42,0.16)]"
                    : "border-white/10 hover:border-white/20"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full flex items-center justify-between p-5 sm:p-6 text-left transition-colors"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-semibold text-white pr-4">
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
      </div>
    </section>
  );
}
