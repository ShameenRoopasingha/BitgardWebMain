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
  title: "Pricing & Plans — Vigil Fleet OS, Bitgard POS & HRM",
  description:
    "Transparent monthly and annual subscription pricing for Vigil Tour Management & Fleet OS ($21/mo+), Bitgard POS ($29/mo+), and HRM ($2/emp/mo). Instant cryptographic license delivery.",
  path: "/pricing",
  keywords: [
    "Vigil software pricing",
    "Bitgard POS pricing",
    "tour management SaaS pricing",
    "fleet software subscription plans",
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
