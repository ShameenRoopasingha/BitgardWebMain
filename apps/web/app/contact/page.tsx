import React from "react";
import { getActiveProducts, getActiveServices, getSiteSettings } from "@/lib/db";
import {
  ContactPageClient,
  type ContactInquiryOption,
  type ContactSiteInfo,
} from "./ContactPageClient";

export const revalidate = 60;

export default async function ContactPage() {
  const [settings, products, services] = await Promise.all([
    getSiteSettings(),
    getActiveProducts(),
    getActiveServices(),
  ]);

  const siteInfo: ContactSiteInfo = {
    email: settings?.email || "info@bitgard.tech",
    phone: settings?.phone || null,
    address: settings?.address || "Bitgard Technologies • Sri Lanka (Serving Worldwide)",
  };

  const inquiryOptions: ContactInquiryOption[] = [
    ...products.map((p) => ({
      value: `product:${p.slug}`,
      label: `${p.name} Inquiry`,
    })),
    ...services.map((s) => ({
      value: `service:${s.slug}`,
      label: `${s.name} Inquiry`,
    })),
    { value: "general", label: "General Business Inquiry" },
  ];

  return (
    <ContactPageClient siteInfo={siteInfo} inquiryOptions={inquiryOptions} />
  );
}
