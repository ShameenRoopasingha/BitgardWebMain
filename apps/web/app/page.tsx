import React from "react";
import { HomepageHero } from "@/components/sections/HomepageHero";
import {
  FlagshipProducts,
  type FlagshipProductItem,
} from "@/components/sections/FlagshipProducts";
import { TaglineReveal } from "@/components/sections/TaglineReveal";
import { HomepageBenefits } from "@/components/sections/HomepageBenefits";
import { HowItWorks } from "@/components/sections/HowItWorks";
import { HomepageFaq } from "@/components/sections/HomepageFaq";
import { HomepageCta } from "@/components/sections/HomepageCta";
import { TestimonialsClient } from "@/components/sections/TestimonialsClient";
import { JsonLd } from "@/components/seo/JsonLd";
import { HOMEPAGE_FAQS } from "@/lib/faq-data";
import {
  getActiveProducts,
  getActiveTestimonials,
  parsePricingTiers,
  parseStringList,
} from "@/lib/db";
import {
  createFaqSchema,
  createPosSoftwareSchema,
  createVigilSoftwareSchema,
} from "@/lib/seo";

export const revalidate = 60;

export default async function Home() {
  const [dbProducts, dbTestimonials] = await Promise.all([
    getActiveProducts(),
    getActiveTestimonials(),
  ]);

  const products: FlagshipProductItem[] = dbProducts.map((p) => ({
    id: p.id,
    name: p.name,
    slug: p.slug,
    tagline: p.tagline,
    description: p.description,
    features: parseStringList(p.features),
    image: p.image,
    demoUrl: p.demoUrl,
    pricingTiers: parsePricingTiers(p.pricingTiers),
  }));

  const testimonials = dbTestimonials.map((t) => ({
    id: t.id,
    clientName: t.clientName,
    clientTitle: t.clientTitle,
    company: t.company,
    content: t.content,
    rating: t.rating,
  }));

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

      {/* 2. Mid page argument: Problem-to-Solution & Live DB Flagship Products */}
      <FlagshipProducts products={products} />

      {/* 3. Mandatory Tagline Reveal Section (B11) */}
      <TaglineReveal />

      {/* 4. Outcome-Driven Benefits */}
      <HomepageBenefits />

      {/* 5. How It Works (3 Steps) & Engineering Specifications */}
      <HowItWorks />

      {/* 6. Live DB Testimonials (automatically appears when added in CMS) */}
      {testimonials.length > 0 ? (
        <TestimonialsClient testimonials={testimonials} />
      ) : null}

      {/* 7. Objection Handling: FAQ Section */}
      <HomepageFaq />

      {/* 8. Final Action & Risk Reversal Banner */}
      <HomepageCta />
    </div>
  );
}
