import { leadSource } from "@/lib/leadSource";
import { NextResponse } from "next/server";

/**
 * POST /api/contact — sends enquiries with Resend (https://resend.com).
 *
 * Env vars (Vercel → Settings → Environment Variables):
 *   RESEND_API_KEY     required  — API key from resend.com
 *   CONTACT_TO_EMAIL   optional  — where enquiries go (default contact@devoprince.com)
 *   RESEND_FROM        optional  — e.g. "Prince Gupta <hello@devoprince.com>" once devoprince.com
 *                                  is verified in Resend. Without it, Resend's test sender is used,
 *                                  which can ONLY deliver to your own Resend account email and
 *                                  cannot send the client auto-reply.
 */

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

type Payload = {
  source?: string;
  name?: string; email?: string; phone?: string; service?: string; budget?: string;
  website?: string; message?: string; botcheck?: string; startedAt?: number; tooFast?: boolean;
};

const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");
const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

// Basic per-instance rate limit: 5 enquiries / 10 min per IP.
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const list = (hits.get(ip) || []).filter((t) => now - t < 10 * 60_000);
  list.push(now);
  hits.set(ip, list);
  return list.length > 5;
}

async function send(key: string, body: Record<string, unknown>) {
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify(body),
  });
  if (!res.ok) throw new Error(`Resend ${res.status}`);
  return res.json();
}

function leadEmail(d: Required<Omit<Payload, "botcheck" | "startedAt" | "tooFast">>) {
  const row = (k: string, v: string) =>
    v ? `<tr><td style="padding:10px 14px;color:#8c877f;font:13px/1.4 Arial;width:150px;vertical-align:top">${k}</td><td style="padding:10px 14px;color:#0b0a09;font:15px/1.5 Arial">${esc(v)}</td></tr>` : "";
  return `<!doctype html><html><body style="margin:0;background:#f3f1ec;padding:24px">
  <table role="presentation" width="100%" style="max-width:600px;margin:auto;background:#fff;border-radius:16px;overflow:hidden">
    <tr><td style="background:#ff6b2c;padding:22px 24px;font:700 20px Arial;color:#0b0a09">New enquiry: ${esc(d.service || "Project")}</td></tr>
    <tr><td style="padding:12px 10px"><table role="presentation" width="100%">
      ${row("Name", d.name)}${row("Email", d.email)}${row("WhatsApp / phone", d.phone)}${row("Service", d.service)}${row("Budget", d.budget)}${row("Website", d.website)}${row("Source", d.source)}
    </table></td></tr>
    <tr><td style="padding:4px 24px 24px;font:15px/1.6 Arial;color:#0b0a09;white-space:pre-wrap">${esc(d.message)}</td></tr>
    <tr><td style="padding:16px 24px;background:#f7f6f2;font:12px Arial;color:#8c877f">Hit “Reply” to answer ${esc(d.name)} directly. Sent from devoprince.com</td></tr>
  </table></body></html>`;
}

function autoReply(name: string, service: string) {
  const first = esc(name.split(" ")[0] || "there");
  return `<!doctype html><html><body style="margin:0;background:#f3f1ec;padding:24px">
  <table role="presentation" width="100%" style="max-width:560px;margin:auto;background:#0b0a09;border-radius:16px;overflow:hidden">
    <tr><td style="padding:32px 28px 8px;font:italic 28px Georgia,serif;color:#ff6b2c">Thanks, ${first}!</td></tr>
    <tr><td style="padding:8px 28px 8px;font:16px/1.65 Arial;color:#ece8e1">
      I've received your enquiry${service ? ` about <b>${esc(service)}</b>` : ""} and I'll get back to you within 24 hours with next steps.
      <br><br>If it's urgent, just reply to this email.
    </td></tr>
    <tr><td style="padding:20px 28px 32px;font:15px/1.5 Arial;color:#ece8e1">Prince Gupta<br><span style="color:#8c877f;font-size:13px">Freelance Web Developer · <a href="https://devoprince.com" style="color:#ff6b2c">devoprince.com</a></span></td></tr>
  </table></body></html>`;
}

export async function POST(req: Request) {
  const key = process.env.RESEND_API_KEY;
  if (!key) return NextResponse.json({ ok: false, error: "not_configured" }, { status: 501 });

  let d: Payload;
  try { d = await req.json(); } catch { return NextResponse.json({ ok: false, error: "bad_request" }, { status: 400 }); }

  // Spam guards: honeypot + "submitted too fast" check. Bots get a fake success.
  if (d.botcheck || d.tooFast === true || (typeof d.startedAt === "number" && Date.now() - d.startedAt < 2500)) {
    return NextResponse.json({ ok: true });
  }

  const ip = (req.headers.get("x-forwarded-for") || "").split(",")[0].trim() || "unknown";
  if (limited(ip)) return NextResponse.json({ ok: false, error: "rate_limited" }, { status: 429 });

  const lead = {
    name: clean(d.name, 100),
    email: clean(d.email, 160),
    phone: clean(d.phone, 40),
    service: clean(d.service, 80),
    budget: clean(d.budget, 80),
    website: clean(d.website, 200),
    message: clean(d.message, 5000),
    source: leadSource(d.source) ?? "",
  };
  if (!lead.name || !EMAIL_RE.test(lead.email) || !lead.message) {
    return NextResponse.json({ ok: false, error: "invalid" }, { status: 422 });
  }

  const to = process.env.CONTACT_TO_EMAIL || "contact@devoprince.com";
  const from = process.env.RESEND_FROM || "Devoprince Website <onboarding@resend.dev>";
  const ownDomain = !!process.env.RESEND_FROM;

  try {
    const receipt = await send(key, {
      from,
      to: [to],
      reply_to: lead.email,
      subject: `New enquiry: ${lead.service || "Project"} from ${lead.name}`,
      html: leadEmail(lead),
      text: Object.entries(lead).filter(([, v]) => v).map(([k, v]) => `${k}: ${v}`).join("\n"),
    });
    if (typeof receipt?.id !== "string" || !receipt.id.trim()) {
      return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
    }
  } catch (e) {
    console.error("[contact] lead email failed", e);
    return NextResponse.json({ ok: false, error: "send_failed" }, { status: 502 });
  }

  // Auto-reply to the client — only possible once your own domain is verified in Resend.
  if (ownDomain) {
    try {
      await send(key, {
        from,
        to: [lead.email],
        reply_to: to,
        subject: "Thanks for getting in touch | Prince Gupta",
        html: autoReply(lead.name, lead.service),
        text: `Thanks, ${lead.name.split(" ")[0]}! I've received your enquiry and will reply within 24 hours.\n\nPrince Gupta, devoprince.com`,
      });
    } catch (e) {
      console.error("[contact] auto-reply failed", e); // lead already delivered; don't fail the request
    }
  }

  return NextResponse.json({ ok: true, accepted: true });
}
