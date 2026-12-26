import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { PRICING_FAQS } from "@/lib/faq-data";
import {
  buildPageMetadata,
  createFaqSchema,
  createHrmSoftwareSchema,
  createPosSoftwareSchema,
  createVigilSoftwareSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Pricing & Plans — Vigil Chauffeur & Tour Fleet OS, Bitgard POS & HRM",
  description:
    "Transparent USD monthly and annual subscription plans for 10, 25, and 75+ vehicle chauffeur & tour fleets (Vigil from $21/mo), Bitgard POS ($29/mo+), and HRM ($2/emp/mo). Instant global license delivery.",
  path: "/pricing",
  keywords: [
    "chauffeur dispatch software pricing",
    "tour fleet management SaaS pricing",
    "Vigil Fleet OS pricing",
    "limousine fleet software subscription plans",
    "Bitgard POS pricing",
  ],
});

export default function PricingLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Pricing", path: "/pricing" },
      ]}
      schemas={[
        createVigilSoftwareSchema(),
        createPosSoftwareSchema(),
        createHrmSoftwareSchema(),
        createFaqSchema(PRICING_FAQS),
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
