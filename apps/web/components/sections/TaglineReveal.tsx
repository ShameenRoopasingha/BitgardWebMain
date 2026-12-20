"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";

interface WordProps {
  children: string;
  progress: any;
  range: [number, number];
  isReducedMotion: boolean | null;
}

function Word({ children, progress, range, isReducedMotion }: WordProps) {
  const opacity = useTransform(progress, range, [0.22, 1], {
    ease: (t: number) =>
      t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2,
  });

  if (isReducedMotion) {
    return (
      <span className="text-white inline-block mr-[0.28em]">{children}</span>
    );
  }

  return (
    <span className="relative inline-block mr-[0.28em]">
      <span className="opacity-20 text-white select-none">{children}</span>
      <motion.span
        style={{ opacity }}
        className="absolute inset-0 text-white select-none"
      >
        {children}
      </motion.span>
    </span>
  );
}

export function TaglineReveal() {
  const containerRef = useRef<HTMLDivElement>(null);
  const isReducedMotion = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.85", "end 0.35"],
  });

  const quote =
    "Every transaction, fleet dispatch, and inventory movement accounted for with sub-second precision and zero internet dependency.";
  const words = quote.split(" ");

  return (
    <section
      ref={containerRef}
      className="py-28 md:py-40 bg-[#040404] border-b border-white/10 flex items-center justify-center relative overflow-hidden"
    >
      {/* Subtle radial dot texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 1px 1px, #ffffff 1px, transparent 0)",
          backgroundSize: "32px 32px",
          maskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, black 20%, transparent 75%)",
          WebkitMaskImage:
            "radial-gradient(ellipse 65% 65% at 50% 50%, black 20%, transparent 75%)",
        }}
      />

      {/* Soft centered orange ambient glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[520px] max-w-[90vw] h-[220px] rounded-full bg-primary/[0.08] blur-[110px]"
      />

      <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 text-center max-w-4xl">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-mono uppercase tracking-[0.14em] mb-8">
          <span className="w-1.5 h-1.5 rounded-full bg-primary" />
          <span>The Bitgard Standard</span>
        </div>

        <p className="text-2xl sm:text-4xl md:text-5xl font-semibold tracking-[-0.03em] leading-[1.2] text-balance">
          {words.map((word, i) => {
            const start = i / words.length;
            const end = start + 1 / words.length;
            return (
              <Word
                key={i}
                progress={scrollYProgress}
                range={[start, end]}
                isReducedMotion={isReducedMotion}
              >
                {word}
              </Word>
            );
          })}
        </p>
      </div>
    </section>
  );
}
