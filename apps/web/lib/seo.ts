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

const GLOBAL_TARGET_AREAS = [
  { "@type": "Country", name: "United Arab Emirates" },
  { "@type": "Country", name: "Saudi Arabia" },
  { "@type": "Country", name: "Qatar" },
  { "@type": "Country", name: "United Kingdom" },
  { "@type": "Place", name: "Europe" },
  { "@type": "Country", name: "United States" },
  { "@type": "Place", name: "Middle East" },
  { "@type": "Country", name: "Sri Lanka" },
  { "@type": "Place", name: "Worldwide" },
];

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
    email: "support@bitgard.tech",
    sameAs: ["https://vigil.bitgard.tech"],
    description:
      "Bitgard Technologies engineers offline-resilient desktop and cloud SaaS platforms for global chauffeur services, tour operators, and retail businesses across the Middle East, UK, Europe, USA, and worldwide: Vigil Tour Management & Chauffeur Fleet OS, Bitgard POS + Inventory, and Bitgard HRM.",
    areaServed: GLOBAL_TARGET_AREAS,
    knowsAbout: [
      "Chauffeur Dispatch & Executive Transfer Software (Vigil)",
      "Tour Operator Itinerary & Fleet Management Software (Vigil)",
      "Limousine & Vehicle Hire Multi-Currency Billing (Vigil)",
      "Live Fleet GPS Telematics & Driver Mobile Sync (Vigil)",
      "Offline Point of Sale & Inventory Management (Bitgard POS)",
      "Human Resource Management & Payroll (Bitgard HRM)",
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
    alternateName: [
      "Vigil",
      "Vigil Fleet OS",
      "Vigil Chauffeur & Tour Dispatch Platform",
      "Vigil Tour Management Platform",
    ],
    applicationCategory: "BusinessApplication",
    applicationSubCategory:
      "Chauffeur Dispatch, Tour Management, Vehicle Hire Billing & Fleet GPS Telematics",
    operatingSystem: "Windows 10, Windows 11, macOS, Linux, Web",
    softwareVersion: "0.1.2",
    url: `${siteUrl}/products/vigil`,
    downloadUrl:
      process.env.NEXT_PUBLIC_VIGIL_WINDOWS_EXE_URL ||
      "https://zrlsaiygvlgaizedpbdr.supabase.co/storage/v1/object/public/bitgard-releases/vigil/Vigil-Setup-v0.1.2-x64.exe",
    image: `${siteUrl}/opengraph-image`,
    screenshot: `${siteUrl}/opengraph-image`,
    description:
      "All-in-one chauffeur dispatch, tour operator management, precision multi-currency billing (USD, EUR, GBP, AED), itinerary builder, and live GPS fleet telematics software for 10 to 75+ vehicle fleets across the Middle East, UK, Europe, and USA.",
    disambiguatingDescription:
      "Vigil is exclusively a Chauffeur Dispatch, Tour Management, Vehicle Hire Billing, and Live GPS Fleet Operations platform by Bitgard. Vigil is not a Human Resource Management (HRM) or payroll system; Bitgard's separate HR product is Bitgard HRM (/products/hrm).",
    featureList: [
      "Chauffeur dispatch & executive transfer scheduling",
      "Day-by-day tour itinerary & quotation builder",
      "Live driver GPS telematics, radar & SOS alerts",
      "Vehicle utilization, preventive maintenance & swap audit logs",
      "Multi-currency precision invoicing (USD, EUR, GBP, AED, LKR)",
      "Offline-capable Windows desktop suite with real-time cloud sync",
      "Metered extra-vehicle scaling for 10, 25, and 75+ vehicle fleets",
    ],
    areaServed: GLOBAL_TARGET_AREAS,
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
    areaServed: GLOBAL_TARGET_AREAS,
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
