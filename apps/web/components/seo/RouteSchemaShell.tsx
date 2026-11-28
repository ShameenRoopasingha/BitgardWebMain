import React from "react";
import { JsonLd } from "./JsonLd";
import { createBreadcrumbSchema } from "@/lib/seo";

export function RouteSchemaShell({
  children,
  breadcrumbs,
  schemas = [],
}: {
  children: React.ReactNode;
  breadcrumbs?: Array<{ name: string; path: string }>;
  schemas?: Array<Record<string, unknown>>;
}) {
  const allSchemas = [
    ...(breadcrumbs ? [createBreadcrumbSchema(breadcrumbs)] : []),
    ...schemas,
  ];

  return (
    <>
      {allSchemas.length > 0 && <JsonLd data={allSchemas} />}
      {children}
    </>
  );
}
