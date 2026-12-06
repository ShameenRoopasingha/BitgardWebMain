import type { Metadata } from "next";
import type { FaqItem } from "./faq-data";

export function getSiteUrl(): string {
  const raw = process.env.NEXT_PUBLIC_WEB_URL?.trim();
  if (!raw) {
    return "https://bitgard.tech";
  }
  const normalized = /^https?:\/\//i.test(raw) ? raw : `https://${raw}`;
  return normalized.replace(/\/+$/, "");
}

export interface PageSeoInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  noIndex?: boolean;
  type?: "website" | "article";
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  noIndex = false,
  type = "website",
}: PageSeoInput): Metadata {
  const siteUrl = getSiteUrl();
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  const canonicalUrl = `${siteUrl}${normalizedPath === "/" ? "" : normalizedPath}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: noIndex
      ? { index: false, follow: false }
      : { index: true, follow: true },
    openGraph: {
      type,
      locale: "en_US",
      url: canonicalUrl,
      siteName: "Bitgard Technologies",
      title: `${title} | Bitgard Technologies`,
      description,
      images: [
        {
          url: "/opengraph-image",
          width: 1200,
          height: 630,
          alt: `${title} — Bitgard Technologies`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: `${title} | Bitgard Technologies`,
      description,
      images: ["/twitter-image"],
    },
  };
}

export function createOrganizationSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: "Bitgard Technologies",
    legalName: "Bitgard Technologies",
    alternateName: ["Bitgard"],
    url: siteUrl,
    logo: `${siteUrl}/logo.png`,
    email: "support@bitgard.com",
    sameAs: ["https://vigil.bitgard.tech"],
    description:
      "Bitgard Technologies is a commercial software engineering company in Sri Lanka building offline-resilient desktop and cloud SaaS platforms for global businesses: Vigil Tour Management & Fleet OS (tour itineraries, vehicle hire billing, and live GPS telematics), Bitgard POS + Inventory (offline retail and restaurant POS), and Bitgard HRM (attendance and payroll).",
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Place", name: "Worldwide" },
    ],
    knowsAbout: [
      "Tour Management Software (Vigil)",
      "Fleet Management & GPS Telematics (Vigil)",
      "Point of Sale (Bitgard POS)",
      "Inventory Management Software (Bitgard POS)",
      "Human Resource Management (Bitgard HRM)",
      "Offline-First Desktop SaaS",
    ],
    owns: [
      { "@id": `${siteUrl}/products/vigil#software` },
      { "@id": `${siteUrl}/products/pos#software` },
      { "@id": `${siteUrl}/products/hrm#software` },
    ],
    contactPoint: {
      "@type": "ContactPoint",
      contactType: "customer support",
      url: `${siteUrl}/contact`,
      availableLanguage: ["English"],
    },
  };
}

export function createWebsiteSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: siteUrl,
    name: "Bitgard Technologies",
    alternateName: ["Bitgard"],
    description:
      "Bitgard Technologies — Dreams Forged in Code. Commercial SaaS & offline-first desktop suites: Vigil Tour & Fleet OS, Bitgard POS + Inventory, and Bitgard HRM.",
    publisher: { "@id": `${siteUrl}/#organization` },
  };
}

export function createBreadcrumbSchema(items: Array<{ name: string; path: string }>) {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: `${siteUrl}${item.path === "/" ? "" : item.path}`,
    })),
  };
}

export function createFaqSchema(faqs: FaqItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.q,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.a,
      },
    })),
  };
}

export function createVigilSoftwareSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/products/vigil#software`,
    name: "Vigil Tour Management & Fleet OS",
    alternateName: ["Vigil", "Vigil Fleet OS", "Vigil Tour Management Platform"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Tour Management, Vehicle Hire Billing & Fleet GPS Telematics",
    operatingSystem: "Windows 10, Windows 11, macOS, Linux, Web",
    softwareVersion: "0.1.2",
    url: `${siteUrl}/products/vigil`,
    downloadUrl:
      process.env.NEXT_PUBLIC_VIGIL_WINDOWS_EXE_URL ||
      "https://zrlsaiygvlgaizedpbdr.supabase.co/storage/v1/object/public/bitgard-releases/vigil/Vigil-Setup-v0.1.2-x64.exe",
    image: `${siteUrl}/opengraph-image`,
    screenshot: `${siteUrl}/opengraph-image`,
    description:
      "Commercial tour operations, chauffeur dispatch, precision billing, itinerary builder, and live GPS fleet telematics software for travel agencies and vehicle rental companies.",
    disambiguatingDescription:
      "Vigil is exclusively a Tour Management, Vehicle Hire Billing, and Live GPS Fleet Operations platform by Bitgard. Vigil is not a Human Resource Management (HRM) or payroll system; Bitgard's separate HR product is Bitgard HRM (/products/hrm).",
    featureList: [
      "Tour itinerary & quotation builder",
      "Live driver GPS telematics & radar",
      "Vehicle utilization, maintenance & swap logs",
      "Multi-currency precision invoicing",
      "Offline-capable Windows desktop suite with cloud sync",
      "Metered extra-vehicle scaling per tier",
    ],
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Place", name: "Worldwide" },
    ],
    publisher: { "@id": `${siteUrl}/#organization` },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "17.50",
      highPrice: "117",
      priceCurrency: "USD",
      offerCount: 3,
      offers: [
        {
          "@type": "Offer",
          name: "Vigil Starter (Up to 10 Vehicles)",
          price: "21",
          priceCurrency: "USD",
          url: `${siteUrl}/checkout/vigil?tier=starter`,
        },
        {
          "@type": "Offer",
          name: "Vigil Professional (Up to 25 Vehicles)",
          price: "45",
          priceCurrency: "USD",
          url: `${siteUrl}/checkout/vigil?tier=professional`,
        },
        {
          "@type": "Offer",
          name: "Vigil Enterprise (Up to 75 Vehicles)",
          price: "117",
          priceCurrency: "USD",
          url: `${siteUrl}/checkout/vigil?tier=enterprise`,
        },
      ],
    },
  };
}

export function createPosSoftwareSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/products/pos#software`,
    name: "Bitgard POS & Inventory Management",
    applicationCategory: "BusinessApplication",
    operatingSystem: "Windows 10, Windows 11, macOS, Linux, Web",
    url: `${siteUrl}/products/pos`,
    description:
      "High-throughput point of sale and batch inventory management platform with offline SQLite resilience, thermal ESC/POS printing, and multi-store real-time cloud sync.",
    areaServed: [
      { "@type": "Country", name: "Sri Lanka" },
      { "@type": "Place", name: "Worldwide" },
    ],
    publisher: { "@id": `${siteUrl}/#organization` },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "24",
      highPrice: "199",
      priceCurrency: "USD",
      offerCount: 3,
    },
  };
}

export function createHrmSoftwareSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "@id": `${siteUrl}/products/hrm#software`,
    name: "Bitgard HRM System",
    alternateName: ["Bitgard HRM"],
    applicationCategory: "BusinessApplication",
    applicationSubCategory: "Human Resource Management & Payroll",
    operatingSystem: "Web, Windows, macOS",
    url: `${siteUrl}/products/hrm`,
    description:
      "End-to-end human resource management platform for attendance tracking, automated payroll processing, leave management, and recruitment.",
    disambiguatingDescription:
      "Bitgard HRM is Bitgard's standalone Human Resource Management and payroll platform, completely separate from Vigil Tour Management & Fleet OS.",
    publisher: { "@id": `${siteUrl}/#organization` },
    offers: {
      "@type": "AggregateOffer",
      lowPrice: "1.60",
      highPrice: "8",
      priceCurrency: "USD",
      offerCount: 3,
    },
  };
}

export function createDocsTechArticleSchema() {
  const siteUrl = getSiteUrl();
  return {
    "@context": "https://schema.org",
    "@type": "TechArticle",
    "@id": `${siteUrl}/docs#techarticle`,
    headline: "Bitgard Developer Documentation, REST API & Webhooks",
    description:
      "Technical documentation for Bitgard REST APIs, cryptographic webhook signature verification, tenant subscription synchronization, and fleet telemetry.",
    url: `${siteUrl}/docs`,
    author: { "@id": `${siteUrl}/#organization` },
    publisher: { "@id": `${siteUrl}/#organization` },
    mainEntityOfPage: `${siteUrl}/docs`,
    proficiencyLevel: "Expert",
  };
}
