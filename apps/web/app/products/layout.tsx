import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import {
  buildPageMetadata,
  createHrmSoftwareSchema,
  createPosSoftwareSchema,
  createVigilSoftwareSchema,
} from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Commercial Business Software Products",
  description:
    "Explore Bitgard commercial desktop and cloud software suites: Vigil Tour Management & Fleet OS, Bitgard POS + Inventory, and Bitgard HRM.",
  path: "/products",
  keywords: [
    "Bitgard products",
    "Vigil fleet management",
    "Bitgard POS inventory",
    "Bitgard HRM",
    "commercial SaaS Sri Lanka",
  ],
});

export default function ProductsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
      ]}
      schemas={[
        createVigilSoftwareSchema(),
        createPosSoftwareSchema(),
        createHrmSoftwareSchema(),
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
