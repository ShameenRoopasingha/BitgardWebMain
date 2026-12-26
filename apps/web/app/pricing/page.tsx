import React from "react";
import { getActiveProducts, parsePricingTiers } from "@/lib/db";
import { PricingClient, type PricingProductGroup } from "./PricingClient";

export const revalidate = 60;

export default async function PricingPage() {
  const dbProducts = await getActiveProducts();

  const products: PricingProductGroup[] = dbProducts
    .map((p) => ({
      id: p.id,
      slug: p.slug,
      name: p.name,
      tagline: p.tagline,
      tiers: parsePricingTiers(p.pricingTiers),
    }))
    .filter((p) => p.tiers.length > 0);

  return <PricingClient products={products} />;
}
