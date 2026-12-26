/**
 * =============================================================================
 * BITGARD WEBSITE - ROOT LAYOUT
 * =============================================================================
 * 
 * The root layout component that wraps all pages. It includes:
 * - Font configuration (Outfit, Inter, Fira Code)
 * - Global providers (Redux, Lenis smooth scroll)
 * - SEO metadata
 * - Navigation and Footer components
 * 
 * @author Bitgard Development Team
 * @version 1.0.0
 */

import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import GradualBlur from "@/components/ui/GradualBlur";
import DarkVeil from "@/components/backgrounds/DarkVeil";
import { JsonLd } from "@/components/seo/JsonLd";
import { createOrganizationSchema, createWebsiteSchema, getSiteUrl } from "@/lib/seo";
import "./globals.css";

// Allow static generation & Vercel Edge CDN caching for public marketing pages.
// Dynamic routes/API handlers opt into dynamic rendering individually.

// Providers
import { ReduxProvider } from "@/lib/redux-provider";
import { LenisProvider } from "@/lib/lenis-provider";

// Layout Components
import { FloatingNavbar } from "@/components/magic/FloatingNavbar";
import { Footer } from "@/components/layout/Footer";
import { VisitorTracker } from "@/components/analytics/VisitorTracker";

// -----------------------------------------------------------------------------
// Font Configuration (Geist & Geist Mono per Landing Page Design System)
// -----------------------------------------------------------------------------

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  display: "swap",
});

const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  display: "swap",
});

// -----------------------------------------------------------------------------
// SEO Metadata Configuration
// -----------------------------------------------------------------------------

const siteUrl = getSiteUrl();

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: "Bitgard Technologies | Dreams Forged in Code",
    template: "%s | Bitgard Technologies",
  },
  description:
    "Bitgard Technologies builds offline-first desktop and cloud SaaS platforms for chauffeur services, tour operators, and retail businesses across the Middle East, UK, Europe, and USA: Vigil Chauffeur & Tour Fleet OS, Bitgard POS + Inventory, and Bitgard HRM.",
  keywords: [
    "Bitgard Technologies",
    "Vigil chauffeur dispatch software",
    "tour operator fleet management software",
    "chauffeur fleet software UAE Dubai",
    "executive transfer dispatch software UK Europe",
    "limousine fleet management and billing USA",
    "multi-currency tour billing and GPS telematics",
    "vehicle hire management desktop software",
    "offline-first desktop SaaS",
    "Bitgard POS inventory software",
    "Bitgard HRM payroll software",
  ],
  authors: [{ name: "Bitgard Technologies", url: siteUrl }],
  creator: "Bitgard Technologies",
  publisher: "Bitgard Technologies",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png", sizes: "512x512" },
      { url: "/icon-192.png", type: "image/png", sizes: "192x192" },
    ],
    shortcut: ["/favicon.ico"],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }],
  },
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Bitgard Technologies",
    title: "Bitgard Technologies | Chauffeur, Tour Fleet & Retail Operating Systems",
    description:
      "Commercial desktop and cloud SaaS for chauffeur fleets, tour operators, and retail chains across the Middle East, UK, Europe, and USA: Vigil Fleet OS, Bitgard POS, and Bitgard HRM.",
    images: [
      {
        url: "/opengraph-image",
        width: 1200,
        height: 630,
        alt: "Bitgard Technologies — Dreams Forged in Code",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Bitgard Technologies | Chauffeur, Tour Fleet & Retail Operating Systems",
    description:
      "Offline-first desktop and cloud SaaS for chauffeur services, tour operators, and retail operations worldwide: Vigil Fleet OS, Bitgard POS, and Bitgard HRM.",
    images: ["/twitter-image"],
  },
};

export const viewport: Viewport = {
  themeColor: "#E8732A",
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

// -----------------------------------------------------------------------------
// Root Layout Component
// -----------------------------------------------------------------------------

interface RootLayoutProps {
  children: React.ReactNode;
}

/**
 * RootLayout - Wraps all pages with providers and layout components
 * 
 * Structure:
 * - ReduxProvider: State management
 * - LenisProvider: Smooth scrolling
 * - Header: Navigation
 * - Main content
 * - Footer
 */
export default function RootLayout({ children }: RootLayoutProps) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable} font-sans`}
      suppressHydrationWarning
    >
      <body>
        <JsonLd data={[createOrganizationSchema(), createWebsiteSchema()]} />
        <VisitorTracker />
        <ReduxProvider>
          <LenisProvider>
            {/* Skip to main content link for accessibility */}
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 focus:z-50 focus:px-4 focus:py-2 focus:bg-primary-500 focus:text-white focus:rounded-lg"
            >
              Skip to main content
            </a>

            {/* Main Content Wrapper - Relative z-10 for interactivity */}
            <div className="relative z-10 flex flex-col min-h-screen">
              <FloatingNavbar />

              {/* Main Content */}
              <main id="main-content" className="flex-grow">{children}</main>

              {/* Footer */}
              <Footer />
            </div>

            {/* Premium Gradual Blur Effect */}
            <GradualBlur position="bottom" height="120px" blur="8px" />

            {/* React Bits - DarkVeil Background */}
            <div className="fixed inset-0 z-0 pointer-events-none">
              <DarkVeil
                scanlineFrequency={5}
                scanlineIntensity={1}
                hueShift={20}
              />
            </div>
          </LenisProvider>
        </ReduxProvider>
      </body>
    </html>
  );
}
