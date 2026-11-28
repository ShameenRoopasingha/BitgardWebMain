import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "The Bitgard Transmission — Engineering & Product Blog",
  description:
    "Engineering deep-dives on offline-first desktop POS systems, fleet GPS telematics, zero-trust SaaS security, and automated payroll.",
  path: "/blog",
});

export default function BlogLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Blog", path: "/blog" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
