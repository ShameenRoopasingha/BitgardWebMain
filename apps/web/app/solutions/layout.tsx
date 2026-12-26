import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Solutions for Chauffeur Services, Tour Operators, Retail & Enterprise Teams",
  description:
    "Purpose-built software solutions for chauffeur fleets, tour operators, supermarkets, and growing teams across the Middle East, UK, Europe, and USA—combining live GPS telematics, offline POS, and HRM.",
  path: "/solutions",
  keywords: [
    "chauffeur service software solutions",
    "tour operator software Middle East UK Europe USA",
    "executive transfer fleet dispatch platform",
    "offline retail POS solutions",
  ],
});

export default function SolutionsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Solutions", path: "/solutions" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
