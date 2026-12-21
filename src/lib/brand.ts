/**
 * Lightweight, client-safe constants (contact details, nav, labels).
 * Heavy page content lives in site.ts and is only used on the server.
 */

export const site = {
  /** Canonical domain — every canonical, sitemap URL, OG link and schema uses this. */
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://devoprince.com").replace(/\/$/, ""),
  name: "Prince Gupta",
  brand: "Devoprince",
  role: "Freelance Web Developer",
  title: "Freelance Web Developer in India | Prince Gupta",
  description:
    "Hire Prince Gupta, a freelance web developer in India with 5+ years' experience. Fast websites, Shopify & WooCommerce stores, web apps, SEO and maintenance.",
  keywords: [
    "freelance web developer India",
    "freelance web developer",
    "hire freelance web developer",
    "web developer for hire",
    "website developer India",
    "freelance web developer Noida",
    "web developer Noida",
    "web developer Delhi NCR",
    "Shopify developer India",
    "WordPress developer India",
    "WooCommerce developer",
    "e-commerce website developer",
    "Next.js developer",
    "React developer freelance",
    "website speed optimization",
    "SEO freelancer India",
    "website maintenance services",
    "Prince Gupta",
    "Devoprince",
  ],
  years: 5,
  location: { city: "Noida", region: "Uttar Pradesh", country: "India", countryCode: "IN" },
  email: "contact@devoprince.com",

  /**
   * WhatsApp: put your number in international format WITHOUT + or spaces,
   * e.g. "919876543210". With a number, every WhatsApp button opens a chat
   * with a pre-filled message. Left empty, buttons use the short link below.
   */
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "") as string,
  whatsappFallback: "https://wa.link/un9t2p",

  /** Set to "/prince-gupta-resume.pdf" (file in /public) to show a Résumé link on About. */
  resume: "" as string,

  /** Logo toggle + status pill: true = taking new work. */
  available: true,
  availability: "Available for new projects",
  responseTime: "Replies within 24 hours",

  socials: [
    { label: "GitHub", href: "https://github.com/princegupta1998" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prince-gupta-devoprince" },
    { label: "Instagram", href: "https://www.instagram.com/officialdevoprince" },
  ],
};

export const nav = [
  { label: "Services", href: "/services" },
  { label: "Work", href: "/work" },
  { label: "About", href: "/about" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];

export const stats = [
  { value: 5, suffix: "+", label: "Years of hands-on development" },
  { value: 100, suffix: "+", label: "Websites & stores shipped" },
  { value: 5, suffix: "", label: "Countries served" },
  { value: 24, suffix: "h", label: "Typical reply time" },
];

export type ServiceIconKey = "web" | "cart" | "bag" | "app" | "bolt" | "seo" | "shield" | "store" | "spark";

export const workCategories = ["SaaS & Web Apps", "Custom Websites", "WordPress", "WooCommerce", "Shopify"] as const;
export type WorkCategory = (typeof workCategories)[number];

export const categoryColor: Record<WorkCategory, string> = {
  "SaaS & Web Apps": "#9B8CFF",
  "Custom Websites": "#FF6B2C",
  WordPress: "#4FB3FF",
  WooCommerce: "#C38BFF",
  Shopify: "#3DDC97",
};

export const budgets = ["Under ₹40,000 / $500", "₹40,000 to ₹1.5L / $500 to $2,000", "Above ₹1.5L / $2,000+", "Monthly plan", "Not sure yet"];

/** Minimal service info that client components (menus, forms) need. */
export type ServiceLink = { slug: string; title: string; short: string; icon: ServiceIconKey };
export type ProjectCard = { slug: string; title: string; kind: string; year: string; summary: string; stack: string[]; live?: string; accent: string };
