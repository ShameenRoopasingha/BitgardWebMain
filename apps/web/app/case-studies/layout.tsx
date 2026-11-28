import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Customer Case Studies & Deployment Results",
  description:
    "See how retail chains, rental fleets, and enterprises achieve 99.999% uptime, higher fleet utilization, and faster payroll processing with Bitgard.",
  path: "/case-studies",
});

export default function CaseStudiesLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Case Studies", path: "/case-studies" },
      ]}
    >
      {children}
    </RouteSchemaShell>
  );
}
