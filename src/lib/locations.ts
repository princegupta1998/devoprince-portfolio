/**
 * Location landing pages. One page per "service + place" search intent:
 * "freelance web developer in Noida", "Shopify developer Noida", etc.
 * Every page has its own copy (no city-name swapping) so Google treats each as unique.
 */
import type { WorkCategory } from "./brand";

export type LocationPage = {
  slug: string;
  /** <title>, under 60 characters */
  seoTitle: string;
  /** meta description, 140 to 160 characters */
  metaDescription: string;
  keywords: string[];
  /** the keyword-rich H1 */
  h1: string;
  /** big display line + italic accent */
  title: string;
  accent: string;
  lead: string;
  place: string;
  /** schema.org areaServed */
  areaServed: { type: "City" | "AdministrativeArea" | "Country"; name: string }[];
  areas: string[];
  intro: string[];
  reasons: { title: string; body: string }[];
  /** service slugs to feature, in order */
  services: string[];
  quoteService?: string;
  workCategories: WorkCategory[];
  faqs: { q: string; a: string }[];
};

const ncrAreas = ["Noida", "Greater Noida", "Noida Extension", "Delhi", "Gurugram", "Ghaziabad", "Faridabad"];

export const locations: LocationPage[] = [
  {
    slug: "freelance-web-developer-noida",
    seoTitle: "Freelance Web Developer in Noida | Prince Gupta",
    metaDescription:
      "Noida-based freelance web developer, 5+ years and 100+ sites shipped. Fast WordPress, Shopify and Next.js websites for local businesses. Free quote in 24 hours.",
    keywords: [
      "freelance web developer in Noida",
      "best freelance web developer in Noida",
      "web developer Noida",
      "website developer Noida",
      "website designer in Noida",
      "website development company Noida",
      "hire web developer Noida",
    ],
    h1: "Freelance Web Developer in Noida",
    title: "Your web developer,",
    accent: "right here in Noida.",
    lead:
      "I'm Prince, a freelance web developer based in Noida. I build fast, SEO-ready websites and online stores for local businesses, and you talk to me directly from the first call to launch day.",
    place: "Noida",
    areaServed: [
      { type: "City", name: "Noida" },
      { type: "City", name: "Greater Noida" },
      { type: "AdministrativeArea", name: "Gautam Buddh Nagar" },
    ],
    areas: ["Sector 18", "Sector 62", "Sector 63", "Sector 132 / Expressway", "Noida Extension", "Greater Noida"],
    intro: [
      "Noida has thousands of small businesses, startups, clinics, coaching institutes, real estate firms and D2C brands, and most of them compete for the same customers on Google. A slow or outdated website loses those customers before they ever call. I build websites that load in under two seconds, look sharp on every phone and are set up from day one to rank for the searches your customers actually type.",
      "Because I work alone, there is no account manager between us and no agency markup on your quote. You get the developer who writes the code, answers your WhatsApp and fixes things the same or next day. I've shipped 100+ websites over 5+ years on WordPress, WooCommerce, Shopify and custom Next.js, so whatever you need, it's work I've done many times before.",
      "Being in Noida also means we keep the same working hours, can speak in Hindi or English, and can meet in person when a project needs it.",
    ],
    reasons: [
      { title: "Same city, same hours", body: "Calls in IST, quick replies on WhatsApp, and an in-person meeting in Noida when it helps the project." },
      { title: "Freelancer pricing, agency quality", body: "No sales team or office overheads in the quote. You pay for development, design and SEO, nothing else." },
      { title: "Built to be found", body: "Every site ships with technical SEO, schema, a sitemap and Google Search Console setup, so local customers can find you." },
    ],
    services: ["website-development", "ecommerce-website-development", "shopify-store-development", "seo-services", "website-speed-optimization", "website-maintenance"],
    workCategories: ["WordPress", "WooCommerce", "Shopify", "Custom Websites"],
    faqs: [
      {
        q: "How much does a website cost in Noida?",
        a: "A business website usually starts under ₹40,000. Online stores and custom builds typically sit between ₹40,000 and ₹1.5 lakh, depending on pages, features and integrations. You get a fixed written quote after a free call, so there are no surprises.",
      },
      {
        q: "Can we meet in person?",
        a: "Yes. I'm based in Noida, so for local projects we can meet for the kickoff or a review session. Most of the day-to-day work happens on calls and WhatsApp, which keeps things quick.",
      },
      {
        q: "Why hire a freelancer instead of a web development company in Noida?",
        a: "You talk directly to the person building your site, changes happen faster, and you don't pay for an agency's office, sales team and project managers. For most small and mid-size businesses that means a better site for less money.",
      },
      {
        q: "How long does a website take?",
        a: "A business website takes about 1 to 3 weeks. An online store or custom web app takes 3 to 8 weeks, depending on scope. You get a timeline with clear milestones before work starts.",
      },
      {
        q: "Will my website show up on Google for Noida searches?",
        a: "Every site I build has the technical SEO foundation: speed, schema, meta tags, a sitemap and Search Console. For local searches I also help you set up and optimise your Google Business Profile, which is what drives the map results in Noida.",
      },
    ],
  },
  {
    slug: "freelance-web-developer-delhi-ncr",
    seoTitle: "Freelance Web Developer in Delhi NCR | Prince Gupta",
    metaDescription:
      "Freelance web developer for Delhi, Noida, Gurugram, Ghaziabad and Faridabad. Fast websites, Shopify and WooCommerce stores, SEO built in. Quote in 24 hours.",
    keywords: [
      "freelance web developer Delhi NCR",
      "best web developer in NCR",
      "freelance web developer in Delhi",
      "web developer Gurugram",
      "website developer Ghaziabad",
      "freelance website designer NCR",
    ],
    h1: "Freelance Web Developer in Delhi NCR",
    title: "Websites for businesses",
    accent: "across Delhi NCR.",
    lead:
      "From Noida and Delhi to Gurugram, Ghaziabad and Faridabad, I build fast websites and online stores for NCR businesses, as one freelancer you can call directly.",
    place: "Delhi NCR",
    areaServed: ncrAreas.map((name) => ({ type: "City" as const, name })),
    areas: ncrAreas,
    intro: [
      "Delhi NCR is one of the most competitive markets in India. Whether you run a showroom in Delhi, a SaaS startup in Gurugram, a clinic in Ghaziabad or a manufacturing unit in Faridabad, your website is usually the first place a customer judges you. It has to load fast, explain clearly what you do and make it easy to call, WhatsApp or buy.",
      "I'm based in Noida and work with businesses across the region. You get a single point of contact who plans, designs, builds and maintains your site, without the layers of an agency. Over 5+ years I've shipped 100+ websites, from simple business sites to WooCommerce and Shopify stores and custom Next.js dashboards.",
      "The site is only half the job, so I also set up the SEO basics: page speed, schema, Google Search Console and your Google Business Profile, so you show up when people across NCR search for what you sell.",
    ],
    reasons: [
      { title: "One person, whole region", body: "Noida-based, working with clients across Delhi, Gurugram, Ghaziabad, Faridabad and Greater Noida." },
      { title: "Fast, measurable sites", body: "Speed scores of 90+ on mobile, so your site doesn't lose visitors before it loads." },
      { title: "Support after launch", body: "Monthly maintenance plans for updates, backups, security and small changes, from the same developer." },
    ],
    services: ["website-development", "ecommerce-website-development", "shopify-store-development", "web-app-development", "seo-services", "website-maintenance"],
    workCategories: ["WordPress", "WooCommerce", "Shopify", "SaaS & Web Apps", "Custom Websites"],
    faqs: [
      {
        q: "Do you work with clients outside Noida?",
        a: "Yes. I work with businesses across Delhi, Gurugram, Ghaziabad, Faridabad and Greater Noida, and with clients in other cities and countries. Almost everything happens on calls and WhatsApp, and I can meet in person in NCR when needed.",
      },
      {
        q: "What kind of businesses do you build websites for?",
        a: "Service businesses, clinics, coaching institutes, real estate, manufacturers, D2C brands, startups and agencies that need a reliable developer. The common thread is a business that wants more enquiries or sales from its website.",
      },
      {
        q: "Do you also handle SEO and Google Business Profile?",
        a: "Yes. Technical SEO is included in every build, and I offer SEO services for ongoing work: keyword research, on-page optimisation, content and Google Business Profile optimisation for local searches.",
      },
      {
        q: "Can you redesign my existing website?",
        a: "Yes. I can rebuild it on a faster platform or redesign it on your current one, keep your existing Google rankings with proper redirects, and fix speed and mobile issues along the way.",
      },
    ],
  },
  {
    slug: "freelance-web-developer-india",
    seoTitle: "Hire a Freelance Web Developer in India | Prince Gupta",
    metaDescription:
      "Hire a freelance web developer in India with 5+ years and 100+ websites shipped. WordPress, Shopify, WooCommerce and Next.js for clients in India and worldwide.",
    keywords: [
      "freelance web developer India",
      "best freelance web developer in India",
      "hire freelance web developer India",
      "Indian freelance web developer",
      "freelance website developer India",
      "hire web developer from India",
    ],
    h1: "Freelance Web Developer in India",
    title: "Hire a freelance developer",
    accent: "from India, done right.",
    lead:
      "Agency-quality websites, stores and web apps from one experienced developer in India. Clear quotes in ₹ or $, direct communication and sites built to be fast and found.",
    place: "India",
    areaServed: [{ type: "Country", name: "India" }],
    areas: ["Delhi NCR", "Mumbai", "Bengaluru", "Pune", "Hyderabad", "Lucknow", "International clients"],
    intro: [
      "Hiring a freelance web developer in India can save you a lot compared to an agency, but only if you find someone reliable. The usual problems are missed deadlines, poor communication and sites that look fine in a screenshot but load slowly and never rank. My whole way of working is designed to avoid those: written scope, fixed milestones, daily updates and performance targets agreed up front.",
      "I've been building websites for 5+ years and have shipped 100+ projects on WordPress, WooCommerce, Shopify and custom Next.js with React and TypeScript. I work with businesses all over India and with international clients who want an Indian developer they can actually rely on.",
      "Everything is remote-friendly: kickoff on Google Meet, progress on a staging link you can open any time, and quick answers on WhatsApp or email.",
    ],
    reasons: [
      { title: "Clear, fixed quotes", body: "A written scope and a fixed price in ₹ or $, with milestones, before any work starts." },
      { title: "Modern stack", body: "WordPress and Shopify when they're the right fit, Next.js, React and TypeScript when you need custom." },
      { title: "You own everything", body: "Code, domain, hosting and accounts are in your name. No lock-in, ever." },
    ],
    services: ["website-development", "web-app-development", "shopify-store-development", "ecommerce-website-development", "ai-automation-services", "website-speed-optimization"],
    workCategories: ["SaaS & Web Apps", "Custom Websites", "Shopify", "WooCommerce"],
    faqs: [
      {
        q: "How do I hire a freelance web developer in India safely?",
        a: "Check real live projects, not just screenshots, ask for a written scope and fixed quote, pay in milestones, and make sure the domain, hosting and code are in your name. I work this way by default.",
      },
      {
        q: "Do you work with international clients?",
        a: "Yes. I can quote in USD, overlap with UK, EU and US mornings or evenings for calls, and accept international payments.",
      },
      {
        q: "What does a freelance web developer in India charge?",
        a: "With me, a business website usually starts under ₹40,000 (around $500). Stores and custom builds typically sit between ₹40,000 and ₹1.5 lakh ($500 to $2,000), and larger web apps above that. You get a fixed quote after a free call.",
      },
      {
        q: "Which platform should I choose?",
        a: "WordPress for content-heavy business sites you want to edit yourself, Shopify for most online stores, WooCommerce when you need full control, and Next.js for web apps, dashboards and high-performance custom sites. I'll recommend one based on your goals, not my preference.",
      },
    ],
  },
  {
    slug: "shopify-developer-noida",
    quoteService: "shopify-store-development",
    seoTitle: "Shopify Developer in Noida & Delhi NCR | Prince Gupta",
    metaDescription:
      "Freelance Shopify developer in Noida. Store setup, custom themes, Razorpay and shipping setup, speed and SEO for Indian D2C brands. Free quote in 24 hours.",
    keywords: [
      "Shopify developer Noida",
      "best freelance Shopify developer in Noida",
      "Shopify developer Delhi NCR",
      "Shopify expert India",
      "freelance Shopify developer India",
      "Shopify store setup Noida",
    ],
    h1: "Freelance Shopify Developer in Noida",
    title: "Shopify stores that",
    accent: "actually sell.",
    lead:
      "I set up, customise and speed up Shopify stores for D2C brands and retailers in Noida, Delhi NCR and across India, with Indian payments, shipping and GST set up properly from day one.",
    place: "Noida",
    areaServed: [
      { type: "City", name: "Noida" },
      { type: "AdministrativeArea", name: "Delhi NCR" },
      { type: "Country", name: "India" },
    ],
    areas: ["Noida", "Delhi", "Gurugram", "Ghaziabad", "Pan-India brands"],
    intro: [
      "Shopify is the fastest way for most Indian brands to start selling online, but a default theme with a few apps rarely converts well. Stores get slow, product pages don't answer buyers' questions, and checkout drops off. I build Shopify stores that are clean, fast and set up for how people in India buy: mobile first, COD where it makes sense, and payment and shipping partners that work here.",
      "My Shopify work covers new store setup, custom theme development with Liquid, theme customisation, migrations from WooCommerce or other platforms, app integrations and speed optimisation. I also manage stores month to month: adding products, running sale banners, fixing issues and keeping apps under control.",
      "Being based in Noida, I work closely with brands in NCR, and with Shopify merchants across India and abroad.",
    ],
    reasons: [
      { title: "India-ready checkout", body: "Razorpay or other Indian gateways, COD rules, shipping partners like Shiprocket, and GST-friendly settings." },
      { title: "Fast themes", body: "Lean custom sections instead of app overload, so product pages stay fast on mobile data." },
      { title: "You can run it yourself", body: "Everything is editable in the Shopify admin, with a walkthrough so your team can manage products and banners." },
    ],
    services: ["shopify-store-development", "shopify-woocommerce-store-management", "website-speed-optimization", "seo-services", "ecommerce-website-development", "ai-automation-services"],
    workCategories: ["Shopify", "WooCommerce"],
    faqs: [
      {
        q: "How much does a Shopify store cost in India?",
        a: "Development with me usually starts under ₹40,000 for a clean store on a premium or free theme, and ₹40,000 to ₹1.5 lakh for custom design and features. On top of that you pay Shopify's monthly plan (Basic is about ₹1,499 a month on yearly billing, plus GST) and any paid apps.",
      },
      {
        q: "Can you migrate my store from WooCommerce to Shopify?",
        a: "Yes. Products, customers, orders and content can be moved, with URL redirects so you keep your Google rankings.",
      },
      {
        q: "Which payment gateway should I use on Shopify in India?",
        a: "Most Indian stores use Razorpay, PayU or Cashfree, and many also offer COD. I'll set up the one that fits your margins and customers and test the full checkout before launch.",
      },
      {
        q: "Do you offer monthly Shopify management?",
        a: "Yes. A monthly plan covers product uploads, banners and offers, app updates, speed checks and small design changes, handled by the same developer who knows your store.",
      },
    ],
  },
  {
    slug: "wordpress-developer-noida",
    quoteService: "website-development",
    seoTitle: "WordPress Developer in Noida | Freelance | Prince Gupta",
    metaDescription:
      "Freelance WordPress developer in Noida. Custom WordPress and WooCommerce sites, Elementor builds, speed fixes and maintenance. 100+ sites shipped. Free quote.",
    keywords: [
      "WordPress developer Noida",
      "freelance WordPress developer Noida",
      "WordPress website development Noida",
      "WooCommerce developer Noida",
      "WordPress expert Delhi NCR",
      "Elementor developer India",
    ],
    h1: "Freelance WordPress Developer in Noida",
    title: "WordPress sites that are",
    accent: "fast and easy to edit.",
    lead:
      "Custom WordPress and WooCommerce websites for Noida and NCR businesses: built from your design, quick on mobile, and simple for your team to update.",
    place: "Noida",
    areaServed: [
      { type: "City", name: "Noida" },
      { type: "AdministrativeArea", name: "Delhi NCR" },
    ],
    areas: ["Noida", "Greater Noida", "Delhi", "Gurugram", "Ghaziabad"],
    intro: [
      "WordPress runs a huge share of the web because it's flexible and easy to edit, but many WordPress sites end up slow, bloated with plugins and hard to maintain. I've built and managed 100+ WordPress sites, so I know how to keep them light: a clean theme, only the plugins you need, proper caching and images that don't slow the page down.",
      "I build from Figma or from scratch, with Elementor Pro when you want drag-and-drop editing or with custom PHP, JavaScript and CSS when you need something specific. For online stores I set up WooCommerce with Indian payment gateways, shipping and GST-ready invoices.",
      "Already have a WordPress site? I fix slow sites, clean up hacked or broken installs, and take care of updates, backups and security on a monthly plan.",
    ],
    reasons: [
      { title: "Light and fast", body: "Speed-first builds with proper caching, image optimisation and minimal plugins." },
      { title: "Easy to edit", body: "Your team updates text, images, blog posts and products without calling a developer." },
      { title: "Looked after", body: "Monthly maintenance: updates, backups, uptime and security checks, plus small changes." },
    ],
    services: ["website-development", "ecommerce-website-development", "website-speed-optimization", "website-maintenance", "seo-services", "shopify-woocommerce-store-management"],
    workCategories: ["WordPress", "WooCommerce"],
    faqs: [
      {
        q: "Do you use page builders like Elementor?",
        a: "When you want to edit pages visually, yes: Elementor Pro, built carefully so it stays fast. When performance or custom features matter more, I write custom theme code instead. I'll recommend the right approach for your team.",
      },
      {
        q: "My WordPress site is slow. Can you fix it?",
        a: "Yes. I audit the site, then fix the real causes: heavy themes and plugins, unoptimised images, missing caching, slow hosting or render-blocking scripts. Most sites get much faster without a full rebuild.",
      },
      {
        q: "Can you build a WooCommerce store?",
        a: "Yes. WooCommerce stores with Razorpay or other Indian gateways, shipping rules, coupons, GST-friendly invoices and a fast, mobile-first product page.",
      },
      {
        q: "Do you offer WordPress maintenance?",
        a: "Yes, on a monthly plan: core, theme and plugin updates, daily backups, uptime and security monitoring, and small content changes.",
      },
    ],
  },
];

export const locationBySlug = (slug: string) => locations.find((l) => l.slug === slug);
export const locationLinks = locations.map((l) => ({ slug: l.slug, label: l.h1.replace("Freelance ", "") }));
