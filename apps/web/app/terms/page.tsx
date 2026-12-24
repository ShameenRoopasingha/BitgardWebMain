import React from "react";
import Link from "next/link";
import { FileText, ShieldCheck, ArrowRight, Mail } from "lucide-react";

const LAST_UPDATED = "December 24, 2026";

const SECTIONS = [
  { id: "acceptance", title: "1. Acceptance of Terms" },
  { id: "services", title: "2. Scope of Services & Products" },
  { id: "accounts", title: "3. Account Registration & Security" },
  { id: "license", title: "4. Commercial Software License & Restrictions" },
  { id: "billing", title: "5. Subscriptions, Payments & Merchant of Record" },
  { id: "cancellation", title: "6. Cancellation, Renewals & Refunds" },
  { id: "data", title: "7. Offline Operation, Cloud Sync & Data Ownership" },
  { id: "acceptable-use", title: "8. Acceptable Use" },
  { id: "ip", title: "9. Intellectual Property" },
  { id: "availability", title: "10. Availability, Updates & Support" },
  { id: "liability", title: "11. Disclaimers & Limitation of Liability" },
  { id: "termination", title: "12. Termination" },
  { id: "governing-law", title: "13. Governing Law & Disputes" },
  { id: "contact", title: "14. Changes & Contact Information" },
];

export default function TermsOfServicePage() {
  return (
    <div className="min-h-screen bg-[#000000] text-foreground pb-24 relative font-sans">
      {/* Hero */}
      <section className="relative pt-36 pb-14 sm:pt-40 border-b border-white/10 overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-10 left-1/2 -translate-x-1/2 w-[680px] max-w-[95vw] h-[280px] rounded-full bg-primary/[0.1] blur-[140px]"
        />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl relative z-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-300 text-[11px] font-medium uppercase tracking-[0.14em] mb-6">
            <FileText className="w-3.5 h-3.5 text-primary" />
            <span>Legal Agreement</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-white mb-4">
            Terms of Service
          </h1>
          <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            These Terms of Service govern your access to and use of Bitgard Technologies&apos;
            websites, desktop software installers, mobile companion applications, cloud portals,
            APIs, and related commercial services.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
            <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
              Effective &amp; Last Updated: <strong className="text-white">{LAST_UPDATED}</strong>
            </span>
            <Link
              href="/pricing-policy"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-primary hover:bg-primary/15 transition-colors font-medium"
            >
              <span>View Pricing &amp; Refund Policy</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pt-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl">
          {/* Quick Table of Contents */}
          <nav
            aria-label="Terms of Service sections"
            className="mb-12 p-6 rounded-2xl bg-[#0a0a0a] border border-white/10"
          >
            <h2 className="text-xs font-semibold uppercase tracking-[0.14em] text-neutral-300 mb-4">
              Contents
            </h2>
            <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-sm">
              {SECTIONS.map((s) => (
                <li key={s.id}>
                  <a
                    href={`#${s.id}`}
                    className="text-neutral-400 hover:text-primary transition-colors"
                  >
                    {s.title}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Policy Body */}
          <div className="space-y-12 text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
            <article id="acceptance" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                1. Acceptance of Terms
              </h2>
              <p>
                By accessing{" "}
                <Link href="/" className="text-primary hover:underline">
                  https://bitgard.tech
                </Link>
                , creating a workspace account, purchasing a subscription, or downloading,
                installing, or using any software provided by{" "}
                <strong className="text-white">Bitgard Technologies</strong> (&ldquo;Bitgard,&rdquo;
                &ldquo;we,&rdquo; &ldquo;us,&rdquo; or &ldquo;our&rdquo;), you (&ldquo;Customer,&rdquo;
                &ldquo;you,&rdquo; or &ldquo;your&rdquo;) agree to be bound by these Terms of
                Service (&ldquo;Terms&rdquo;) and our{" "}
                <Link href="/pricing-policy" className="text-primary hover:underline">
                  Pricing Policy
                </Link>
                .
              </p>
              <p>
                If you are entering into these Terms on behalf of a company, fleet operator,
                agency, or other legal entity, you represent and warrant that you have the
                authority to bind that entity to these Terms. If you do not agree to these Terms,
                do not access or use our services.
              </p>
            </article>

            <article id="services" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                2. Scope of Services &amp; Products
              </h2>
              <p>
                Bitgard develops and licenses commercial B2B desktop and cloud software suites,
                including:
              </p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-300">
                <li>
                  <strong className="text-white">Vigil Tour Management &amp; Fleet OS</strong>{" "}
                  — tour itinerary and quotation builder, vehicle hire billing, driver mobile
                  companion sync, and live GPS fleet telematics (delivered via the Vigil web
                  portal at{" "}
                  <a
                    href="https://vigil.bitgard.tech"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-primary hover:underline"
                  >
                    vigil.bitgard.tech
                  </a>
                  , signed Windows desktop installers, and authorized mobile builds).
                </li>
                <li>
                  <strong className="text-white">Bitgard POS + Inventory</strong> — offline-first
                  point-of-sale, barcode/thermal receipt printing, batch and expiry tracking,
                  and multi-branch cloud synchronization.
                </li>
                <li>
                  <strong className="text-white">Bitgard HRM</strong> — attendance tracking,
                  shift scheduling, leave management, employee directory, and payroll workflows.
                </li>
              </ul>
              <p>
                All products are commercial software tools designed for business operations and
                are licensed on a subscription basis (or under a separate signed Enterprise
                agreement), not sold.
              </p>
            </article>

            <article id="accounts" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                3. Account Registration &amp; Security
              </h2>
              <p>
                To subscribe to and activate Bitgard software, you must provide accurate business
                information, verify your business email address (such as via one-time verification
                code during checkout), and establish secure workspace credentials.
              </p>
              <p>
                You are responsible for maintaining the confidentiality of your workspace
                passwords, cryptographic license keys, and API credentials, and for all activities
                conducted under your account. You must notify us immediately at{" "}
                <a href="mailto:support@bitgard.tech" className="text-primary hover:underline">
                  support@bitgard.tech
                </a>{" "}
                if you suspect unauthorized access or compromise of your credentials or license
                keys.
              </p>
            </article>

            <article id="license" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                4. Commercial Software License &amp; Restrictions
              </h2>
              <p>
                Subject to your timely payment of applicable subscription fees and compliance with
                these Terms, Bitgard grants you a limited, non-exclusive, non-transferable,
                non-sublicensable, revocable license during your active subscription term to
                download, install, and use the subscribed Bitgard software solely for your
                internal business operations within the tier limits (such as workstations,
                locations, vehicles, or employees) of your selected plan.
              </p>
              <p>You agree not to:</p>
              <ul className="list-disc pl-5 space-y-2 text-neutral-300">
                <li>
                  Copy, modify, translate, adapt, reverse engineer, decompile, disassemble, or
                  attempt to derive source code from any Bitgard desktop binary, mobile app, or
                  cloud service, except where expressly permitted by applicable law.
                </li>
                <li>
                  Share, resell, rent, lease, sublicense, or redistribute your license key,
                  installer access, or workspace credentials to third parties outside your
                  organization.
                </li>
                <li>
                  Circumvent, disable, or tamper with license validation, usage metering, vehicle
                  or seat counters, or security controls.
                </li>
                <li>
                  Use the software to build a competing product or service, or conduct
                  unauthorized automated scraping or load testing against Bitgard infrastructure.
                </li>
              </ul>
            </article>

            <article id="billing" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                5. Subscriptions, Payments &amp; Merchant of Record
              </h2>
              <p>
                Online subscriptions are processed through our authorized Merchant of Record,{" "}
                <strong className="text-white">Dodo Payments</strong>, which handles payment
                processing, invoicing, global payment methods (cards, Apple Pay, Google Pay), and
                applicable sales tax, VAT, or GST calculation and remittance. For Enterprise
                deployments, Bitgard may also accept direct wire transfers under a written
                invoice.
              </p>
              <p>
                Subscriptions are billed in advance on a recurring monthly or annual cycle as
                selected at checkout. For Vigil Tour &amp; Fleet OS, if your active fleet exceeds
                the number of vehicles included in your tier, additional vehicles are metered and
                billed at the per-vehicle overage rate published in our{" "}
                <Link href="/pricing-policy" className="text-primary hover:underline">
                  Pricing Policy
                </Link>
                .
              </p>
              <p>
                By starting a subscription, you authorize recurring charges to your payment
                method until you cancel. Full details on plan rates, metered usage, taxes,
                upgrades, downgrades, and refunds are set out in our{" "}
                <Link href="/pricing-policy" className="text-primary hover:underline">
                  Pricing Policy
                </Link>
                , which is incorporated by reference into these Terms.
              </p>
            </article>

            <article id="cancellation" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                6. Cancellation, Renewals &amp; Refunds
              </h2>
              <p>
                You may cancel your recurring subscription at any time from your workspace billing
                settings or by emailing{" "}
                <a href="mailto:support@bitgard.tech" className="text-primary hover:underline">
                  support@bitgard.tech
                </a>
                . Cancellation stops future automatic renewals. Refunds, plan changes, and failed
                payment handling are governed by our{" "}
                <Link href="/pricing-policy" className="text-primary hover:underline">
                  Pricing Policy
                </Link>
                .
              </p>
            </article>

            <article id="data" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                7. Offline Operation, Cloud Sync &amp; Data Ownership
              </h2>
              <p>
                <strong className="text-white">Customer Data Ownership:</strong> You retain all
                right, title, and interest in and to all operational, customer, itinerary,
                vehicle, inventory, financial, and employee records you input into Bitgard
                software (&ldquo;Customer Data&rdquo;). We do not sell Customer Data.
              </p>
              <p>
                <strong className="text-white">Offline-First Architecture:</strong> Vigil and
                Bitgard POS are designed to store active operational data locally (via SQLite) on
                your workstation so your business can operate during internet outages and sync to
                our cloud services when connectivity returns. You are responsible for maintaining
                physical security and routine backups of your local hardware.
              </p>
              <p>
                <strong className="text-white">Processing Authorization:</strong> You grant
                Bitgard a limited license to host, transmit, back up, and process Customer Data
                solely as necessary to deliver, secure, synchronize, and support the services.
              </p>
            </article>

            <article id="acceptable-use" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                8. Acceptable Use
              </h2>
              <p>
                You agree to use Bitgard services in compliance with all applicable local,
                national, and international laws and regulations, including data protection,
                employment, transportation, and tax laws relevant to your business. You must not
                use our services to store or transmit malicious code, conduct fraudulent
                transactions, infringe third-party rights, or interfere with the integrity or
                performance of our cloud infrastructure.
              </p>
            </article>

            <article id="ip" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                9. Intellectual Property
              </h2>
              <p>
                All software, source code, compiled installers, user interfaces, documentation,
                trademarks, logos, and branding associated with Bitgard Technologies, Vigil Tour
                &amp; Fleet OS, Bitgard POS, and Bitgard HRM are the exclusive property of
                Bitgard Technologies or its licensors. Nothing in these Terms transfers any
                intellectual property ownership to you.
              </p>
            </article>

            <article id="availability" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                10. Availability, Updates &amp; Support
              </h2>
              <p>
                We strive to maintain high availability for cloud synchronization, licensing, and
                web portals, and we periodically release software updates, security patches, and
                new features. Planned maintenance or upstream infrastructure outages may
                occasionally affect cloud sync; however, offline-capable desktop modules continue
                operating locally. Technical support is provided according to your subscribed
                tier (Standard, Priority, or Dedicated Support).
              </p>
            </article>

            <article id="liability" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                11. Disclaimers &amp; Limitation of Liability
              </h2>
              <p>
                Except as expressly stated in these Terms or a signed Enterprise SLA, the
                services and software are provided &ldquo;AS IS&rdquo; and &ldquo;AS
                AVAILABLE&rdquo; without warranties of any kind, whether express, implied, or
                statutory, including implied warranties of merchantability, fitness for a
                particular purpose, or non-infringement.
              </p>
              <p>
                To the maximum extent permitted by applicable law, Bitgard Technologies shall not
                be liable for any indirect, incidental, special, consequential, or punitive
                damages, or any loss of profits, revenue, data, or business goodwill arising out
                of or related to your use of the services. Our total cumulative liability for any
                claim arising under these Terms shall not exceed the total subscription fees paid
                by you to Bitgard in the twelve (12) months immediately preceding the event giving
                rise to the claim.
              </p>
            </article>

            <article id="termination" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                12. Termination
              </h2>
              <p>
                We may suspend or terminate your access to the services if you materially breach
                these Terms, fail to pay overdue subscription fees after applicable grace
                periods, or engage in abusive or unlawful activity. Upon termination or
                expiration, your license to use the software ends and cloud synchronization will
                be disabled; you may request an export of your cloud-synced Customer Data within
                thirty (30) days of termination by contacting{" "}
                <a href="mailto:support@bitgard.tech" className="text-primary hover:underline">
                  support@bitgard.tech
                </a>
                .
              </p>
            </article>

            <article id="governing-law" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                13. Governing Law &amp; Disputes
              </h2>
              <p>
                These Terms are governed by and construed in accordance with the laws of the
                Democratic Socialist Republic of Sri Lanka, without regard to conflict-of-law
                principles. Before initiating formal legal proceedings, both parties agree to
                attempt in good faith to resolve any dispute informally within thirty (30) days
                of written notice. Any unresolved dispute shall be subject to the exclusive
                jurisdiction of the competent courts of Colombo, Sri Lanka, unless mandatory
                consumer or local law requires otherwise.
              </p>
            </article>

            <article id="contact" className="scroll-mt-28 space-y-3">
              <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
                14. Changes &amp; Contact Information
              </h2>
              <p>
                We may update these Terms from time to time to reflect changes in our products,
                legal requirements, or business practices. When we make material changes, we will
                update the &ldquo;Last Updated&rdquo; date above and notify active subscribers
                via email or in-app notice. Continued use of the services after the effective
                date constitutes acceptance of the revised Terms.
              </p>

              <div className="mt-6 p-6 rounded-2xl bg-[#0d0d0d] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div>
                  <div className="flex items-center gap-2 text-white font-semibold mb-1">
                    <ShieldCheck className="w-4 h-4 text-primary" />
                    <span>Bitgard Technologies</span>
                  </div>
                  <p className="text-xs text-neutral-400">
                    Sri Lanka &bull; Commercial Software &amp; Cloud Services
                  </p>
                  <div className="mt-2 flex flex-wrap gap-4 text-xs">
                    <a
                      href="mailto:support@bitgard.tech"
                      className="inline-flex items-center gap-1.5 text-primary hover:underline"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      support@bitgard.tech
                    </a>
                    <a
                      href="mailto:info@bitgard.tech"
                      className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white"
                    >
                      <Mail className="w-3.5 h-3.5" />
                      info@bitgard.tech
                    </a>
                  </div>
                </div>
                <Link
                  href="/contact"
                  className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition-colors shrink-0"
                >
                  <span>Contact Support</span>
                  <ArrowRight className="w-3.5 h-3.5" />
                </Link>
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
}
