import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { VIGIL_FAQS } from "@/lib/faq-data";
import {
  buildPageMetadata,
  createFaqSchema,
  createVigilSoftwareSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Vigil — Chauffeur Dispatch, Tour Management & Fleet GPS Telematics OS",
  description:
    "Run your chauffeur service, executive transfer fleet, or tour agency with Vigil by Bitgard. Built for 10–75+ vehicle fleets across the Middle East (UAE/GCC), UK, Europe, and USA with live GPS radar, multi-currency billing, and driver mobile sync.",
  path: "/products/vigil",
  keywords: [
    "chauffeur dispatch software",
    "chauffeur fleet management software UAE Dubai",
    "executive transfer software UK Europe",
    "limousine dispatch and billing software USA",
    "tour operator fleet management software",
    "multi-currency vehicle hire billing",
    "live GPS driver tracking app",
    "Vigil Fleet OS",
  ],
});

export default function VigilProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Vigil Fleet & Tour OS", path: "/products/vigil" },
      ]}
      schemas={[createVigilSoftwareSchema(), createFaqSchema(VIGIL_FAQS)]}
    >
      {children}
    </RouteSchemaShell>
  );
}
