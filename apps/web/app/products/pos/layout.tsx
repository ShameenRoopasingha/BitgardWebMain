import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata, createPosSoftwareSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Bitgard POS + Inventory Management Software",
  description:
    "Offline-ready Point of Sale and batch inventory platform built for retail stores, restaurants, and multi-branch chains with ESC/POS thermal printing and real-time cloud sync.",
  path: "/products/pos",
  keywords: [
    "POS software Sri Lanka",
    "offline POS desktop software",
    "inventory management system",
    "multi-store retail POS",
    "Bitgard POS",
  ],
});

export default function PosProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Bitgard POS + Inventory", path: "/products/pos" },
      ]}
      schemas={[createPosSoftwareSchema()]}
    >
      {children}
    </RouteSchemaShell>
  );
}
