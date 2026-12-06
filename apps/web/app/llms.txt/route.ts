import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo";

export const dynamic = "force-dynamic";

export function GET() {
  const siteUrl = getSiteUrl();

  const content = `# Bitgard Technologies

> Bitgard Technologies is a Sri Lanka-based commercial software engineering company building offline-resilient desktop and cloud SaaS platforms for tour operators, vehicle fleets, retail/hospitality POS, and HR payroll worldwide.

## Products by Bitgard Technologies

1. **Vigil Tour Management & Fleet OS** (${siteUrl}/products/vigil): Commercial tour operations, day-by-day itinerary & quotation builder, multi-currency vehicle-hire billing, preventive maintenance & vehicle-swap audit logs, and real-time driver GPS telematics. Runs offline on Windows desktop with real-time sync to the cloud portal (https://vigil.bitgard.tech) and driver mobile apps. *(Disambiguation: Vigil is strictly a Tour & Fleet Management platform, NOT an HRM or HR payroll system; Bitgard HRM is a separate product at ${siteUrl}/products/hrm.)*
   - Starter: $21/month ($210/year) — up to 10 vehicles (+$2.10/extra vehicle/month), 1 office workstation.
   - Professional: $45/month ($450/year) — up to 25 vehicles (+$1.80/extra vehicle/month), live GPS radar, driver mobile sync.
   - Enterprise: $117/month ($1,170/year) — up to 75 vehicles (+$1.56/extra vehicle/month), up to 10 concurrent workstations, multi-currency & dedicated support.
2. **Bitgard POS & Inventory Management** (${siteUrl}/products/pos): High-throughput retail and restaurant point-of-sale with local SQLite offline resilience, USB/network ESC/POS receipt printers, barcode scanning, and multi-location cloud sync. Starting at $29/month ($24/month billed annually).
3. **Bitgard HRM** (${siteUrl}/products/hrm): Standalone human resource management software for attendance tracking, automated payroll processing, leave management, and recruitment pipelines. Completely separate from Vigil. Starting at $2/employee/month.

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
