import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Pricing Policy — Billing, Metered Usage, Cancellation & Refunds",
  description:
    "Official Pricing Policy for Bitgard Technologies covering published USD subscription plans for Vigil Tour & Fleet OS, Bitgard POS, and Bitgard HRM, metered extra-vehicle overages, taxes via Dodo Payments, cancellations, and refunds.",
  path: "/pricing-policy",
  keywords: [
    "Bitgard Pricing Policy",
    "Vigil refund policy",
    "Bitgard cancellation policy",
    "Dodo Payments billing policy",
  ],
});

export default function PricingPolicyLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Pricing", path: "/pricing" },
        { name: "Pricing Policy", path: "/pricing-policy" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
