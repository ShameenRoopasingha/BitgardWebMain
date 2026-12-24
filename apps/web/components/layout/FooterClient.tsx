"use client";

import React, { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import {
  FiFacebook,
  FiTwitter,
  FiLinkedin,
  FiGithub,
  FiInstagram,
  FiMail,
  FiPhone,
  FiMapPin,
  FiArrowRight,
  FiCheck,
} from "react-icons/fi";

const PRODUCT_LINKS = [
  { label: "Vigil Tour & Fleet OS", href: "/products/vigil" },
  { label: "Bitgard POS + Inventory", href: "/products/pos" },
  { label: "Bitgard HRM", href: "/products/hrm" },
  { label: "Pricing & Plans", href: "/pricing" },
  { label: "All Products", href: "/products" },
];

const COMPANY_LINKS = [
  { label: "Industry Solutions", href: "/solutions" },
  { label: "About Bitgard", href: "/about" },
  { label: "Case Studies", href: "/case-studies" },
  { label: "Engineering Blog", href: "/blog" },
  { label: "Careers", href: "/careers" },
];

const RESOURCE_LINKS = [
  { label: "Documentation", href: "/docs" },
  { label: "Contact Sales", href: "/contact" },
  { label: "FAQ", href: "/#faq" },
  { label: "Vigil Portal", href: "https://vigil.bitgard.tech", external: true },
  { label: "Terms of Service", href: "/terms" },
  { label: "Pricing Policy", href: "/pricing-policy" },
];

export function FooterClient({ settings }: { settings: any }) {
  const currentYear = new Date().getFullYear();
  const [email, setEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const SOCIAL_LINKS = [
    ...(settings?.socialFacebook
      ? [{ icon: FiFacebook, href: settings.socialFacebook, label: "Facebook" }]
      : []),
    ...(settings?.socialTwitter
      ? [{ icon: FiTwitter, href: settings.socialTwitter, label: "Twitter" }]
      : []),
    ...(settings?.socialLinkedin
      ? [{ icon: FiLinkedin, href: settings.socialLinkedin, label: "LinkedIn" }]
      : []),
    ...(settings?.socialGithub
      ? [{ icon: FiGithub, href: settings.socialGithub, label: "GitHub" }]
      : []),
    ...(settings?.socialInstagram
      ? [{ icon: FiInstagram, href: settings.socialInstagram, label: "Instagram" }]
      : []),
  ];

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim()) return;
    setSubscribed(true);
    setEmail("");
  };

  return (
    <footer
      className="relative bg-[#050505] border-t border-white/10 overflow-hidden"
      role="contentinfo"
    >
      {/* Top specular hairline accent */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/50 to-transparent"
      />

      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-12 gap-10 lg:gap-8">
          {/* Brand & Contact Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <Link href="/" className="inline-flex items-center gap-3 group">
              <div className="relative w-8 h-12 shrink-0">
                <Image
                  src="/logo-transparent.png"
                  alt="Bitgard Logo"
                  fill
                  sizes="32px"
                  className="object-contain transition-transform duration-300 group-hover:scale-105"
                />
              </div>
              <div className="flex flex-col">
                <span className="text-xl font-semibold tracking-[0.08em] text-white uppercase leading-none">
                  Bitgard
                </span>
                <span className="text-[11px] font-medium uppercase tracking-[0.18em] text-primary mt-1">
                  Technologies
                </span>
              </div>
            </Link>

            <p className="text-sm text-neutral-400 leading-relaxed max-w-sm">
              {settings?.tagline ||
                "Offline-first commercial desktop and cloud software engineered for tour fleets, retail counters, and high-uptime operations."}
            </p>

            {/* Contact Info */}
            <ul className="space-y-2.5 text-sm">
              <li className="flex items-center gap-2.5 text-neutral-400">
                <FiMail className="w-4 h-4 text-primary shrink-0" />
                <a
                  href={`mailto:${settings?.email || "info@bitgard.tech"}`}
                  className="hover:text-white transition-colors"
                >
                  {settings?.email || "info@bitgard.tech"}
                </a>
              </li>
              {settings?.phone && (
                <li className="flex items-center gap-2.5 text-neutral-400">
                  <FiPhone className="w-4 h-4 text-primary shrink-0" />
                  <a
                    href={`tel:${settings.phone.replace(/[^\d+]/g, "")}`}
                    className="hover:text-white transition-colors"
                  >
                    {settings.phone}
                  </a>
                </li>
              )}
              <li className="flex items-start gap-2.5 text-neutral-400">
                <FiMapPin className="w-4 h-4 text-primary mt-0.5 shrink-0" />
                <span className="whitespace-pre-line">
                  {(settings?.address || "Bitgard Technologies, Sri Lanka").replace(
                    /Bitgard\s*\(?Pvt\.?\)?\s*Ltd\.?/gi,
                    "Bitgard Technologies"
                  )}
                </span>
              </li>
            </ul>

            {SOCIAL_LINKS.length > 0 && (
              <div className="flex gap-2.5 pt-1">
                {SOCIAL_LINKS.map((social) => (
                  <a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-9 h-9 rounded-xl bg-white/[0.04] border border-white/10 flex items-center justify-center text-neutral-400 hover:text-white hover:border-primary/40 hover:bg-primary/10 transition-all"
                    aria-label={social.label}
                  >
                    <social.icon className="w-4 h-4" />
                  </a>
                ))}
              </div>
            )}
          </div>

          {/* Products Column (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300 mb-5">
              Products
            </h3>
            <ul className="space-y-3 text-sm">
              {PRODUCT_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company Column (2 cols) */}
          <div className="lg:col-span-2">
            <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300 mb-5">
              Company
            </h3>
            <ul className="space-y-3 text-sm">
              {COMPANY_LINKS.map((link) => (
                <li key={link.label}>
                  <Link
                    href={link.href}
                    className="text-neutral-400 hover:text-white transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources & Newsletter Column (4 cols) */}
          <div className="lg:col-span-4 space-y-6">
            <div>
              <h3 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300 mb-5">
                Resources
              </h3>
              <ul className="grid grid-cols-2 gap-y-3 gap-x-4 text-sm">
                {RESOURCE_LINKS.map((link) => (
                  <li key={link.label}>
                    {link.external ? (
                      <a
                        href={link.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-neutral-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </a>
                    ) : (
                      <Link
                        href={link.href}
                        className="text-neutral-400 hover:text-white transition-colors"
                      >
                        {link.label}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>
            </div>

            {/* Release Updates Card */}
            <div className="p-5 rounded-2xl bg-[#0d0d0d] border border-white/10">
              <h4 className="text-sm font-semibold text-white mb-1">
                Product Release Notes
              </h4>
              <p className="text-xs text-neutral-400 mb-4">
                Get notified about Vigil desktop builds, POS updates, and new capabilities.
              </p>
              {subscribed ? (
                <div className="flex items-center gap-2 text-xs text-emerald-400 bg-emerald-500/10 border border-emerald-500/20 rounded-xl px-3.5 py-2.5">
                  <FiCheck className="w-4 h-4 shrink-0" />
                  <span>Subscribed for release updates.</span>
                </div>
              ) : (
                <form className="flex gap-2" onSubmit={handleSubscribe}>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="flex-grow min-w-0 px-3.5 py-2.5 text-xs bg-black/60 border border-white/10 rounded-xl text-white placeholder:text-neutral-500 focus:outline-none focus:border-primary/60 transition-colors"
                    aria-label="Email address for product updates"
                  />
                  <button
                    type="submit"
                    className="px-3.5 py-2.5 bg-primary hover:bg-[#d6641f] text-white rounded-xl transition-colors shrink-0 inline-flex items-center justify-center"
                    aria-label="Subscribe to release notes"
                  >
                    <FiArrowRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Legal & Status Bar */}
      <div className="border-t border-white/[0.08] bg-[#030303]">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl py-6">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-4 text-xs text-neutral-500">
            <p>&copy; {currentYear} Bitgard Technologies. All rights reserved.</p>
            <div className="flex flex-wrap items-center justify-center gap-5">
              <span className="inline-flex items-center gap-2 text-neutral-400">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-500" />
                <span>All cloud sync services operational</span>
              </span>
              <Link href="/terms" className="hover:text-neutral-200 transition-colors">
                Terms of Service
              </Link>
              <Link href="/pricing-policy" className="hover:text-neutral-200 transition-colors">
                Pricing Policy
              </Link>
              <Link href="/docs" className="hover:text-neutral-200 transition-colors">
                Docs
              </Link>
              <Link href="/contact" className="hover:text-neutral-200 transition-colors">
                Support
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default FooterClient;
