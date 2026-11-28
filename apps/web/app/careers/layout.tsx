import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Careers at Bitgard — Engineering, Design & Operations",
  description:
    "Join the builders behind Vigil Fleet OS and Bitgard POS. Explore open remote engineering, architecture, and product roles.",
  path: "/careers",
});

export default function CareersLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Careers", path: "/careers" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
