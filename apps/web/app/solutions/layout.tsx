import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Industry Solutions for Founders, Operations, IT & HR",
  description:
    "Role-based enterprise software solutions uniting retail POS, multi-branch inventory, fleet telematics, and workforce management in one resilient platform.",
  path: "/solutions",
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
