import { sourceFromSearch } from "./leadSource";

export function canonicalHost() {
  return window.top === window && location.origin === "https://devoprince.com";
}

export function measurementId(value?: string) {
  return value && /^G-[A-Z0-9]{10}$/.test(value) ? value : undefined;
}

type EventName = "page_view" | "generate_lead" | "contact_click";
type Channel = "email" | "phone" | "whatsapp";
type TagWindow = Window & { dataLayer: IArguments[]; [key: `ga-disable-${string}`]: boolean };

let send: ((event: EventName, channel?: Channel) => void) | undefined;

export function confirmedLead() {
  send?.("generate_lead");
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
  if (!canonicalHost() || !measurementId(id)) return () => {};
  const frame = document.createElement("iframe");
  frame.hidden = true;
  frame.title = "Optional analytics";
  frame.referrerPolicy = "no-referrer";
  frame.src = "/analytics-frame.html";
  let tag: TagWindow | undefined;
  let previous = "";
  let deliver: ((args: unknown[]) => void) | undefined;
  const queued: unknown[][] = [];

  function track(event: EventName, channel?: Channel) {
    const path = location.pathname;
    if (!paths.includes(path)) { previous = ""; return; }
    if (event === "page_view") {
      if (previous === path) return;
      previous = path;
    }
    const source = sourceFromSearch(location.search);
    const args = ["event", event, {
      send_to: id, page_location: "https://devoprince.com" + path,
      page_referrer: "", page_title: path,
      ...(source && { campaign_category: source }), ...(channel && { channel }),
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
      cookie_domain: "none", page_referrer: "", page_location: "https://devoprince.com/",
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
