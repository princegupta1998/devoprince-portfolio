"use client";

import { useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";
import { motion, AnimatePresence } from "motion/react";
import { services, budgets, site } from "@/lib/site";
import { submitLead, waLink, leadToText, mailtoLink, type Lead } from "@/lib/lead";
import { WhatsAppIcon } from "./Icon";

const AUDIT = "Free speed & SEO audit";
const serviceOptions = [...services.map((s) => s.title), AUDIT, "Something else"];

type Status = "idle" | "sending" | "sent" | "fallback" | "error";

const field =
  "peer w-full rounded-2xl border border-line bg-ink/60 px-4 pb-3 pt-6 text-[15px] text-bone outline-none transition-colors placeholder:text-transparent focus:border-ember";
const label =
  "pointer-events-none absolute left-4 top-4 origin-left font-mono text-[11px] uppercase tracking-wider text-mute transition-all peer-focus:top-2 peer-focus:text-[9px] peer-focus:text-ember peer-[:not(:placeholder-shown)]:top-2 peer-[:not(:placeholder-shown)]:text-[9px]";

function Input({ name, labelText, type = "text", required, value, onChange, autoComplete }: { name: keyof Lead; labelText: string; type?: string; required?: boolean; value: string; onChange: (v: string) => void; autoComplete?: string }) {
  return (
    <div className="relative">
      <input id={name} name={name} type={type} required={required} placeholder={labelText} value={value} onChange={(e) => onChange(e.target.value)} autoComplete={autoComplete} className={field} />
      <label htmlFor={name} className={label}>{labelText}{required && " *"}</label>
    </div>
  );
}

function Chips({ options, value, onChange, name }: { options: string[]; value: string; onChange: (v: string) => void; name: string }) {
  return (
    <div role="radiogroup" aria-label={name} className="flex flex-wrap gap-2">
      {options.map((o) => {
        const on = value === o;
        return (
          <button
            type="button"
            role="radio"
            aria-checked={on}
            key={o}
            onClick={() => onChange(on ? "" : o)}
            className={`rounded-full border px-3.5 py-2 text-[13px] transition-all duration-300 ${on ? "border-ember bg-ember text-ink" : "border-line text-bone/75 hover:border-bone/40 hover:text-bone"}`}
          >
            {o}
          </button>
        );
      })}
    </div>
  );
}

export default function LeadForm() {
  const params = useSearchParams();
  const [lead, setLead] = useState<Lead>({ name: "", email: "", phone: "", service: "", budget: "", website: "", message: "" });
  const [bot, setBot] = useState(false);
  const [status, setStatus] = useState<Status>("idle");

  useEffect(() => {
    const p = params.get("service");
    if (!p) return;
    const s = p === "free-audit" ? AUDIT : services.find((x) => x.slug === p)?.title;
    if (s) setLead((l) => ({ ...l, service: s }));
  }, [params]);

  const set = (k: keyof Lead) => (v: string) => setLead((l) => ({ ...l, [k]: v }));

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus("sending");
    const r = await submitLead(lead, bot);
    setStatus(r);
  };

  if (status === "sent") {
    return (
      <motion.div initial={{ opacity: 0, scale: 0.96 }} animate={{ opacity: 1, scale: 1 }} className="flex min-h-[480px] flex-col items-center justify-center rounded-[1.75rem] border border-line bg-ink-2 p-10 text-center" role="status">
        <svg viewBox="0 0 52 52" className="h-20 w-20" aria-hidden>
          <motion.circle cx="26" cy="26" r="24" fill="none" stroke="#3ddc97" strokeWidth="2" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ duration: 0.8 }} />
          <motion.path d="M15 27l7 7 15-15" fill="none" stroke="#3ddc97" strokeWidth="3" strokeLinecap="round" initial={{ pathLength: 0 }} animate={{ pathLength: 1 }} transition={{ delay: 0.6, duration: 0.5 }} />
        </svg>
        <h2 className="mt-8 text-4xl font-semibold tracking-[-0.04em]">Thanks, {lead.name.split(" ")[0] || "there"}!</h2>
        <p className="mt-3 max-w-sm text-mute">Your enquiry is in. I&apos;ll reply to <span className="text-bone">{lead.email}</span> within 24 hours. For anything urgent, WhatsApp is fastest.</p>
        <a href={waLink(leadToText(lead))} target="_blank" rel="noopener" className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#25D366] px-6 py-3 text-sm font-medium text-[#062b14]">
          <WhatsAppIcon className="h-4 w-4" /> Message on WhatsApp
        </a>
      </motion.div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="relative rounded-[1.75rem] border border-line bg-ink-2 p-6 md:p-10" aria-describedby="form-note">
      <input type="checkbox" name="botcheck" className="hidden" tabIndex={-1} autoComplete="off" checked={bot} onChange={(e) => setBot(e.target.checked)} />

      <fieldset className="space-y-3">
        <legend className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ember">01 — About you</legend>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input name="name" labelText="Your name" required value={lead.name} onChange={set("name")} autoComplete="name" />
          <Input name="email" labelText="Email" type="email" required value={lead.email} onChange={set("email")} autoComplete="email" />
        </div>
        <div className="grid gap-3 sm:grid-cols-2">
          <Input name="phone" labelText="WhatsApp / phone" type="tel" value={lead.phone || ""} onChange={set("phone")} autoComplete="tel" />
          <Input name="website" labelText="Current website (if any)" value={lead.website || ""} onChange={set("website")} autoComplete="url" />
        </div>
      </fieldset>

      <fieldset className="mt-10">
        <legend className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ember">02 — What do you need?</legend>
        <Chips name="Service" options={serviceOptions} value={lead.service || ""} onChange={set("service")} />
      </fieldset>

      <fieldset className="mt-10">
        <legend className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ember">03 — Budget</legend>
        <Chips name="Budget" options={budgets} value={lead.budget || ""} onChange={set("budget")} />
      </fieldset>

      <fieldset className="mt-10">
        <legend className="mb-4 font-mono text-[11px] uppercase tracking-wider text-ember">04 — Project details</legend>
        <div className="relative">
          <textarea id="message" name="message" required rows={5} placeholder="Tell me about your project" value={lead.message} onChange={(e) => set("message")(e.target.value)} className={`${field} resize-none`} />
          <label htmlFor="message" className={label}>Tell me about your project *</label>
        </div>
      </fieldset>

      <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
        <button type="submit" disabled={status === "sending"} className="group relative inline-flex items-center justify-center gap-2.5 overflow-hidden rounded-full bg-bone px-7 py-4 text-[15px] font-medium text-ink disabled:opacity-60" data-cursor="Send">
          <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
          <span className="relative">{status === "sending" ? "Sending…" : "Send enquiry"}</span>
          <span className="relative transition-transform duration-500 group-hover:translate-x-1">→</span>
        </button>
        <a
          href={waLink(leadToText(lead))}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center justify-center gap-2 rounded-full border border-[#25D366]/40 px-6 py-4 text-[15px] text-[#25D366] transition-colors hover:bg-[#25D366] hover:text-[#062b14]"
        >
          <WhatsAppIcon className="h-4 w-4" /> Send on WhatsApp instead
        </a>
      </div>
      <p id="form-note" className="mt-4 text-xs text-dim">No spam, ever. Your details are only used to reply to your enquiry.</p>

      <AnimatePresence>
        {(status === "fallback" || status === "error") && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-6 rounded-2xl border border-ember/40 bg-ember/[0.07] p-5"
            role="alert"
          >
            <p className="font-medium">{status === "error" ? "Couldn't send right now." : "Almost done — pick how to send it:"}</p>
            <p className="mt-1 text-sm text-mute">Your message is ready; choose WhatsApp or your email app.</p>
            <div className="mt-4 flex flex-wrap gap-2">
              <a href={waLink(leadToText(lead))} target="_blank" rel="noopener" className="inline-flex items-center gap-2 rounded-full bg-[#25D366] px-5 py-2.5 text-sm font-medium text-[#062b14]">
                <WhatsAppIcon className="h-4 w-4" /> WhatsApp
              </a>
              <a href={mailtoLink(lead)} className="rounded-full border border-line px-5 py-2.5 text-sm">Email {site.email}</a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </form>
  );
}
