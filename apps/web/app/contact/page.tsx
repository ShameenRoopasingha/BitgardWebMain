"use client";

import React, { useState } from "react";
import { motion } from "framer-motion";
import {
  Mail,
  MapPin,
  MessageSquare,
  Send,
  HelpCircle,
  CheckCircle2,
  AlertCircle,
  Loader2,
  Clock,
  ShieldCheck,
} from "lucide-react";

const INQUIRY_LABELS: Record<string, string> = {
  vigil: "Vigil Tour & Fleet OS Inquiry",
  pos: "Bitgard POS + Inventory Inquiry",
  hrm: "Bitgard HRM Inquiry",
  custom: "Custom Software & Engineering Inquiry",
  general: "General Business Inquiry",
};

export default function ContactPage() {
  const [name, setName] = useState("");
  const [company, setCompany] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [inquiryType, setInquiryType] = useState("vigil");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<"idle" | "submitting" | "success" | "error">("idle");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("submitting");
    setErrorMsg("");

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          phone: phone.trim() || undefined,
          company: company.trim() || undefined,
          subject: INQUIRY_LABELS[inquiryType] || "Bitgard Website Inquiry",
          message: message.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok || !data.success) {
        const firstIssue = data.errors?.[0]?.message;
        throw new Error(firstIssue || data.error || "Unable to send message right now.");
      }

      setStatus("success");
      setName("");
      setCompany("");
      setEmail("");
      setPhone("");
      setMessage("");
    } catch (err) {
      setStatus("error");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong. Please try again."
      );
    }
  };

  return (
    <div className="min-h-screen bg-[#000000] text-foreground pb-24 overflow-hidden relative font-sans">
      {/* HERO SECTION */}
      <section className="relative pt-36 pb-16 sm:pt-40 lg:pt-44 text-center overflow-hidden">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-[0.045]"
          style={{
            backgroundImage:
              "linear-gradient(to right, #ffffff 1px, transparent 1px), linear-gradient(to bottom, #ffffff 1px, transparent 1px)",
            backgroundSize: "56px 56px",
            maskImage:
              "radial-gradient(ellipse 75% 55% at 50% 26%, black 15%, transparent 75%)",
            WebkitMaskImage:
              "radial-gradient(ellipse 75% 55% at 50% 26%, black 15%, transparent 75%)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-14 left-1/2 -translate-x-1/2 w-[740px] max-w-[95vw] h-[340px] rounded-full bg-primary/[0.11] blur-[140px]"
        />

        <div className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-4xl flex flex-col items-center">
          <div className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/[0.03] border border-white/10 text-neutral-200 text-[11px] font-medium uppercase tracking-[0.14em] mb-7">
            <span className="w-2 h-2 rounded-full bg-primary shadow-[0_0_10px_rgba(232,115,42,0.9)]" />
            <span>Sales &amp; Technical Support</span>
          </div>

          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-[4.25rem] font-semibold tracking-[-0.035em] leading-[1.08] mb-6">
            <span className="block bg-gradient-to-b from-white via-white to-neutral-300 bg-clip-text text-transparent">
              Talk with our team
            </span>
            <span className="block mt-1.5 bg-gradient-to-r from-white via-[#FFD9BD] to-primary bg-clip-text text-transparent">
              about your operations
            </span>
          </h1>

          <p className="text-base sm:text-lg text-neutral-400 max-w-2xl mx-auto leading-relaxed">
            Need help choosing the right Vigil tier, connecting thermal POS hardware, or scoping a custom workflow? Reach our engineering team directly.
          </p>
        </div>
      </section>

      {/* TWO-COLUMN CONTACT WORKSPACE */}
      <section className="container relative z-10 mx-auto px-4 sm:px-6 lg:px-8 max-w-6xl pt-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Contact Form (7 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4 }}
            className="lg:col-span-7 relative bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 p-7 sm:p-10 rounded-3xl overflow-hidden shadow-[0_25px_70px_-20px_rgba(0,0,0,0.85)]"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-1/2 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
            />

            <div className="flex items-center gap-3 mb-7">
              <div className="w-10 h-10 rounded-xl bg-primary/15 border border-primary/30 flex items-center justify-center shrink-0">
                <MessageSquare className="w-5 h-5 text-primary" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-white tracking-tight">
                  Send us a message
                </h2>
                <p className="text-xs text-neutral-400">
                  Direct to our sales &amp; technical onboarding engineers.
                </p>
              </div>
            </div>

            {status === "success" ? (
              <div className="rounded-2xl bg-emerald-500/10 border border-emerald-500/25 p-6 text-center space-y-3">
                <div className="w-12 h-12 rounded-full bg-emerald-500/20 border border-emerald-500/40 flex items-center justify-center mx-auto">
                  <CheckCircle2 className="w-6 h-6 text-emerald-400" />
                </div>
                <h3 className="text-lg font-semibold text-white">
                  Message received
                </h3>
                <p className="text-sm text-neutral-300 max-w-md mx-auto">
                  Thank you for reaching out. A Bitgard engineer will review your request and respond shortly.
                </p>
                <button
                  type="button"
                  onClick={() => setStatus("idle")}
                  className="mt-2 inline-flex items-center justify-center px-4 py-2 rounded-xl bg-white/[0.06] hover:bg-white/[0.1] border border-white/10 text-xs font-medium text-white transition-colors"
                >
                  Send another message
                </button>
              </div>
            ) : (
              <form className="space-y-5" onSubmit={handleSubmit}>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-name"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Full Name *
                    </label>
                    <input
                      id="contact-name"
                      type="text"
                      required
                      minLength={2}
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Perera"
                      className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-primary/70 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-company"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Company / Organization
                    </label>
                    <input
                      id="contact-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Lanka Voyages / Metro Mart"
                      className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-primary/70 transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label
                      htmlFor="contact-email"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Work Email *
                    </label>
                    <input
                      id="contact-email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@company.com"
                      className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-primary/70 transition-colors"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="contact-phone"
                      className="block text-xs font-medium text-neutral-300 mb-2"
                    >
                      Phone / WhatsApp
                    </label>
                    <input
                      id="contact-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+94 77 000 0000"
                      className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-primary/70 transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="contact-inquiry"
                    className="block text-xs font-medium text-neutral-300 mb-2"
                  >
                    Solution Area *
                  </label>
                  <select
                    id="contact-inquiry"
                    value={inquiryType}
                    onChange={(e) => setInquiryType(e.target.value)}
                    className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:outline-none focus:border-primary/70 transition-colors cursor-pointer"
                  >
                    <option value="vigil" className="bg-[#111111]">
                      Vigil — Tour &amp; Fleet Operations
                    </option>
                    <option value="pos" className="bg-[#111111]">
                      Bitgard POS + Inventory
                    </option>
                    <option value="hrm" className="bg-[#111111]">
                      Bitgard HRM
                    </option>
                    <option value="custom" className="bg-[#111111]">
                      Custom Software Engineering
                    </option>
                    <option value="general" className="bg-[#111111]">
                      General Inquiry
                    </option>
                  </select>
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="block text-xs font-medium text-neutral-300 mb-2"
                  >
                    How can we help? *
                  </label>
                  <textarea
                    id="contact-message"
                    required
                    minLength={10}
                    rows={5}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Tell us about your fleet size, retail branch count, or workflow goals..."
                    className="w-full bg-[#070707] border border-white/10 rounded-xl px-4 py-3 text-sm text-white placeholder:text-neutral-600 focus:outline-none focus:border-primary/70 transition-colors resize-none"
                  />
                </div>

                {status === "error" && (
                  <div className="flex items-center gap-2 text-xs text-red-400 bg-red-500/10 border border-red-500/25 rounded-xl px-4 py-3">
                    <AlertCircle className="w-4 h-4 shrink-0" />
                    <span>{errorMsg}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="w-full py-3.5 px-6 rounded-xl bg-primary hover:bg-[#d6641f] disabled:opacity-60 text-white font-semibold text-sm transition-all shadow-[inset_0_1px_0_rgba(255,255,255,0.25),0_0_28px_-4px_rgba(232,115,42,0.5)] inline-flex items-center justify-center gap-2"
                >
                  {status === "submitting" ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Sending message...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="w-4 h-4" />
                    </>
                  )}
                </button>
              </form>
            )}
          </motion.div>

          {/* Right Column: Contact Channels & SLA (5 cols) */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.08 }}
            className="lg:col-span-5 flex flex-col gap-5"
          >
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 gap-4">
              <div className="bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 rounded-2xl p-6 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                    <Mail className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Sales &amp; Commercial Licensing
                    </h3>
                    <a
                      href="mailto:sales@bitgard.tech"
                      className="text-xs sm:text-sm text-neutral-400 hover:text-primary transition-colors"
                    >
                      sales@bitgard.tech
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 rounded-2xl p-6 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                    <HelpCircle className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Technical Support &amp; Hardware Setup
                    </h3>
                    <a
                      href="mailto:support@bitgard.tech"
                      className="text-xs sm:text-sm text-neutral-400 hover:text-primary transition-colors"
                    >
                      support@bitgard.tech
                    </a>
                  </div>
                </div>
              </div>

              <div className="bg-gradient-to-b from-[#131313] to-[#0a0a0a] border border-white/10 hover:border-primary/35 rounded-2xl p-6 transition-colors">
                <div className="flex items-center gap-3.5">
                  <div className="w-10 h-10 rounded-xl bg-primary/10 border border-primary/25 flex items-center justify-center shrink-0">
                    <MapPin className="w-5 h-5 text-primary" />
                  </div>
                  <div>
                    <h3 className="text-sm font-semibold text-white">
                      Headquarters
                    </h3>
                    <p className="text-xs sm:text-sm text-neutral-400">
                      Bitgard Technologies &bull; Sri Lanka (Serving Worldwide)
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Operational Support Promise Card */}
            <div className="relative rounded-3xl bg-gradient-to-b from-[#161210] to-[#0a0a0a] border border-primary/30 p-7 overflow-hidden">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute top-0 left-1/2 -translate-x-1/2 w-2/3 h-px bg-gradient-to-r from-transparent via-primary/70 to-transparent"
              />
              <h3 className="text-base font-semibold text-white mb-4">
                What happens after you reach out
              </h3>
              <ul className="space-y-3.5 text-xs sm:text-sm text-neutral-300">
                <li className="flex items-start gap-2.5">
                  <Clock className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Direct response from a Bitgard engineer within one business day.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <ShieldCheck className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Guided license setup, Windows desktop deployment, and printer/APK walkthrough.</span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2 className="w-4 h-4 text-primary shrink-0 mt-0.5" />
                  <span>Transparent commercial quotes in USD or LKR with zero hidden onboarding fees.</span>
                </li>
              </ul>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
