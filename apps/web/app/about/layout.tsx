import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "About Bitgard — Our Story, Mission & Engineering Vision",
  description:
    "Learn how Bitgard builds offline-resilient, zero-trust business operating systems powering tour fleets, retail POS networks, and teams globally.",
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
