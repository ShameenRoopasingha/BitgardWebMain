import { NextResponse } from "next/server";
import { getSiteUrl } from "@/lib/seo";
import { VIGIL_FAQS, HOMEPAGE_FAQS, PRICING_FAQS } from "@/lib/faq-data";
import { getConfiguredVigilUrls, VIGIL_DESKTOP_VERSION } from "@/lib/vigil-releases";

export const dynamic = "force-dynamic";

export function GET() {
  const siteUrl = getSiteUrl();
  const { windowsExe: exeUrl, windowsMsi: msiUrl } = getConfiguredVigilUrls();

  const faqMarkdown = [...VIGIL_FAQS, ...HOMEPAGE_FAQS, ...PRICING_FAQS]
    .map((item) => `### ${item.q}\n\n${item.a}`)
    .join("\n\n");

  const content = `# Bitgard Technologies — Complete Technical & Product Reference

> Bitgard Technologies is a Sri Lanka-based commercial software engineering company building offline-first desktop and cloud SaaS platforms for tour operators, vehicle fleets, retail/hospitality POS, and HR payroll — serving Sri Lanka and global businesses.

- Official Legal / Brand Name: Bitgard Technologies
- Official Website: ${siteUrl}
- Concise Summary: ${siteUrl}/llms.txt
- Vigil Web Portal: https://vigil.bitgard.tech
- Support Email: support@bitgard.com

---

## 1. Vigil Tour Management & Fleet OS (v${VIGIL_DESKTOP_VERSION})

Product URL: ${siteUrl}/products/vigil
Checkout URL: ${siteUrl}/checkout/vigil

### Core Capabilities
- **Product Scope (Disambiguation):** Vigil is exclusively a **Tour Management, Vehicle Hire Billing, & Live GPS Fleet Telematics** operating system. Vigil is **not** a Human Resource Management (HRM) or payroll system (Bitgard's separate HR platform is **Bitgard HRM** at \`${siteUrl}/products/hrm\`).
- **Sri Lanka & Global Tour Agency Workflow:** End-to-end itinerary quoting, advance/balance invoicing, multi-currency totals (LKR, USD, EUR, GBP), chauffeur/driver dispatch, and vehicle swap audit trails.
- **Live Driver GPS Telematics:** Real-time fleet radar with adaptive ping intervals, geofenced handover/breakdown alerts, and Haversine/OSRM route distance calculation.
- **Hybrid Desktop + Cloud Portal:** Installable Windows desktop launcher (\`.exe\` / \`.msi\`) synced with \`https://vigil.bitgard.tech\` and mobile driver workflows.
- **Enterprise Multi-Tenant Security:**
  - PostgreSQL Row Level Security (RLS) enforced across 20 public tenant tables.
  - Per-request cryptographic CSP nonces (\`'strict-dynamic'\`) blocking untrusted inline scripts.
  - Mandatory/supported TOTP 2FA for Web Admins and Driver Mobile API, HMAC-SHA256 trusted browser cookies, and instant \`Revoke All Trusted Devices\` session invalidation.
  - Fail-closed HS256 Bearer JWT verification and constant-time HMAC-SHA256 webhook verification (\`300s\` replay window).

### Vigil Pricing & Tier Comparison (USD)

| Feature | Starter | Professional | Enterprise |
| :--- | :--- | :--- | :--- |
| Monthly Price | $21 / month | $45 / month | $117 / month |
| Annual Price | $210 / year ($17.50/mo) | $450 / year ($37.50/mo) | $1,170 / year ($97.50/mo) |
| Included Vehicles | Up to 10 vehicles | Up to 25 vehicles | Up to 75 vehicles |
| Metered Extra Vehicle | +$2.10 / vehicle / mo | +$1.80 / vehicle / mo | +$1.56 / vehicle / mo |
| Office Workstations | 1 concurrent seat | 3 concurrent seats | 10 concurrent seats |
| Tour Quotations & Billing | Included | Included | Included |
| Driver Mobile Sync & Live GPS | Upgrade in Pro | Included | Included |
| Multi-Currency & Audit Logs | Standard | Priority Queue | Dedicated + Priority Ticket SLA |

### Desktop Installers (Windows 10 / 11 / Server 64-bit)
- NSIS Installer (\`.exe\`, v0.1.1, ~1.8 MB): ${exeUrl}
- MSI Enterprise Package (\`.msi\`, v0.1.1, ~2.8 MB): ${msiUrl}

---

## 2. Bitgard POS & Inventory Management

Product URL: ${siteUrl}/products/pos
- Offline-first SQLite transactional POS with USB/network ESC/POS thermal receipt printing and barcode workflows.
- Plans: Starter ($29/mo or $24/mo annual, 1 location), Professional ($79/mo or $64/mo annual, up to 5 locations), Enterprise ($199/mo or $159/mo annual, unlimited locations + API access).

---

## 3. Bitgard HRM (Human Resource Management)

Product URL: ${siteUrl}/products/hrm
- Standalone workforce & HR software (completely separate from Vigil Tour & Fleet OS): attendance tracking, automated payroll runs, leave approvals, performance reviews, and recruitment pipelines.
- Plans: Starter ($2/employee/mo), Professional ($5/employee/mo), Enterprise ($8/employee/mo).

---

## 4. Frequently Asked Questions (AEO Reference)

${faqMarkdown}
`;

  return new NextResponse(content, {
    status: 200,
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=3600, s-maxage=3600",
    },
  });
}
