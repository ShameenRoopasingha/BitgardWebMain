import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Contact Bitgard Technologies — Sales & Technical Support",
  description:
    "Connect with Bitgard Technologies engineering and licensing specialists for Vigil Tour & Fleet OS, Bitgard POS + Inventory, Bitgard HRM, or enterprise deployments.",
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
