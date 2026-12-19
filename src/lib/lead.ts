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

const FORM_KEY = process.env.NEXT_PUBLIC_WEB3FORMS_KEY || "";
export const hasEmailBackend = !!FORM_KEY;

/**
 * Sends the lead by email through Web3Forms (free — set NEXT_PUBLIC_WEB3FORMS_KEY).
 * Returns "sent" on success, or "fallback" when no key is set so the UI can
 * hand off to WhatsApp / the user's mail app instead.
 */
export async function submitLead(l: Lead, botcheck = false): Promise<"sent" | "fallback" | "error"> {
  if (botcheck) return "sent";
  if (!FORM_KEY) return "fallback";
  try {
    const res = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({
        access_key: FORM_KEY,
        subject: `New enquiry: ${l.service || "Project"} — ${l.name}`,
        from_name: "devoprince.com",
        replyto: l.email,
        ...l,
      }),
    });
    const data = await res.json().catch(() => ({}));
    return res.ok && data.success !== false ? "sent" : "error";
  } catch {
    return "error";
  }
}

export function mailtoLink(l: Lead) {
  return `mailto:${site.email}?subject=${encodeURIComponent(`Project enquiry — ${l.service || "Website"}`)}&body=${encodeURIComponent(leadToText(l))}`;
}
