import React from "react";
import Link from "next/link";
import { CreditCard, ShieldCheck, ArrowRight, Mail, CheckCircle2 } from "lucide-react";

const LAST_UPDATED = "December 24, 2026";

export default function PricingPolicyPage() {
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
            <CreditCard className="w-3.5 h-3.5 text-primary" />
            <span>Billing &amp; Commercial Licensing</span>
          </div>

          <h1 className="text-4xl sm:text-5xl font-semibold tracking-[-0.03em] text-white mb-4">
            Pricing Policy
          </h1>
          <p className="text-neutral-400 text-base sm:text-lg leading-relaxed max-w-2xl">
            Clear, transparent terms governing subscription pricing, billing cycles, metered
            vehicle usage, taxes, plan changes, cancellations, and refunds for all Bitgard
            Technologies software products.
          </p>

          <div className="mt-6 flex flex-wrap items-center gap-4 text-xs text-neutral-400">
            <span className="px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10">
              Effective &amp; Last Updated: <strong className="text-white">{LAST_UPDATED}</strong>
            </span>
            <Link
              href="/pricing"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-primary/10 border border-primary/25 text-primary hover:bg-primary/15 transition-colors font-medium"
            >
              <span>View Interactive Plans</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
            <Link
              href="/terms"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-white/[0.04] border border-white/10 text-neutral-300 hover:text-white transition-colors font-medium"
            >
              <span>Terms of Service</span>
            </Link>
          </div>
        </div>
      </section>

      {/* Main Content */}
      <section className="pt-14">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl space-y-12 text-sm sm:text-[15px] text-neutral-300 leading-relaxed">
          {/* 1. Currency & Transparency */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              1. Currency &amp; Fee Transparency
            </h2>
            <p>
              All published subscription prices on{" "}
              <Link href="/pricing" className="text-primary hover:underline">
                bitgard.tech/pricing
              </Link>{" "}
              and checkout pages are stated in <strong className="text-white">United States Dollars (USD)</strong>.
              Starter and Professional tiers carry <strong className="text-white">zero setup or onboarding fees</strong>{" "}
              and include immediate installer download and cryptographic license activation upon
              payment confirmation.
            </p>
          </article>

          {/* 2. Published Subscription Plans */}
          <article className="space-y-6">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              2. Published Subscription Plans
            </h2>

            {/* Vigil Table */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-white">
                A. Vigil Tour Management &amp; Fleet OS
              </h3>
              <p className="text-xs sm:text-sm text-neutral-400">
                Annual plans include 2 months free (~17% savings compared to monthly billing).
              </p>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#111111] text-neutral-200">
                    <tr>
                      <th className="p-4 border-b border-white/10">Tier</th>
                      <th className="p-4 border-b border-white/10">Monthly</th>
                      <th className="p-4 border-b border-white/10">Annual (Billed Yearly)</th>
                      <th className="p-4 border-b border-white/10">Included Fleet</th>
                      <th className="p-4 border-b border-white/10">Extra Vehicle Rate</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/[0.06]">
                      <td className="p-4 font-semibold text-white">Starter</td>
                      <td className="p-4">$21 / mo</td>
                      <td className="p-4">$210 / yr ($17.50/mo)</td>
                      <td className="p-4">Up to 10 vehicles</td>
                      <td className="p-4">+$2.10 / vehicle / mo</td>
                    </tr>
                    <tr className="border-b border-white/[0.06] bg-primary/[0.03]">
                      <td className="p-4 font-semibold text-primary">Professional</td>
                      <td className="p-4">$45 / mo</td>
                      <td className="p-4">$450 / yr ($37.50/mo)</td>
                      <td className="p-4">Up to 25 vehicles</td>
                      <td className="p-4">+$1.80 / vehicle / mo</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-white">Enterprise</td>
                      <td className="p-4">$117 / mo</td>
                      <td className="p-4">$1,170 / yr ($97.50/mo)</td>
                      <td className="p-4">Up to 75 vehicles</td>
                      <td className="p-4">+$1.56 / vehicle / mo</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* POS Table */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-white">
                B. Bitgard POS + Inventory
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#111111] text-neutral-200">
                    <tr>
                      <th className="p-4 border-b border-white/10">Tier</th>
                      <th className="p-4 border-b border-white/10">Monthly</th>
                      <th className="p-4 border-b border-white/10">Annual Equivalent</th>
                      <th className="p-4 border-b border-white/10">Included Scope</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/[0.06]">
                      <td className="p-4 font-semibold text-white">Starter</td>
                      <td className="p-4">$29 / mo</td>
                      <td className="p-4">$24 / mo ($288 / yr)</td>
                      <td className="p-4">1 location &amp; offline SQLite POS</td>
                    </tr>
                    <tr className="border-b border-white/[0.06] bg-primary/[0.03]">
                      <td className="p-4 font-semibold text-primary">Professional</td>
                      <td className="p-4">$79 / mo</td>
                      <td className="p-4">$64 / mo ($768 / yr)</td>
                      <td className="p-4">Up to 5 locations &amp; cross-branch sync</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-white">Enterprise</td>
                      <td className="p-4">$199 / mo</td>
                      <td className="p-4">$159 / mo ($1,908 / yr)</td>
                      <td className="p-4">Unlimited locations, registers &amp; API access</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>

            {/* HRM Table */}
            <div className="space-y-3">
              <h3 className="text-base font-semibold text-white">
                C. Bitgard HRM
              </h3>
              <div className="overflow-x-auto rounded-2xl border border-white/10 bg-[#0a0a0a]">
                <table className="w-full text-left border-collapse text-xs sm:text-sm">
                  <thead className="bg-[#111111] text-neutral-200">
                    <tr>
                      <th className="p-4 border-b border-white/10">Tier</th>
                      <th className="p-4 border-b border-white/10">Monthly</th>
                      <th className="p-4 border-b border-white/10">Annual Equivalent</th>
                      <th className="p-4 border-b border-white/10">Core Capabilities</th>
                    </tr>
                  </thead>
                  <tbody>
                    <tr className="border-b border-white/[0.06]">
                      <td className="p-4 font-semibold text-white">Starter</td>
                      <td className="p-4">$2 / emp / mo</td>
                      <td className="p-4">$1.60 / emp / mo</td>
                      <td className="p-4">Attendance, shifts, leave &amp; directory</td>
                    </tr>
                    <tr className="border-b border-white/[0.06] bg-primary/[0.03]">
                      <td className="p-4 font-semibold text-primary">Professional</td>
                      <td className="p-4">$5 / emp / mo</td>
                      <td className="p-4">$4 / emp / mo</td>
                      <td className="p-4">Automated payroll, recruitment &amp; reviews</td>
                    </tr>
                    <tr>
                      <td className="p-4 font-semibold text-white">Enterprise</td>
                      <td className="p-4">$8 / emp / mo</td>
                      <td className="p-4">$6.40 / emp / mo</td>
                      <td className="p-4">Custom approvals, multi-entity &amp; SSO</td>
                    </tr>
                  </tbody>
                </table>
              </div>
            </div>
          </article>

          {/* 3. Metered Usage & Overages */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              3. Metered Vehicle Usage (Vigil)
            </h2>
            <p>
              Each Vigil tier includes a base vehicle allowance (10 for Starter, 25 for
              Professional, 75 for Enterprise). If your workspace registers more active vehicles
              than your tier&apos;s included allowance, Vigil automatically meters only the
              excess vehicles above the base limit at your tier&apos;s published extra-vehicle
              rate ($2.10, $1.80, or $1.56 per extra vehicle per month).
            </p>
            <p>
              You can view your active vehicle count inside Vigil at any time and upgrade tiers
              whenever a higher tier becomes more cost-effective for your fleet size.
            </p>
          </article>

          {/* 4. Billing, Auto-Renewal & Payment Methods */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              4. Billing Cycles, Auto-Renewal &amp; Payment Processing
            </h2>
            <ul className="space-y-2.5">
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Merchant of Record:</strong> Online checkouts
                  are processed by <strong className="text-white">Dodo Payments</strong>, which
                  accepts major credit and debit cards (Visa, MasterCard, American Express),
                  Apple Pay, and Google Pay.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Automatic Renewal:</strong> Subscriptions renew
                  automatically at the end of each monthly or annual billing period unless
                  cancelled before the renewal date.
                </span>
              </li>
              <li className="flex items-start gap-2.5">
                <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-1" />
                <span>
                  <strong className="text-white">Enterprise Wire Transfers:</strong> Annual
                  Enterprise deployments may be invoiced for bank wire transfer upon request via{" "}
                  <a href="mailto:sales@bitgard.tech" className="text-primary hover:underline">
                    sales@bitgard.tech
                  </a>
                  .
                </span>
              </li>
            </ul>
          </article>

          {/* 5. Taxes */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              5. Taxes, VAT &amp; GST
            </h2>
            <p>
              Published prices are exclusive of applicable sales tax, Value-Added Tax (VAT), Goods
              and Services Tax (GST), or similar regional levies unless explicitly indicated.
              Where required by law, our Merchant of Record (Dodo Payments) calculates, displays,
              collects, and remits applicable taxes based on your billing country at checkout,
              and issues a compliant tax invoice/receipt to your billing email.
            </p>
          </article>

          {/* 6. Plan Upgrades & Downgrades */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              6. Plan Upgrades &amp; Downgrades
            </h2>
            <p>
              You may upgrade or downgrade your subscription tier at any time. Upgrades take
              effect immediately with prorated billing adjustments for the remainder of the
              current cycle. Downgrades take effect at the start of the next billing cycle or
              with prorated credit where supported by the payment processor, provided your
              workspace usage fits within the target plan&apos;s limits.
            </p>
          </article>

          {/* 7. Cancellation Policy */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              7. Cancellation Policy
            </h2>
            <p>
              You may cancel your recurring subscription at any time directly from your Vigil
              workspace billing settings or by contacting{" "}
              <a href="mailto:support@bitgard.tech" className="text-primary hover:underline">
                support@bitgard.tech
              </a>{" "}
              from your registered business email.
            </p>
            <p>
              Cancelling a subscription immediately stops future recurring charges. Please note
              that cancelling does not automatically delete your local workstation data; you may
              export your records prior to the end of your subscription term.
            </p>
          </article>

          {/* 8. Refund Policy */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              8. Refund Policy
            </h2>
            <p>
              We stand behind the reliability of our software and handle refund requests fairly
              and transparently:
            </p>
            <ul className="list-disc pl-5 space-y-2 text-neutral-300">
              <li>
                <strong className="text-white">14-Day Eligibility Window (New Subscriptions):</strong>{" "}
                If you purchase a new monthly or annual subscription and experience a verified
                technical issue that prevents the software from operating as documented—and our
                support team cannot resolve it within a reasonable timeframe—you may request a
                full refund within <strong className="text-white">14 calendar days</strong> of
                your initial payment.
              </li>
              <li>
                <strong className="text-white">Duplicate or Billing Errors:</strong> Any
                duplicate charge or confirmed billing error will be refunded in full promptly
                upon verification.
              </li>
              <li>
                <strong className="text-white">Renewals &amp; Metered Overages:</strong>{" "}
                Recurring renewal charges after the initial billing period, partially used
                billing months, and already-consumed metered extra-vehicle overages are generally
                non-refundable, except where required by applicable consumer protection laws.
              </li>
              <li>
                <strong className="text-white">How to Request a Refund:</strong> Email{" "}
                <a href="mailto:support@bitgard.tech" className="text-primary hover:underline">
                  support@bitgard.tech
                </a>{" "}
                with your registered business email, invoice or order ID, and reason for the
                request. Approved refunds are issued back to the original payment method through
                Dodo Payments and typically appear within 5–10 business days depending on your
                card issuer.
              </li>
            </ul>
          </article>

          {/* 9. Failed Payments & Price Changes */}
          <article className="space-y-3">
            <h2 className="text-xl sm:text-2xl font-semibold text-white tracking-tight">
              9. Failed Payments &amp; Price Changes
            </h2>
            <p>
              <strong className="text-white">Failed Payments:</strong> If a recurring payment
              fails, our payment processor will notify you and retry collection. If payment
              remains unresolved after the grace period, cloud synchronization and license
              renewal may be temporarily paused until the balance is settled.
            </p>
            <p>
              <strong className="text-white">Price Changes:</strong> Bitgard may adjust published
              plan prices from time to time. Existing subscribers will receive at least{" "}
              <strong className="text-white">30 days&apos; advance written notice</strong> via
              email before any price increase applies to their next renewal cycle. You may cancel
              before the renewal date if you do not agree to the updated pricing.
            </p>
          </article>

          {/* Contact Box */}
          <div className="p-6 rounded-2xl bg-[#0d0d0d] border border-white/10 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <div className="flex items-center gap-2 text-white font-semibold mb-1">
                <ShieldCheck className="w-4 h-4 text-primary" />
                <span>Billing &amp; Licensing Support</span>
              </div>
              <p className="text-xs text-neutral-400">
                Questions about invoices, enterprise quotes, upgrades, or refunds?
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
                  href="mailto:sales@bitgard.tech"
                  className="inline-flex items-center gap-1.5 text-neutral-300 hover:text-white"
                >
                  <Mail className="w-3.5 h-3.5" />
                  sales@bitgard.tech
                </a>
              </div>
            </div>
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 px-4 py-2.5 rounded-xl bg-white/[0.06] hover:bg-white/[0.12] border border-white/10 text-xs font-semibold text-white transition-colors shrink-0"
            >
              <span>Contact Team</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
