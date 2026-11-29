import React from "react";
import { RouteSchemaShell } from "@/components/seo/RouteSchemaShell";
import {
  buildPageMetadata,
  createDocsTechArticleSchema,
  createFaqSchema,
} from "@/lib/seo";

const DOCS_FAQS = [
  {
    q: "How does Bitgard authenticate webhook and subscription sync payloads?",
    a: "Bitgard signs server-to-server payloads using HMAC-SHA256 with a shared secret, timestamp tolerance windows (300 seconds), and constant-time digest verification.",
  },
  {
    q: "What APIs are available for Vigil Fleet OS and Bitgard POS?",
    a: "Bitgard provides REST and webhook endpoints for real-time license provisioning, metered vehicle seat counts, fleet telematics synchronization, and multi-location POS inventory.",
  },
];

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
      schemas={[createDocsTechArticleSchema(), createFaqSchema(DOCS_FAQS)]}
    >
      {children}
    </RouteSchemaShell>
  );
}
