import React from "react";
import { buildPageMetadata } from "@/lib/seo";

export const metadata = buildPageMetadata({
  title: "Subscribe to Vigil",
  description: "Complete your commercial Vigil subscription checkout and provision your license key.",
  path: "/checkout/vigil",
  noIndex: true,
});

export default function CheckoutVigilLayout({ children }: { children: React.ReactNode }) {
  return <>{children}</>;
}
