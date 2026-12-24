import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Terms of Service — Bitgard Technologies",
  description:
    "Terms of Service governing commercial software licenses, subscriptions, desktop installers, and cloud services provided by Bitgard Technologies, including Vigil Tour & Fleet OS, Bitgard POS, and Bitgard HRM.",
  path: "/terms",
  keywords: [
    "Bitgard Terms of Service",
    "Vigil software terms",
    "Bitgard commercial license agreement",
    "SaaS terms of service",
  ],
});

export default function TermsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Terms of Service", path: "/terms" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
