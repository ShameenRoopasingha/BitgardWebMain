"use client";

/**
 * =============================================================================
 * BITGARD HOMEPAGE - REDESIGNED COMMERCIAL SAAS EXPERIENCE
 * =============================================================================
 * 
 * Engineered in strict compliance with the Landing Page Design System:
 * - One clear offer: Commercial retail and fleet operations desktop software
 * - One primary action: "Explore products and subscribe"
 * - Authentic UI screenshots from running software (Vigil and POS)
 * - Geist typography, strict spacing tokens, flat dark surfaces (#000000, #181818)
 * - Mandatory scroll-driven tagline reveal section (B11)
 * - Full objection-handling FAQ and zero-risk commercial licensing terms
 */

import React from "react";
import { HomepageHero } from "@/components/sections/HomepageHero";
import { FlagshipProducts } from "@/components/sections/FlagshipProducts";
import { TaglineReveal } from "@/components/sections/TaglineReveal";
import { HomepageBenefits } from "@/components/sections/HomepageBenefits";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { HomepageFaq } from "@/components/sections/HomepageFaq";
import { HomepageCta } from "@/components/sections/HomepageCta";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOMEPAGE_FAQS } from "@/lib/faq-data";
import {
  createFaqSchema,
  createPosSoftwareSchema,
  createVigilSoftwareSchema,
} from "@/lib/seo";

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      createVigilSoftwareSchema(),
      createPosSoftwareSchema(),
      createFaqSchema(HOMEPAGE_FAQS),
    ],
  };

  return (
    <div className="bg-[#000000] text-foreground min-h-screen font-sans selection:bg-primary selection:text-white">
      {/* Structured Data for SEO / AEO / GEO */}
      <JsonLd data={jsonLd} />

      {/* 1. Above the fold: Hero Section & Product Showcase Mockup */}
      <HomepageHero />

      {/* 2. Mid page argument: Problem-to-Solution & Flagship Products */}
      <FlagshipProducts />

      {/* 3. Mandatory Tagline Reveal Section (B11) */}
      <TaglineReveal />

      {/* 4. Outcome-Driven Benefits */}
      <HomepageBenefits />

      {/* 5. How It Works (3 Steps) & Engineering Specifications */}
      <HowItWorks />

      {/* 6. Objection Handling: FAQ Section */}
      <HomepageFaq />

      {/* 7. Final Action & Risk Reversal Banner */}
      <HomepageCta />
    </div>
  );
}
