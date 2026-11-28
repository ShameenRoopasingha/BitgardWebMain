import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { VIGIL_FAQS } from "@/lib/faq-data";
import {
  buildPageMetadata,
  createFaqSchema,
  createVigilSoftwareSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Vigil — Tour Management, Fleet Operations & GPS Telematics Software",
  description:
    "Run your travel agency or rental fleet with Vigil by Bitgard. Offline Windows desktop suite, tour itineraries, multi-currency billing, vehicle utilization, and live driver GPS sync.",
  path: "/products/vigil",
  keywords: [
    "Vigil tour management software",
    "fleet management software Sri Lanka",
    "tour operator billing software",
    "car rental management desktop app",
    "live GPS driver tracking",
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
