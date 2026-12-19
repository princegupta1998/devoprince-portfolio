"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { submitLead, waLink, leadToText, mailtoLink, type Lead } from "@/lib/lead";
import { WhatsAppIcon } from "./Icon";
import { RevealText, FadeUp } from "./Reveal";

/** Lead magnet: free speed & SEO audit — URL + email. */
export default function AuditForm() {
  const [website, setWebsite] = useState("");
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "fallback" | "error">("idle");
  const lead: Lead = { name: email.split("@")[0] || "Website owner", email, website, service: "Free speed & SEO audit", message: `Please audit my website: ${website}` };

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    setStatus(await submitLead(lead));
  };

  return (
    <section aria-labelledby="audit-title" className="container-x py-16 md:py-24">
      <div className="relative overflow-hidden rounded-[2rem] border border-line bg-ink-2 px-6 py-14 md:px-14 md:py-20">
        <div aria-hidden className="absolute inset-0 grid-bg opacity-60" />
        <div aria-hidden className="absolute -left-20 -top-20 h-72 w-72 animate-blob rounded-full bg-[#3ddc97]/15 blur-3xl" />
        <div className="relative grid items-center gap-10 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full bg-[#3ddc97]/15 px-3 py-1 font-mono text-[11px] uppercase tracking-wider text-[#3ddc97]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#3ddc97]" /> Free · No obligation
            </span>
            <h2 id="audit-title" className="mt-6 text-4xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-6xl">
              <RevealText text="Is your website" className="block" />
              <RevealText text="losing customers?" className="serif-i block font-normal text-ember" delay={0.1} />
            </h2>
            <FadeUp className="mt-6 max-w-md text-bone/70">
              Get a free speed &amp; SEO audit: what&apos;s slowing your site down, what&apos;s hurting your rankings, and exactly what to fix first.
            </FadeUp>
          </div>
          <FadeUp>
            <AnimatePresence mode="wait">
              {status === "sent" ? (
                <motion.div key="ok" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="rounded-2xl border border-[#3ddc97]/40 bg-[#3ddc97]/10 p-8" role="status">
                  <p className="text-2xl font-semibold tracking-tight">Request received ✓</p>
                  <p className="mt-2 text-bone/70">I&apos;ll review your site and send the audit to {email}.</p>
                </motion.div>
              ) : (
                <motion.form key="form" onSubmit={submit} className="space-y-3">
                  <label className="sr-only" htmlFor="audit-url">Website URL</label>
                  <input id="audit-url" required value={website} onChange={(e) => setWebsite(e.target.value)} placeholder="yourwebsite.com" className="w-full rounded-full border border-line bg-ink px-6 py-4 text-[15px] outline-none transition-colors focus:border-ember" />
                  <label className="sr-only" htmlFor="audit-email">Email</label>
                  <input id="audit-email" type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="you@email.com" className="w-full rounded-full border border-line bg-ink px-6 py-4 text-[15px] outline-none transition-colors focus:border-ember" />
                  <button type="submit" disabled={status === "sending"} className="group relative w-full overflow-hidden rounded-full bg-ember px-6 py-4 text-[15px] font-medium text-ink" data-cursor="Audit">
                    <span className="absolute inset-0 translate-y-full rounded-full bg-bone transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                    <span className="relative">{status === "sending" ? "Sending…" : "Get my free audit →"}</span>
                  </button>
                  {(status === "fallback" || status === "error") && (
                    <div className="flex flex-wrap gap-2 pt-2" role="alert">
                      <a href={waLink(leadToText(lead))} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-[#062b14]"><WhatsAppIcon className="h-4 w-4" /> Send via WhatsApp</a>
                      <a href={mailtoLink(lead)} className="rounded-full border border-line px-5 py-2.5 text-sm">Send via email</a>
                    </div>
                  )}
                </motion.form>
              )}
            </AnimatePresence>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
