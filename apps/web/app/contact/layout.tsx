import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Bitgard Sales & Technical Support",
  description:
    "Connect with Bitgard engineering and licensing specialists for enterprise Vigil deployments, custom integrations, or commercial support.",
  path: "/contact",
});

export default function ContactLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Contact", path: "/contact" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
