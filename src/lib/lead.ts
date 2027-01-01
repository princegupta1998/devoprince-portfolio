import { confirmedLead } from "./analytics";
import { sourceFromSearch } from "./leadSource";
import { site } from "./brand";

/** WhatsApp link — pre-filled message when a number is configured. */
export function waLink(text = "Hi Prince, I found you on devoprince.com and I'd like to discuss a project.") {
  const n = site.whatsappNumber.replace(/[^\d]/g, "");
  return n ? `https://wa.me/${n}?text=${encodeURIComponent(text)}` : site.whatsappFallback;
}

export type Lead = {
  name: string;
  email: string;
  phone?: string;
  service?: string;
  budget?: string;
  website?: string;
  message?: string;
};

export function leadToText(l: Lead) {
  return [
    `Hi Prince, I'd like to discuss a project.`,
    ``,
    `Name: ${l.name}`,
    `Email: ${l.email}`,
    l.phone && `Phone/WhatsApp: ${l.phone}`,
    l.service && `Service: ${l.service}`,
    l.budget && `Budget: ${l.budget}`,
    l.website && `Website: ${l.website}`,
    l.message ? `\n${l.message}` : "",
  ]
    .filter(Boolean)
    .join("\n");
}

// A device's wall clock can be ahead of the server. Send only the timing
// guard result, not a timestamp or the visitor's precise time on the page.
const opened = typeof window !== "undefined" ? performance.now() : 0;

/**
 * Sends the lead to /api/contact (Resend, server-side — no CORS issues).
 * "fallback" = email isn't configured yet (no RESEND_API_KEY) → UI offers WhatsApp / mail app.
 */
export async function submitLead(l: Lead, botcheck = false): Promise<"sent" | "fallback" | "error"> {
  try {
    const source = sourceFromSearch(window.location.search);
    const res = await fetch("/api/contact", {
      method: "POST",
      referrerPolicy: "no-referrer",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ ...l, source, botcheck: botcheck ? "1" : "", tooFast: performance.now() - opened < 2500 }),
    });
    if (res.status === 501) return "fallback";
    if (!res.ok) return "error";
    if (botcheck) return "sent";
    const result = await res.json();
    if (result?.ok !== true || result?.accepted !== true) return "error";
    confirmedLead();
    return "sent";
  } catch {
    return "error";
  }
}

export function mailtoLink(l: Lead) {
  return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry: ${l.service || "Website"}`)}&body=${encodeURIComponent(leadToText(l))}`;
}
