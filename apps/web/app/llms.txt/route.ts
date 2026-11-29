import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function GET() {
  const siteUrl = getSiteUrl();

  const content = `# Bitgard

> Commercial SaaS and offline-first desktop business software forged for retail, tour operations, fleet telematics, and human resources — built for Sri Lanka and global businesses.

## Core Products

- **Vigil Tour Management & Fleet OS** (${siteUrl}/products/vigil): Commercial tour operations, itinerary & quotation builder, multi-currency billing, vehicle utilization & swap audit logs, and real-time driver GPS telematics. Runs offline on Windows desktop with real-time sync to the cloud portal and driver mobile apps.
  - Starter: $21/month ($210/year) — up to 10 vehicles (+$2.10/extra vehicle/month), 1 office workstation.
  - Professional: $45/month ($450/year) — up to 25 vehicles (+$1.80/extra vehicle/month), live GPS radar, driver mobile sync.
  - Enterprise: $117/month ($1,170/year) — up to 75 vehicles (+$1.56/extra vehicle/month), up to 10 concurrent workstations, multi-currency & dedicated support.
- **Bitgard POS & Inventory Management** (${siteUrl}/products/pos): High-throughput retail and restaurant point-of-sale with local SQLite offline resilience, USB/network ESC/POS receipt printers, barcode scanning, and multi-location cloud sync. Starting at $29/month ($24/month billed annually).
- **Bitgard HRM System** (${siteUrl}/products/hrm): Attendance tracking, automated payroll processing, leave management, and recruitment pipeline. Starting at $2/employee/month.

## Key Pages

- [Homepage](${siteUrl}/)
- [Full AI Technical Reference (llms-full.txt)](${siteUrl}/llms-full.txt)
- [Products Overview](${siteUrl}/products)
- [Vigil Tour & Fleet OS](${siteUrl}/products/vigil)
- [Bitgard POS & Inventory](${siteUrl}/products/pos)
- [Bitgard HRM](${siteUrl}/products/hrm)
- [Pricing & Plans](${siteUrl}/pricing)
- [Industry Solutions](${siteUrl}/solutions)
- [Case Studies](${siteUrl}/case-studies)
- [API & Developer Docs](${siteUrl}/docs)
- [Engineering Blog](${siteUrl}/blog)
- [About Bitgard](${siteUrl}/about)
- [Contact Sales & Support](${siteUrl}/contact)

## Architecture & Geographic Availability

- Region: Headquartered for Sri Lanka travel & retail operators and available worldwide (USD billing, multi-currency invoicing).
- Licensing: Instant cryptographic license key provisioning upon checkout, zero free trial lock-in, month-to-month or annual plans with self-serve cancellation.
- Offline Guarantee: Native desktop applications store active transactional data locally via SQLite and synchronize when connectivity returns.
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
