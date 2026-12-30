import { leadSource } from "./leadSource";

// An origin alone cannot distinguish paid search from organic search.
const referrals = new Map([
  ["https://www.google.com", "google"], ["https://www.google.co.in", "google"],
  ["https://www.bing.com", "bing"], ["https://duckduckgo.com", "duckduckgo"],
  ["https://www.linkedin.com", "linkedin"], ["https://linkedin.com", "linkedin"],
  ["https://www.instagram.com", "instagram"], ["https://l.instagram.com", "instagram"],
]);

function campaignFields(paths: string[]) {
  // Read the original document navigation only after consent. An SPA route may
  // have replaced location.search by then. Fail closed if the entry is missing.
  try {
    const entry = performance.getEntriesByType("navigation")[0];
    if (!entry) return {};
    const landing = new URL(entry.name);
    if (landing.origin !== location.origin || !paths.includes(landing.pathname)) return {};
    const referrer = document.referrer ? new URL(document.referrer) : null;
    return classify(landing.searchParams, referrer);
  } catch { return {}; }
}

function classify(params: URLSearchParams, referrer: URL | null) {
  const media = {
    linkedin: "social", instagram: "social", "email-outreach": "email", "google-business": "referral",
  } as const;
  // Reject duplicate/case-variant keys and ad identifiers, including on the referring URL.
  const adKey = /^(.*(clid|clkid|click_?id)|gclsrc|[gw]braid|gad_.*|_gl|li_fat_id|ad_?id|utm_id|srsltid|epik)$/i;
  if (referrer && Array.from(referrer.searchParams.keys()).some(key => adKey.test(key))) return {};
  for (const key of params.keys()) {
    if (adKey.test(key)) return {};
    if (!/^(ref|utm_.*)$/i.test(key)) continue;
    if (key !== key.toLowerCase() || params.getAll(key).length > 1) return {};
  }
  const hostSource = referrer?.protocol === "https:" && !referrer.username && !referrer.password
    ? referrals.get(referrer.origin) : undefined;
  if (!params.size && hostSource && referrer && !referrer.search && !referrer.hash && referrer.pathname === "/") {
    const social = hostSource === "linkedin" || hostSource === "instagram";
    return { campaign_source: hostSource, campaign_medium: social ? "social" : "referral" };
  }
  const utmSource = params.get("utm_source");
  const utmMedium = params.get("utm_medium");
  const source = leadSource(params.get("ref") ?? utmSource);
  if (!source) return {};
  const businessLink = hostSource === "google" && source === "google-business";
  if (hostSource && hostSource !== source && !businessLink) return {};
  if (utmSource !== null || utmMedium !== null) {
    if (utmSource !== source || utmMedium !== media[source]) return {};
  }
  return { campaign_source: source, campaign_medium: media[source], campaign_category: source };
}

function pageFields(path: string) {
  return { page_location: "https://devoprince.com" + path, page_title: path, page_referrer: "" };
}

export function canonicalHost() {
  return window.top === window && location.origin === "https://devoprince.com";
}

export function measurementId(value?: string) {
  return value && /^G-[A-Z0-9]{10}$/.test(value) ? value : undefined;
}

type EventName = "page_view" | "devoprince_confirmed_lead" | "contact_click";
type Channel = "email" | "phone" | "whatsapp";
type TagWindow = Window & { dataLayer: IArguments[]; [key: `ga-disable-${string}`]: boolean };

let send: ((event: EventName, channel?: Channel) => void) | undefined;

export function confirmedLead() {
  send?.("devoprince_confirmed_lead");
}

function contact(event: MouseEvent) {
  const link = event.target instanceof Element && event.target.closest("a");
  if (!link) return;
  if (link.protocol === "mailto:") send?.("contact_click", "email");
  else if (link.protocol === "tel:") send?.("contact_click", "phone");
  else if (["wa.me", "wa.link", "api.whatsapp.com"].includes(link.hostname)) {
    send?.("contact_click", "whatsapp");
  }
}

export function clearCookies(id: string) {
  try {
    const cookies = document.cookie.split(/;\s*/);
    for (const name of ["_ga", "_ga_" + id.slice(2)]) {
      if (!cookies.some(cookie => cookie.startsWith(name + "="))) continue;
      document.cookie = name + "=; Max-Age=0; Path=/";
      document.cookie = name + "=; Max-Age=0; Path=/; Domain=" + location.hostname;
    }
  } catch { /* Storage may be blocked. The tag has already been stopped. */ }
}

// Use a clean document so automatic tag metadata cannot pick up the current
// query, referrer, form fields or outbound link destinations.
export function startAnalytics(id: string, paths: string[]) {
  if (!canonicalHost() || !measurementId(id) || !paths.includes(location.pathname)) return () => {};
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "Optional analytics";
  frame.referrerPolicy = "no-referrer";
  frame.src = "/analytics-frame.html";
  let tag: TagWindow | undefined;
  // Capture only allowlisted values at opt-in. Keep them in memory for this document.
  const initialPage = pageFields(location.pathname);
  const campaign = campaignFields(paths);
  let deliver: ((args: unknown[]) => void) | undefined;
  const queued: unknown[][] = [];

  function track(event: EventName, channel?: Channel) {
    const path = location.pathname;
    if (!paths.includes(path)) return;
    const args = ["event", event, {
      send_to: id, ...pageFields(path), ...campaign, ...(channel && { channel }),
    }];
    if (deliver) deliver(args);
    else queued.push(args);
  }

  frame.onload = () => {
    if (!canonicalHost() || !frame.isConnected || !frame.contentWindow || tag) return;
    tag = frame.contentWindow as TagWindow;
    tag.dataLayer = [];
    const layer = tag.dataLayer;
    function gtag(...args: unknown[]) {
      if (args.length) layer.push(arguments);
    }
    gtag("consent", "default", {
      analytics_storage: "granted", ad_storage: "denied",
      ad_user_data: "denied", ad_personalization: "denied",
    });
    gtag("js", new Date());
    gtag("config", id, {
      send_page_view: false, allow_google_signals: false,
      allow_ad_personalization_signals: false, allow_enhanced_conversions: false,
      cookie_domain: "none", ...initialPage, ...campaign,
    });
    deliver = (args) => gtag(...args);
    queued.splice(0).forEach(deliver);
    const script = tag.document.createElement("script");
    script.async = true;
    script.referrerPolicy = "no-referrer";
    script.src = "https://www.googletagmanager.com/gtag/js?id=" + id;
    tag.document.head.appendChild(script);
  };
  document.body.appendChild(frame);
  send = track;
  document.addEventListener("click", contact, true);
  return () => {
    send = undefined;
    document.removeEventListener("click", contact, true);
    if (tag) tag[`ga-disable-${id}`] = true;
    frame.onload = null;
    frame.remove();
  };
}

export function pageView() {
  send?.("page_view");
}
