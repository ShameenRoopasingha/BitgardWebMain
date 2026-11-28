import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import { buildPageMetadata, createHrmSoftwareSchema } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Bitgard HRM — Attendance, Payroll & Workforce Platform",
  description:
    "Automate employee attendance, payroll calculations, leave approvals, and performance reviews with Bitgard HRM.",
  path: "/products/hrm",
  keywords: ["HRM software", "automated payroll software", "attendance tracking system", "Bitgard HRM"],
});

export default function HrmProductLayout({ children }: { children: React.ReactNode }) {
  return (
    <RouteSchemaShell
      breadcrumbs={[
        { name: "Home", path: "/" },
        { name: "Products", path: "/products" },
        { name: "Bitgard HRM", path: "/products/hrm" },
      ]}
      schemas={[createHrmSoftwareSchema()]}
    >
      {children}
    </RouteSchemaShell>
  );
}
