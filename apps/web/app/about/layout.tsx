import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Bitgard Technologies — Our Story, Mission & Vision",
  description:
    "Bitgard Technologies is a Sri Lanka-based software company building offline-resilient desktop and cloud SaaS platforms—Vigil Tour & Fleet OS, Bitgard POS + Inventory, and Bitgard HRM—for global businesses.",
  path: "/about",
});

export default function AboutLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "About", path: "/about" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
