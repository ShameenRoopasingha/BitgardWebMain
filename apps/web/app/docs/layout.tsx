import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Developer Documentation, REST API & Webhooks",
  description:
    "Integrate your applications with Bitgard APIs, cryptographic webhook signatures, subscription sync, and metered fleet telemetry endpoints.",
  path: "/docs",
  keywords: ["Bitgard API docs", "Bitgard webhooks", "SaaS API documentation"],
});

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Docs", path: "/docs" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
