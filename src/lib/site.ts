import type { ServiceIconKey, WorkCategory } from "./brand";
export * from "./brand";

/**
 * ─────────────────────────────────────────────────────────────
 *  SINGLE SOURCE OF TRUTH — edit text here, every page updates.
 * ─────────────────────────────────────────────────────────────
 */

/* ───────────────────────────── SERVICES ───────────────────────────── */


export type Service = {
  slug: string;
  icon: ServiceIconKey;
  title: string;
  short: string;
  seoTitle: string;
  metaDescription: string;
  h1: string;
  keywords: string[];
  about: string[];
  headline: string;
  intro: string;
  outcomes: { title: string; body: string }[];
  deliverables: string[];
  idealFor: string[];
  tech: string[];
  workCategories: WorkCategory[];
  billing: "Project" | "Monthly" | "Project or monthly";
  faqs: { q: string; a: string }[];
};

export const services: Service[] = [
  {
    slug: "website-development",
    icon: "web",
    title: "Website Development",
    short: "Business websites, landing pages and portfolios, designed and built to win you customers.",
    seoTitle: "WordPress & Custom Business Website Development in India",
    metaDescription:
      "Get a fast, SEO-ready business website from a freelance web developer in India. Custom Next.js or WordPress builds, responsive design and a free quote.",
    h1: "Website Development Services: Custom & WordPress Websites",
    keywords: ["website development services", "freelance website developer India", "business website design", "WordPress website developer", "custom website development", "landing page developer"],
    about: [
      "A business website is often the first impression a customer gets, so it has to load fast, look trustworthy on a phone and make the next step obvious. As a freelance website developer in India, I design and build business websites, landing pages and portfolios that do exactly that, on WordPress with Elementor Pro when you want to edit everything yourself, or as a custom Next.js site when speed and flexibility matter most.",
      "Every website includes responsive design, on-page SEO, schema markup, Google Analytics and Search Console setup, and speed optimization before launch. I set up contact forms and WhatsApp links so visitors can ask about your services from their phones.",
    ],
    headline: "A business website your customers can use",
    intro:
      "I build landing pages and business websites in WordPress or Next.js. For a quote, tell me which pages you need, whether the copy is ready and what visitors should be able to do.",
    outcomes: [
      { title: "Built to convert", body: "Clear messaging, strong calls to action, WhatsApp and enquiry forms placed where visitors actually decide." },
      { title: "Easy to manage", body: "Edit text, images and pages yourself. No developer needed for everyday updates." },
      { title: "Fast & findable", body: "Speed-optimised from day one with on-page SEO, schema and sitemaps already in place." },
    ],
    deliverables: [
      "UI/UX design, or pixel-perfect build from your Figma",
      "Fully responsive on mobile, tablet and desktop",
      "WordPress (Elementor Pro) or custom Next.js build",
      "Contact forms, WhatsApp chat and lead capture",
      "On-page SEO, schema markup and XML sitemap",
      "Speed optimization, caching and image compression",
      "Google Analytics & Search Console setup",
      "Walkthrough video so you can update content",
    ],
    idealFor: ["Small businesses & startups", "Clinics, real estate & services", "Coaches & personal brands", "Agencies needing a dev partner"],
    tech: ["WordPress", "Elementor Pro", "Next.js", "React", "Tailwind CSS", "Figma"],
    workCategories: ["Custom Websites", "WordPress"],
    billing: "Project",
    faqs: [
      {
        q: "What affects the cost of a business website?",
        a: "A five-page site using one layout takes less work than five individually designed pages. A booking system, multilingual content or a migration also changes the scope. A rough page list is enough to start the conversation.",
      },
      {
        q: "Should I choose WordPress or a custom-coded website?",
        a: "WordPress is ideal if you want to edit pages yourself and use plugins. A custom Next.js site is best when you need maximum speed, unique interactions or app-like features. I'll recommend the right one after understanding your goals.",
      },
      {
        q: "Do you design the website as well?",
        a: "Yes. I can design the UI around your brand, or convert your designer's Figma file into a pixel-perfect, responsive website.",
      },
      {
        q: "How long does a website take?",
        a: "A landing page usually takes a few days; a 5 to 10 page business website typically takes 2 to 4 weeks depending on content and revisions. You'll get a clear timeline before we start.",
      },
    ],
  },
  {
    slug: "ecommerce-website-development",
    icon: "cart",
    title: "E-commerce Website",
    short: "WooCommerce and custom online stores with payments, shipping and product pages that sell.",
    seoTitle: "WooCommerce & Custom E-commerce Development in India",
    metaDescription:
      "Launch a fast, secure WooCommerce store with Razorpay, Stripe or COD payments, shipping and GST, and product pages built to convert. Get a free quote.",
    h1: "E-commerce Website Development: WooCommerce & Custom Online Stores",
    keywords: ["ecommerce website development", "WooCommerce developer India", "online store development", "ecommerce website developer", "WooCommerce website design", "Razorpay integration"],
    about: [
      "An e-commerce website has one job: make buying easy. I build WooCommerce and custom online stores with a clean product catalogue, trusted payment gateways like Razorpay, Stripe, PayPal and Cash on Delivery, accurate shipping and GST rules, and product pages designed around how your customers shop on mobile.",
      "With WooCommerce you own your store outright, with no monthly platform fees and full control over your data. Every store is speed-optimized, tracked with GA4 and Meta Pixel, and handed over with training so you can manage products, orders and offers yourself.",
    ],
    headline: "An online store that's easy to buy from",
    intro:
      "I build WooCommerce and custom stores with product pages, payments and shipping. For a quote, share your approximate product count, delivery regions and preferred payment methods.",
    outcomes: [
      { title: "Smooth checkout", body: "Fewer steps, trusted payment options and mobile-first layouts that reduce cart abandonment." },
      { title: "You own everything", body: "No monthly platform fees with WooCommerce. Your store, your data, your hosting." },
      { title: "Ready to scale", body: "Clean structure for hundreds of products, variations, coupons and future integrations." },
    ],
    deliverables: [
      "Store design and conversion-focused product pages",
      "Product catalogue, categories, variations and filters",
      "Payment gateways: Razorpay, Stripe, PayPal, COD",
      "Shipping zones, taxes/GST and order notifications",
      "Coupons, offers and abandoned-cart setup",
      "Meta Pixel, GA4 e-commerce tracking",
      "Speed optimization for product & category pages",
      "Training on orders, products and inventory",
    ],
    idealFor: ["D2C brands", "Handicraft & fashion sellers", "Supplement & wellness stores", "Businesses moving offline sales online"],
    tech: ["WooCommerce", "WordPress", "Razorpay", "Stripe", "Next.js", "GA4"],
    workCategories: ["WooCommerce", "Shopify"],
    billing: "Project",
    faqs: [
      {
        q: "What should I include in a WooCommerce quote request?",
        a: "A store with twenty simple products is different from one with twenty products in several sizes and colours. Mention variants, shipping rules, cash on delivery and any existing orders you need to migrate. Please leave customer records out of the enquiry.",
      },
      {
        q: "WooCommerce or Shopify: which is better for me?",
        a: "Shopify is quicker to launch and fully managed, with a monthly fee. WooCommerce gives you full ownership and flexibility with no platform fee, but needs hosting and maintenance. I build on both and will suggest the best fit for your budget and plans.",
      },
      {
        q: "Which payment gateways can you integrate?",
        a: "Razorpay, PayU, Cashfree, Stripe, PayPal and Cash on Delivery are the most common. I can set up any gateway that supports your platform.",
      },
      {
        q: "Can you migrate my existing store?",
        a: "Yes. I can move products, categories, customers and orders. When product URLs change, I map the old addresses to the new pages with redirects.",
      },
    ],
  },
  {
    slug: "shopify-store-development",
    icon: "bag",
    title: "Shopify Store",
    short: "Shopify setup, theme customisation and custom sections that make your brand stand out.",
    seoTitle: "Shopify Developer for Hire in India | Store Setup",
    metaDescription:
      "Hire a freelance Shopify developer for store setup, theme customization, custom Liquid sections, apps and speed optimization. Launch a store that sells.",
    h1: "Shopify Store Development by a Freelance Shopify Developer",
    keywords: ["Shopify developer India", "hire Shopify developer", "Shopify store setup", "Shopify theme customization", "Shopify expert", "custom Shopify sections"],
    about: [
      "Shopify is the fastest way to start selling online, but most stores look like the theme they started from. As a freelance Shopify developer I customise Online Store 2.0 themes, build custom Liquid sections and metafields, and set up payments, shipping, taxes and apps, so your store looks like your brand and feels premium.",
      "I've built and redesigned Shopify stores for fashion, handloom, jewellery and wellness brands. Every store is tuned for speed, with heavy apps replaced by lightweight code where possible, because a faster store converts more visitors into customers.",
    ],
    headline: "Shopify setup and theme upgrades",
    intro:
      "Launching a store? I set up your Shopify theme, payments and shipping. For an existing store, send a public page link and describe the change you need, from a new Liquid section to a faster product page.",
    outcomes: [
      { title: "Launch faster", body: "A complete, ready-to-sell store with products, collections, policies and payments all configured." },
      { title: "Stand out", body: "Custom sections and layouts built in Liquid, not stacked apps that slow your store down." },
      { title: "Sell more", body: "Product pages, upsells and trust elements designed around how your customers buy." },
    ],
    deliverables: [
      "Store setup: products, collections, menus and policies",
      "Theme customisation (Dawn and premium themes)",
      "Custom Liquid sections and metafields",
      "Payments, shipping, taxes and domain setup",
      "App selection and setup without the bloat",
      "Product page, cart and upsell optimization",
      "Speed optimization and app clean-up",
      "Store handover and training",
    ],
    idealFor: ["New D2C brands", "Fashion & lifestyle labels", "Jewellery & gift stores", "Brands outgrowing a basic theme"],
    tech: ["Shopify", "Liquid", "Online Store 2.0", "Metafields", "JavaScript", "Shopify Apps"],
    workCategories: ["Shopify"],
    billing: "Project",
    faqs: [
      {
        q: "Do I need a new Shopify theme for a different product page?",
        a: "Often you can keep your current theme. For example, a size guide or a product comparison block can be a custom section. Share the public product page and an example of the layout you want so I can assess the work.",
      },
      {
        q: "Can you customise my existing Shopify theme?",
        a: "Yes. I can modify any Online Store 2.0 theme or build custom sections in Liquid so you get exactly the layout you want.",
      },
      {
        q: "Will too many apps slow my store down?",
        a: "Often, yes. I audit installed apps, remove what isn't needed and replace heavy apps with lightweight custom code where it makes sense.",
      },
      {
        q: "Do you help after the store goes live?",
        a: "Yes. I offer monthly store management for product uploads, banners, campaigns and ongoing improvements.",
      },
    ],
  },
  {
    slug: "web-app-development",
    icon: "app",
    title: "Web Apps & Dashboards",
    short: "SaaS products, admin panels and internal tools built with React, Next.js and Supabase.",
    seoTitle: "Next.js & React Web App Developer | SaaS & Dashboards",
    metaDescription:
      "Custom web apps, SaaS MVPs, admin dashboards and internal tools built with React, Next.js, TypeScript and Supabase, with secure auth, roles and fast deploys.",
    h1: "Web App, SaaS & Dashboard Development with React & Next.js",
    keywords: ["Next.js developer India", "React developer for hire", "SaaS MVP development", "custom dashboard development", "web application development", "Supabase developer"],
    about: [
      "When spreadsheets and off-the-shelf tools stop working, a custom web application can run your process exactly the way your team works. I build SaaS MVPs, admin panels, client portals and internal dashboards with React, Next.js and TypeScript on the frontend and Supabase with PostgreSQL for authentication, data and row-level security.",
      "Apps are deployed on Vercel straight from GitHub, so every change ships safely and quickly. You own the code, the database and the accounts from day one, and I can keep improving the product with you on a monthly plan.",
    ],
    headline: "Custom software for the way your business actually works",
    intro:
      "When off-the-shelf tools don't fit, I build web applications from scratch: SaaS MVPs, admin dashboards, client portals and internal tools with secure authentication, role-based access and clean, fast interfaces.",
    outcomes: [
      { title: "Replace spreadsheets", body: "Turn scattered sheets and manual steps into one reliable system your team actually uses." },
      { title: "Secure by design", body: "Authentication, roles and row-level security so every user sees only what they should." },
      { title: "Ship an MVP fast", body: "A focused first version you can put in front of users, then iterate on real feedback." },
    ],
    deliverables: [
      "Product scoping and feature planning",
      "UI design and component system",
      "React / Next.js frontend in TypeScript",
      "Supabase / PostgreSQL database and auth",
      "Role-based access and admin panels",
      "Dashboards, charts and data exports",
      "Email, Slack and webhook notifications",
      "Deployment on Vercel with CI from GitHub",
    ],
    idealFor: ["Startups building an MVP", "Agencies needing internal tools", "Teams replacing spreadsheets", "Founders with a SaaS idea"],
    tech: ["Next.js", "React", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    workCategories: ["SaaS & Web Apps"],
    billing: "Project or monthly",
    faqs: [
      {
        q: "Can you build an MVP for my SaaS idea?",
        a: "Yes. We'll define the smallest version that proves the idea, I'll build it with production-grade foundations, and we can keep improving it on a monthly plan.",
      },
      {
        q: "Who owns the code?",
        a: "You do. The code lives in your GitHub, the app runs on your Vercel and Supabase accounts, and you get full access from day one.",
      },
      {
        q: "Can you work on an existing React or Next.js project?",
        a: "Yes. I can pick up an existing codebase, fix issues, add features or improve performance.",
      },
    ],
  },
  {
    slug: "website-speed-optimization",
    icon: "bolt",
    title: "Speed Optimization",
    short: "Make slow websites super-fast, with better Core Web Vitals, PageSpeed scores and conversions.",
    seoTitle: "Website Speed Optimization Service | Core Web Vitals",
    metaDescription:
      "Slow website? Get expert speed optimization for WordPress, WooCommerce and Shopify. Fix Core Web Vitals, boost PageSpeed scores and lift conversions.",
    h1: "Website Speed Optimization: Core Web Vitals & PageSpeed Fixes",
    keywords: ["website speed optimization", "Core Web Vitals optimization", "PageSpeed Insights optimization", "WordPress speed optimization", "Shopify speed optimization", "improve website loading speed"],
    about: [
      "Website speed directly affects how many visitors stay, buy and enquire, and Core Web Vitals are part of how Google ranks pages. I've optimized load times across a portfolio of 100+ production websites, so I know where the real bottlenecks hide: oversized images, render-blocking scripts, page-builder bloat, too many plugins or apps, and weak caching.",
      "Speed optimization starts with a full audit of LCP, INP and CLS, followed by fixes at every layer: images, code, caching with LiteSpeed, WP Rocket or Nginx, and a Cloudflare CDN. You get a before-and-after PageSpeed report showing exactly what changed.",
    ],
    headline: "Find out what slows down your website",
    intro:
      "Send the public URL of a slow page and tell me what feels sluggish on mobile. I check images, scripts and caching, then show what changed in a before-and-after report.",
    outcomes: [
      { title: "Faster load times", body: "Smaller images and fewer blocking scripts help key content appear sooner on mobile." },
      { title: "Better rankings", body: "Core Web Vitals are a Google ranking signal, so green scores help you compete." },
      { title: "More conversions", body: "Faster pages keep shoppers and leads moving instead of bouncing back to search." },
    ],
    deliverables: [
      "Full PageSpeed & Core Web Vitals audit",
      "Image compression and WebP/AVIF conversion",
      "Lazy loading and critical CSS",
      "Script, plugin and app clean-up",
      "Caching setup with LiteSpeed, WP Rocket or Nginx",
      "CDN setup with Cloudflare",
      "Database and server-level tuning",
      "Before/after report with scores",
    ],
    idealFor: ["Sites failing Core Web Vitals", "Slow WooCommerce & Shopify stores", "Sites running on heavy page builders", "Businesses paying for ads"],
    tech: ["PageSpeed Insights", "LiteSpeed Cache", "WP Rocket", "Cloudflare", "Nginx", "WebP / AVIF"],
    workCategories: ["WordPress", "WooCommerce", "Shopify"],
    billing: "Project",
    faqs: [
      {
        q: "What should I send for a speed assessment?",
        a: "Start with a public page link. If the issue only happens on a phone or after a particular action, describe the device and the steps. A PageSpeed report is optional. Please keep passwords and admin links out of the form.",
      },
      {
        q: "Can you guarantee a 100 PageSpeed score?",
        a: "No honest developer can guarantee a perfect score, because it depends on your hosting, theme and third-party scripts. I target green Core Web Vitals and a 90+ mobile score, and you'll see real before-and-after numbers.",
      },
      {
        q: "Will speed optimization break my website?",
        a: "I work on a staging copy or with full backups first, test every page after changes, and only then apply them to the live site.",
      },
      {
        q: "Do you optimise Shopify stores too?",
        a: "Yes. For Shopify the biggest wins usually come from app clean-up, image optimization and theme code improvements.",
      },
    ],
  },
  {
    slug: "seo-services",
    icon: "seo",
    title: "SEO",
    short: "Technical, on-page and local SEO that helps the right customers find you on Google.",
    seoTitle: "SEO Services by a Freelance SEO Expert in India",
    metaDescription:
      "Freelance SEO services in India: technical SEO audits, on-page optimization, schema markup, local SEO and Search Console fixes that grow organic traffic.",
    h1: "SEO Services: Technical, On-Page & Local SEO",
    keywords: ["SEO services India", "freelance SEO expert", "technical SEO audit", "on-page SEO services", "local SEO services", "SEO for small business"],
    about: [
      "Good SEO starts with a website Google can crawl, understand and trust. Because I'm a developer, I fix technical SEO at the code level: indexing errors, site structure, redirects, Core Web Vitals and structured data, instead of just changing plugin settings.",
      "On top of that foundation I handle keyword research, on-page optimization of titles, headings and content, schema markup for your business, products and FAQs, and local SEO with Google Business Profile. Monthly plans include a clear report on rankings, traffic and the work completed.",
    ],
    headline: "Get found by people already searching for you",
    intro:
      "Most SEO problems are technical: slow pages, indexing errors, missing schema and poor structure. As a developer, I fix the foundation properly, then optimise your pages and local presence so Google understands exactly what you offer and who you serve.",
    outcomes: [
      { title: "A solid technical base", body: "Crawling, indexing, site structure and speed fixed at the code level, not just in plugin settings." },
      { title: "Pages that rank", body: "Keyword-mapped titles, headings and content structure for every important page." },
      { title: "Clear reporting", body: "Simple monthly updates on rankings, traffic and what was done, without jargon." },
    ],
    deliverables: [
      "Technical SEO audit and fixes",
      "Keyword research and page mapping",
      "On-page optimization of titles, meta, headings and links",
      "Schema markup for business, product, FAQ and article",
      "Google Search Console & GA4 setup",
      "Local SEO and Google Business Profile",
      "Indexing, redirects and 404 clean-up",
      "Monthly performance report",
    ],
    idealFor: ["Local service businesses", "E-commerce stores", "New websites with no traffic", "Sites that lost rankings after a redesign"],
    tech: ["Google Search Console", "GA4", "Schema.org", "Ahrefs / Semrush", "Rank Math / Yoast", "Screaming Frog"],
    workCategories: ["WordPress", "WooCommerce", "Shopify", "Custom Websites"],
    billing: "Project or monthly",
    faqs: [
      {
        q: "How long does SEO take to show results?",
        a: "Technical fixes can show impact within weeks, but competitive rankings usually take 3 to 6 months of consistent work. Anyone promising #1 in a week isn't being honest.",
      },
      {
        q: "Do you offer one-time SEO or monthly plans?",
        a: "Both. A one-time technical SEO setup suits new sites; a monthly plan suits businesses that want steady growth and ongoing optimization.",
      },
      {
        q: "Can you do SEO on a site you didn't build?",
        a: "Yes, on WordPress, WooCommerce, Shopify or custom sites. I start with an audit so we know exactly what to fix first.",
      },
    ],
  },
  {
    slug: "website-maintenance",
    icon: "shield",
    title: "Website Maintenance",
    short: "Updates, backups, security, fixes and hosting, so your website never becomes a worry.",
    seoTitle: "Website Maintenance Services | WordPress Care Plans",
    metaDescription:
      "Monthly website maintenance for WordPress and WooCommerce: updates, backups, security and uptime monitoring, bug fixes, content edits and hosting care.",
    h1: "Website Maintenance Services: Updates, Backups & Security",
    keywords: ["website maintenance services", "WordPress maintenance India", "website support plan", "WordPress security", "website backup service", "website care plan"],
    about: [
      "A website needs regular care to stay fast, secure and working. My monthly maintenance plans cover WordPress core, theme and plugin updates, scheduled backups, uptime and security monitoring, malware scans and the small fixes and content changes every business needs.",
      "I currently look after a portfolio of 100+ production websites, so maintenance is a process, not an afterthought. Hosting, domain and SSL management are available too, and you get a short monthly report so you always know your site is in good shape.",
    ],
    headline: "Your website, looked after every month",
    intro:
      "Websites break quietly: an outdated plugin, an expired SSL, a hacked page you hear about from a customer. With a monthly care plan, I keep your site updated, backed up, secure and fast, and handle your change requests so you can focus on the business.",
    outcomes: [
      { title: "Peace of mind", body: "Regular backups and monitoring mean problems are caught early and fixed fast." },
      { title: "Always secure", body: "Core, theme and plugin updates applied safely, with security hardening and malware checks." },
      { title: "A developer on call", body: "Content updates and small fixes handled quickly, with no hunting for help when something breaks." },
    ],
    deliverables: [
      "WordPress core, theme and plugin updates",
      "Daily/weekly backups with easy restore",
      "Uptime and security monitoring",
      "Malware scans and clean-up",
      "Bug fixes and small content changes",
      "Speed and broken-link checks",
      "Hosting, domain and SSL management",
      "Monthly maintenance report",
    ],
    idealFor: ["Business owners without a tech team", "Agencies with many client sites", "Busy WooCommerce stores", "Sites on outdated plugins"],
    tech: ["WordPress", "WooCommerce", "RunCloud", "Cloudflare", "Hostinger", "Uptime monitoring"],
    workCategories: ["WordPress", "WooCommerce"],
    billing: "Monthly",
    faqs: [
      {
        q: "What does a monthly maintenance plan include?",
        a: "Updates, backups, monitoring, security checks, a set amount of support time for fixes and content changes, and a short monthly report.",
      },
      {
        q: "Can you also host my website?",
        a: "Yes. I can set up and manage reliable hosting for your site, including domain, SSL and email configuration.",
      },
      {
        q: "My site was hacked. Can you help?",
        a: "Yes. I'll clean the malware, restore from a safe backup where possible, patch the cause and harden the site to prevent it happening again.",
      },
    ],
  },
  {
    slug: "shopify-woocommerce-store-management",
    icon: "store",
    title: "Store Management",
    short: "Ongoing Shopify & WooCommerce management: products, campaigns, apps and fixes, handled monthly.",
    seoTitle: "Shopify & WooCommerce Store Management Services",
    metaDescription:
      "Monthly Shopify and WooCommerce store management: product uploads, collections, sale banners, discount setup, app fixes and store health checks.",
    h1: "Shopify & WooCommerce Store Management Services",
    keywords: ["Shopify store management", "WooCommerce store management", "ecommerce store management services", "Shopify virtual assistant", "product upload services", "Shopify maintenance"],
    about: [
      "Running an online store means a constant stream of small backend tasks: new products, price changes, festive sale banners, discount codes, broken apps. With monthly store management, I handle the day-to-day of your Shopify or WooCommerce store so campaigns go live on time and the store keeps performing.",
      "Send tasks over WhatsApp or email and get a clear update when each is done. Plans include product and collection updates, campaign setup, app troubleshooting, order-flow checks and ongoing speed and SEO upkeep.",
    ],
    headline: "Run your store without running the backend",
    intro:
      "Product launches, festive sales, new banners, broken apps: running an online store means constant small tasks. I manage the day-to-day of your Shopify or WooCommerce store on a monthly plan, so updates go live on time and the store keeps performing.",
    outcomes: [
      { title: "Always up to date", body: "New products, prices, collections and offers live exactly when you need them." },
      { title: "Campaigns on time", body: "Sale banners, discount codes and landing sections ready before the campaign starts." },
      { title: "Fewer headaches", body: "App issues, checkout problems and layout bugs fixed by someone who knows your store." },
    ],
    deliverables: [
      "Product uploads, variants and pricing updates",
      "Collections, categories and navigation",
      "Homepage banners and seasonal campaigns",
      "Discount codes and sale setup",
      "App management and troubleshooting",
      "Inventory and order-flow checks",
      "Store speed and SEO upkeep",
      "Monthly store health report",
    ],
    idealFor: ["Growing D2C brands", "Store owners short on time", "Brands running frequent sales", "Teams without an in-house developer"],
    tech: ["Shopify", "WooCommerce", "Shopify Apps", "Google Merchant Center", "Meta Commerce", "GA4"],
    workCategories: ["Shopify", "WooCommerce"],
    billing: "Monthly",
    faqs: [
      {
        q: "Do you manage both Shopify and WooCommerce?",
        a: "Yes. I've built and managed stores on both platforms and can take over an existing store at any stage.",
      },
      {
        q: "How do I send you tasks?",
        a: "Over WhatsApp or email, whichever is easiest. Tasks are tracked and you get a clear update when each one is done.",
      },
      {
        q: "Is there a minimum commitment?",
        a: "Monthly plans run month to month. Most clients stay because it saves them hours every week.",
      },
    ],
  },
  {
    slug: "ai-automation-services",
    icon: "spark",
    title: "AI & Automation Tools",
    short: "Custom tools, AI integrations and workflow automations that save your team hours every week.",
    seoTitle: "AI & Automation Services | Custom Tools & Chatbots",
    metaDescription:
      "Custom AI integrations, website chatbots, internal tools and workflow automation (forms, CRM, Slack, Sheets, email) that save your team hours every week.",
    h1: "AI & Automation Services: Custom Tools, Chatbots & Workflows",
    keywords: ["AI automation services", "business process automation", "AI chatbot for website", "workflow automation developer", "Zapier Make n8n expert", "OpenAI API integration"],
    about: [
      "Repetitive work like copying data between tools, sending the same updates and answering the same questions is exactly what software should do for you. I build workflow automations that connect your website forms, CRM, Google Sheets, Slack, email and WhatsApp, plus custom internal tools when off-the-shelf options don't fit.",
      "Where AI genuinely helps, I integrate it through the OpenAI and Claude APIs: website chat assistants, content helpers and smart search. Keys stay on the server, only the data each feature needs is sent, and everything is documented for your team.",
    ],
    headline: "Let software do the repetitive work",
    intro:
      "If your team copies data between tools, sends the same updates by hand or answers the same questions every day, it can be automated. I build custom internal tools, AI-powered features and integrations that connect your website, forms, CRM, Slack and spreadsheets.",
    outcomes: [
      { title: "Hours saved weekly", body: "Manual, repetitive steps replaced by reliable automations that run on their own." },
      { title: "AI where it helps", body: "Practical AI features like content helpers, smart search and chat assistants. No gimmicks." },
      { title: "Tools that fit", body: "Built around your exact workflow instead of forcing your team into generic software." },
    ],
    deliverables: [
      "Workflow audit to find what to automate",
      "Form → CRM / Sheets / email automations",
      "Slack and WhatsApp notifications",
      "AI chat assistants for your website",
      "AI integrations with OpenAI / Claude APIs",
      "Custom internal tools and dashboards",
      "Zapier, Make or n8n workflows",
      "Documentation and team handover",
    ],
    idealFor: ["Agencies with repetitive tasks", "Teams living in spreadsheets", "Businesses with high enquiry volume", "Founders exploring AI features"],
    tech: ["Next.js", "Node.js", "OpenAI API", "Claude API", "Slack API", "Zapier / Make / n8n", "Supabase"],
    workCategories: ["SaaS & Web Apps"],
    billing: "Project or monthly",
    faqs: [
      {
        q: "What kind of tasks can be automated?",
        a: "Lead routing, notifications, reports, data entry between tools, content workflows, screenshots and audits. If it follows a pattern, it can usually be automated.",
      },
      {
        q: "Do I need technical knowledge to use the tools?",
        a: "No. Everything is built with a simple interface or runs in the background, and you get clear documentation.",
      },
      {
        q: "Is my data safe with AI tools?",
        a: "Yes. I use official APIs, keep keys on the server, and only send the data each feature actually needs.",
      },
    ],
  },
];

export const serviceBySlug = (slug: string) => services.find((s) => s.slug === slug);

/* ─────────────────────────────── WORK ─────────────────────────────── */


export type CaseStudy = {
  slug: string;
  title: string;
  category: WorkCategory;
  kind: string;
  year: string;
  summary: string;
  challenge: string;
  solution: string;
  features: string[];
  result: string;
  stack: string[];
  live?: string;
  note?: string;
  art: "pageframe" | "panel" | "agency" | "wfh";
  accent: string;
  services: string[];
};

export const caseStudies: CaseStudy[] = [
  {
    slug: "pageframe",
    title: "PageFrame",
    category: "SaaS & Web Apps",
    kind: "SaaS tool · Automation",
    year: "2026",
    summary: "A free website screenshot platform. Paste a URL, pick devices and get full-page captures in one click.",
    challenge:
      "A web team was capturing full-page screenshots of dozens of websites by hand, on desktop, tablet and mobile, for every key page. It was slow, inconsistent and ate hours that should have gone into real work.",
    solution:
      "I designed and built PageFrame, a public web app where anyone can enter a URL, choose devices and download full-page captures. No sign-up and no payments, just a fast, focused tool deployed on Vercel.",
    features: ["Full-page captures for desktop, tablet and mobile", "One-click multi-device workflow", "No account needed, zero friction", "Deployed on Vercel's edge network"],
    result: "The team now shares one link on Slack and captures in a click what used to take an afternoon of manual screenshots.",
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    live: "https://pageframe-lake.vercel.app/",
    art: "pageframe",
    accent: "#FF6B2C",
    services: ["web-app-development", "ai-automation-services"],
  },
  {
    slug: "bytevitals-panel",
    title: "ByteVitals Panel",
    category: "SaaS & Web Apps",
    kind: "Dashboard · Internal platform",
    year: "2026",
    summary: "A company operating system for a digital agency: services, pricing, team, clients, expenses and earnings in one place.",
    challenge:
      "A growing digital agency ran its services, pricing, team roles, clients, tools and finances across scattered spreadsheets. Nobody had one reliable view of how the business was doing.",
    solution:
      "I built a single company panel with Next.js and Supabase: structured records for services, clients and expenses, role-based views for founders and team, and dashboards that turn the data into clear earnings and cost insights.",
    features: ["Services & pricing catalogue", "Clients, team roles and founders", "Expense and tool tracking", "Earnings dashboards", "Supabase auth + PostgreSQL"],
    result: "The agency now works from one source of truth instead of a tangle of spreadsheets.",
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    note: "Private platform · demo on request",
    art: "panel",
    accent: "#9B8CFF",
    services: ["web-app-development"],
  },
  {
    slug: "bytevitals-website",
    title: "ByteVitals Website",
    category: "Custom Websites",
    kind: "Marketing website · Headless CMS",
    year: "2026",
    summary: "A fast, SEO-structured website for a web & e-commerce agency, with a blog the content team runs themselves.",
    challenge:
      "The agency needed a credible website to win international clients and white-label partners, plus a blog its SEO and content team could publish to without waiting on a developer.",
    solution:
      "I built a custom Next.js website with structured SEO on every page and connected Sanity as a headless CMS for the blog, replacing a separate WordPress blog subdomain with one fast, unified site.",
    features: ["Custom Next.js marketing site", "Sanity-powered blog", "Technical SEO and schema", "GitHub → Vercel deployments"],
    result: "One fast site for both sales pages and content, with publishing fully in the content team's hands.",
    stack: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS", "Vercel"],
    live: "https://www.bytevitals.com",
    art: "agency",
    accent: "#3DDC97",
    services: ["website-development", "seo-services"],
  },
  {
    slug: "wfh-request-manager",
    title: "WFH Request Manager",
    category: "SaaS & Web Apps",
    kind: "Workflow app · Internal tool",
    year: "2025",
    summary: "A work-from-home request and approval system for a ~20-person IT team, with Slack and email notifications.",
    challenge:
      "Work-from-home requests in a ~20-person IT team were handled over chat and memory, with no record, no clear approvals and managers missing requests.",
    solution:
      "I built a web app with separate portals for employees and approvers, a clear approval workflow, Slack and email notifications at every step, and row-level security so each person sees only their own data.",
    features: ["Role-based portals", "Approval workflow", "Slack + email notifications", "PostgreSQL row-level security"],
    result: "Every request is now tracked, approved in one place and visible to the right people instantly.",
    stack: ["Next.js", "Supabase", "PostgreSQL", "Slack API"],
    note: "Internal tool · walkthrough on request",
    art: "wfh",
    accent: "#4FB3FF",
    services: ["web-app-development", "ai-automation-services"],
  },
];

export const caseStudyBySlug = (slug: string) => caseStudies.find((c) => c.slug === slug);

export type ClientProject = {
  name: string;
  slug: string;
  url: string;
  category: WorkCategory;
  scope: string;
  industry?: string;
  region?: string;
};

const cp = (name: string, url: string, category: WorkCategory, scope: string, industry?: string, region?: string): ClientProject => ({
  name,
  slug: name.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, ""),
  url,
  category,
  scope,
  industry,
  region,
});

/**
 * Client sites. Add screenshots as /public/work/<slug>.jpg (1600×1000 works well —
 * PageFrame is perfect for this) and they replace the generated card art automatically.
 */
export const clientProjects: ClientProject[] = [
  cp("Sarayu Weaves", "https://sarayuweaves.com/", "Shopify", "Full store build", "Fashion & handloom"),
  cp("Dharaa by Smriti", "https://dharaabysmriti.com/", "Shopify", "Full store build", "Fashion"),
  cp("Aadvik Crystals", "https://www.aadvikcrystals.com/", "Shopify", "Full store build", "Crystals & wellness"),
  cp("NYK Clothing", "https://nykclothing.com/", "Shopify", "Redesign & features", "Fashion"),
  cp("Bee9 Nutraceuticals", "https://bee9.co.in/", "WooCommerce", "Full store build", "Health supplements"),
  cp("Toqri", "https://toqri.com/", "WooCommerce", "Full store build"),
  cp("Kalamkari Textile", "https://kalamkari.in/", "WooCommerce", "Full store build", "Textiles"),
  cp("Paula Frassinetti", "https://esepf.onyx-sites.io/", "Custom Websites", "Figma to website", "Education", "Portugal"),
  cp("Colégio da Paz", "https://colegiodapaz.onyx-sites.io/", "Custom Websites", "Figma to website", "Education", "Portugal"),
  cp("Mass For Awareness", "https://massforawareness.com/", "Custom Websites", "Figma to website", "Non-profit"),
  cp("Vote For Bihar", "https://voteforbihar.com/", "Custom Websites", "Figma to website", "Campaign"),
  cp("Birla Fertility & IVF", "https://birlafertility.com/", "WordPress", "Features & fixes", "Healthcare", "India"),
  cp("RANA Canada", "https://ranacanada.ca/", "WordPress", "Full website build", undefined, "Canada"),
  cp("Sanctuaire Exotique", "https://sanctuaire-exotique.com/", "WordPress", "Full website build", undefined, "UAE"),
  cp("Nebula Agency", "https://www.nebula-agency.com/", "WordPress", "Full website build", "Agency"),
  cp("Tripod Global", "https://tripodapac.com/", "WordPress", "Full website build"),
  cp("Meed Metals", "https://meedmetals.com/", "WordPress", "Full website build", "Manufacturing"),
  cp("Black Kite Technologies", "https://blackkitetechnologies.com/", "WordPress", "Full website build", "Technology"),
  cp("Digisigns", "https://digisigns.in/", "WordPress", "Full website build", "Digital signage"),
  cp("Digiqueue", "https://digiqueue.in/", "WordPress", "Full website build", "Queue management"),
  cp("Epitome Realtors", "https://epitomerealtors.com/", "WordPress", "Full website build", "Real estate"),
  cp("Replay Tattoo Studio", "https://replaytattoostudio.com/", "WordPress", "Full website build", "Tattoo studio"),
  cp("Welcoming Mindfulness", "https://welcomingmindfulness.com/", "WordPress", "Full website build", "Wellness"),
  cp("Kefilwe Tsela", "https://kefilwetsela.co.za/", "WordPress", "Custom features", undefined, "South Africa"),
  cp("Intra IT Solutions", "https://intraitsol.com/", "WordPress", "Full website build", "IT services"),
  cp("Pioneer Events", "https://pioneerevents.in/", "WordPress", "Full website build", "Events"),
  cp("TechSnitch", "https://www.techsnitch.co/", "WordPress", "Full website build", "Tech media"),
  cp("TheHomes", "https://thehomes.group/", "WordPress", "Full website build", "Real estate"),
  cp("Kidopazl Worksheets", "https://worksheet.kidopazl.com/", "WordPress", "Full website build", "Education"),
];


/* ───────────────────────────── ABOUT / MISC ───────────────────────────── */

export const about = {
  intro:
    "I'm Prince Gupta, a freelance web developer based in Noida (Delhi NCR), India. For 5+ years I've built websites, online stores and web apps for businesses in India, Canada, the UAE, Portugal and South Africa. You work directly with me, from the first call to launch and beyond.",
  story: [
    "I started in 2022 as an intern at a web agency and was shipping live client sites within weeks. Over the next few years I grew into a full stack developer and team lead, building 50+ websites there. The fastest went from brief to live in five hours.",
    "Since then I've worked across WordPress, WooCommerce, Shopify and modern React/Next.js, and today I also look after a portfolio of 100+ production websites: building, auditing, speeding up and keeping them healthy.",
    "That mix is what clients get: the speed and practicality of someone who has shipped a lot of real websites, and the engineering depth to build custom apps when a template won't do.",
  ],
};

export const whyMe = [
  { title: "Direct communication", body: "You talk to the developer building your project. No account managers, no lost messages." },
  { title: "Speed is built in", body: "Every site is tuned for Core Web Vitals and super-fast loading before it goes live." },
  { title: "SEO-ready from day one", body: "Clean structure, metadata, schema and sitemaps, not bolted on later." },
  { title: "Fair, clear pricing", body: "Fixed quotes for projects and simple monthly plans, with no agency overheads." },
  { title: "Support after launch", body: "Maintenance, fixes and improvements from the person who knows your code." },
  { title: "Any platform", body: "WordPress, WooCommerce, Shopify or custom Next.js. I'll recommend what fits, not what's easiest for me." },
];

export const comparison = {
  rows: [
    { label: "Who you talk to", me: "The developer, directly", agency: "An account manager" },
    { label: "Pricing", me: "No agency overheads", agency: "Overheads built into every quote" },
    { label: "Turnaround on changes", me: "Usually same or next day", agency: "Queued in a ticket system" },
    { label: "Post-launch support", me: "From the person who built it", agency: "Whoever is available" },
  ],
};

export const engagement = [
  {
    title: "Fixed-price project",
    body: "A clear scope, timeline and quote before we start. Best for new websites, stores, redesigns and apps.",
    points: ["Detailed quote & timeline", "Milestone-based payments", "Revisions included", "Launch support"],
  },
  {
    title: "Monthly care plan",
    body: "Ongoing help every month. Best for maintenance, store management, SEO and continuous improvements.",
    points: ["Priority support", "Set hours every month", "Monthly report", "Cancel anytime"],
    featured: true,
  },
  {
    title: "White-label for agencies",
    body: "Your agency, my development. I work quietly behind your brand on client websites and stores.",
    points: ["NDA-friendly", "Your process & tools", "Reliable turnaround", "Bulk / retainer pricing"],
  },
];

export const workflow = [
  { title: "Discovery call", body: "A free 20-minute call to understand your goals, audience and budget." },
  { title: "Proposal & quote", body: "A clear scope, timeline and fixed price, with no hidden costs." },
  { title: "Design & build", body: "Regular previews so you see progress and give feedback early." },
  { title: "Launch", body: "Testing, speed optimization, SEO setup and a smooth go-live." },
  { title: "Support", body: "Training, fixes and an optional monthly care plan." },
];

export const stack = {
  "Websites & stores": ["WordPress", "Elementor Pro", "WooCommerce", "Shopify", "Liquid", "ACF"],
  "Web apps": ["React", "Next.js", "TypeScript", "Tailwind CSS", "shadcn/ui", "Node.js", "Supabase", "PostgreSQL"],
  "Speed, SEO & ops": ["PageSpeed / CWV", "Cloudflare", "LiteSpeed", "WP Rocket", "RunCloud", "Search Console", "GA4", "Vercel"],
};

export const experience = [
  {
    company: "Freelance",
    role: "Freelance Web Developer",
    period: "Alongside full-time roles",
    body: "Websites, Shopify and WooCommerce stores, speed optimization, SEO and web apps for clients and agencies worldwide.",
  },
  {
    company: "BrightRays",
    role: "Developer",
    period: "Oct 2025 to Present",
    body: "Figma-to-production builds, internal tools for auditing, Slack notifications and activity logging, and pre-launch audits across a 100+ site portfolio.",
  },
  {
    company: "Binmark IT Consultancy",
    role: "Full Stack Developer & Team Lead",
    period: "2022 to Sep 2025",
    body: "Grew from intern to full stack developer and team lead. Built 50+ client websites and stores across WordPress, Shopify and React. The fastest went live in five hours.",
  },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "Chandigarh University", period: "2020 to 2022" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "Invertis University", period: "2017 to 2020" },
];

/**
 * Real client testimonials only. Add entries like:
 * { quote: "…", name: "Client Name", role: "Founder, Brand" }
 * The section stays hidden while this list is empty.
 */
export const testimonials: { quote: string; name: string; role: string }[] = [];

export const homeFaqs = [
  {
    q: "Why hire a freelancer instead of an agency?",
    a: "You work directly with the developer building your project, so communication is faster, there are no agency overheads in your quote, and support comes from someone who knows your code.",
  },
  {
    q: "How much does a website cost?",
    a: "It depends on pages, features and platform. After a short call you'll get a fixed quote with no hidden costs. Landing pages and small business sites are very affordable; stores and web apps are scoped to your needs.",
  },
  {
    q: "Do you work with clients outside India?",
    a: "Yes. I've delivered projects for clients in Canada, the UAE, Portugal and South Africa, working remotely with clear updates over email, WhatsApp or video calls.",
  },
  {
    q: "Will my website be fast and SEO-friendly?",
    a: "Yes. Speed optimization and on-page SEO setup are part of every build, not optional extras. I target green Core Web Vitals and a 90+ PageSpeed score.",
  },
  {
    q: "How do we get started?",
    a: "Send a message on WhatsApp or fill in the enquiry form with a few details about your project. I'll reply within 24 hours to set up a free discovery call.",
  },
];


/** Light projections for client components (keeps page copy out of the JS bundle). */
export const serviceLinks = services.map(({ slug, title, short, icon }) => ({ slug, title, short, icon }));
export const projectCards = caseStudies.map(({ slug, title, kind, year, summary, stack, live, accent }) => ({ slug, title, kind, year, summary, stack, live, accent }));
