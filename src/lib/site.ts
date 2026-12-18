/**
 * Single source of truth for all site content + SEO.
 * Edit text here — every section and the structured data read from this file.
 */

export const site = {
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://devoprince.com").replace(/\/$/, ""),
  name: "Prince Gupta",
  brand: "Devoprince",
  role: "Frontend & Full Stack Developer",
  title: "Prince Gupta — Frontend & Full Stack Developer | React, Next.js, TypeScript",
  description:
    "Prince Gupta is a frontend & full stack developer from India building fast, accessible web apps with React, Next.js and TypeScript. 4+ years, 100+ websites shipped.",
  keywords: [
    "Prince Gupta",
    "Devoprince",
    "frontend developer India",
    "React developer",
    "Next.js developer",
    "TypeScript developer",
    "full stack developer India",
    "freelance web developer India",
    "Supabase developer",
    "Tailwind CSS developer",
    "web developer Uttar Pradesh",
    "hire React developer",
  ],
  location: { city: "Hardoi", region: "Uttar Pradesh", country: "India", countryCode: "IN" },
  timezone: "Asia/Kolkata",
  email: "contact@devoprince.com",
  // Set to a URL (e.g. "/prince-gupta-resume.pdf" placed in /public) to show a Resume button.
  resume: "" as string,
  availability: "Open to frontend roles & select freelance work",
  socials: [
    { label: "GitHub", href: "https://github.com/princegupta1998", handle: "princegupta1998" },
    { label: "LinkedIn", href: "https://www.linkedin.com/in/prince-gupta-devoprince", handle: "prince-gupta-devoprince" },
    { label: "Instagram", href: "https://www.instagram.com/officialdevoprince", handle: "officialdevoprince" },
    { label: "WhatsApp", href: "https://wa.link/un9t2p", handle: "Chat on WhatsApp" },
  ],
};

export const nav = [
  { label: "Work", href: "#work" },
  { label: "About", href: "#about" },
  { label: "Services", href: "#services" },
  { label: "Experience", href: "#experience" },
  { label: "Contact", href: "#contact" },
];

export const heroRoles = ["web apps", "dashboards", "landing pages", "SaaS tools", "storefronts"];

export const about = {
  lead:
    "I'm Prince — a developer from Uttar Pradesh, India, who has spent four years turning designs into fast, real products. I've shipped 100+ websites for brands across India, Canada, the UAE, Portugal and South Africa. Today I build with React, Next.js and TypeScript: interfaces that load fast, read clearly and feel good to use.",
  points: [
    {
      title: "Performance first",
      body: "Core Web Vitals, caching and lean bundles aren't an afterthought — I've tuned load times across a 100+ site portfolio.",
    },
    {
      title: "Design that survives code",
      body: "Pixel-accurate Figma-to-production builds, with motion and micro-interactions that make an interface feel considered.",
    },
    {
      title: "Ships, then supports",
      body: "From discovery to deployment on Vercel — and the audits, fixes and iterations that keep a product healthy after launch.",
    },
  ],
};

export const stats = [
  { value: 4, suffix: "+", label: "Years building for the web" },
  { value: 100, suffix: "+", label: "Production websites shipped" },
  { value: 15, suffix: "+", label: "Technologies in daily use" },
  { value: 5, suffix: " hrs", label: "Fastest site, brief to live" },
];

export type Project = {
  slug: string;
  index: string;
  title: string;
  kind: string;
  year: string;
  summary: string;
  highlights: string[];
  stack: string[];
  live?: string;
  note?: string;
  art: "pageframe" | "panel" | "agency" | "wfh";
  accent: string;
};

export const projects: Project[] = [
  {
    slug: "pageframe",
    index: "01",
    title: "PageFrame",
    kind: "Web app · Developer tool",
    year: "2026",
    summary:
      "A free website screenshot platform. Paste a URL, pick devices, and get full-page captures for desktop, tablet and mobile in one click — built so a whole team could stop taking screenshots by hand.",
    highlights: ["Multi-device full-page capture", "No sign-up, zero friction", "Adopted by the team via Slack"],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    live: "https://pageframe-lake.vercel.app/",
    art: "pageframe",
    accent: "#FF6B2C",
  },
  {
    slug: "bytevitals-panel",
    index: "02",
    title: "ByteVitals Panel",
    kind: "SaaS dashboard · Internal platform",
    year: "2026",
    summary:
      "A company operating system for a digital agency: services and pricing, team roles, clients, expenses, tools and earnings dashboards — one source of truth that replaced a tangle of spreadsheets.",
    highlights: ["Role-based team & founder views", "Revenue & expense dashboards", "Supabase auth + Postgres"],
    stack: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Vercel"],
    note: "Private platform · demo on request",
    art: "panel",
    accent: "#9B8CFF",
  },
  {
    slug: "bytevitals-website",
    index: "03",
    title: "ByteVitals Website",
    kind: "Marketing site · Headless CMS",
    year: "2026",
    summary:
      "The public website for a web and e-commerce agency serving international clients. Fast static pages, structured SEO and a Sanity-powered blog the content team can run without a developer.",
    highlights: ["Sanity headless CMS blog", "Technical SEO baked in", "GitHub → Vercel CI deploys"],
    stack: ["Next.js", "TypeScript", "Sanity", "Tailwind CSS"],
    live: "https://www.bytevitals.com",
    art: "agency",
    accent: "#3DDC97",
  },
  {
    slug: "wfh-manager",
    index: "04",
    title: "WFH Request Manager",
    kind: "Workflow app · Internal tool",
    year: "2025",
    summary:
      "A work-from-home request system for a ~20-person IT team, with separate portals per role, approval workflows, Slack and email notifications, and row-level security on every table.",
    highlights: ["Role-based portals & approvals", "Slack + email notifications", "Postgres RLS policies"],
    stack: ["Next.js", "Supabase", "PostgreSQL", "Slack API"],
    note: "Internal tool · case study on request",
    art: "wfh",
    accent: "#4FB3FF",
  },
];

export const tools = [
  { title: "AuditLens", body: "Pre-launch auditing tool that flags dummy content, duplicates and hidden widgets across sites.", tag: "PHP · Tooling" },
  { title: "Smart Search", body: "Plugin-free, typo-tolerant site search deployed across dozens of production sites.", tag: "PHP · JS" },
  { title: "Slack Notifier", body: "Internal plugin that pushes site events and activity logs straight into team Slack channels.", tag: "PHP · Slack API" },
  { title: "Cache Purge Tool", body: "One-click purge across LiteSpeed, WP Rocket and Nginx cache layers for a whole portfolio.", tag: "PHP · DevOps" },
];

export type ClientSite = { name: string; url: string; type: "WordPress" | "Shopify" | "WooCommerce" | "Figma → Web"; scope: string; region?: string };

export const clientSites: ClientSite[] = [
  { name: "Nebula Agency", url: "https://www.nebula-agency.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Birla Fertility & IVF", url: "https://birlafertility.com/", type: "WordPress", scope: "Features & fixes", region: "India" },
  { name: "RANA Canada", url: "https://ranacanada.ca/", type: "WordPress", scope: "End-to-end build", region: "Canada" },
  { name: "Sanctuaire Exotique", url: "https://sanctuaire-exotique.com/", type: "WordPress", scope: "End-to-end build", region: "UAE" },
  { name: "Sarayu Weaves", url: "https://sarayuweaves.com/", type: "Shopify", scope: "End-to-end store" },
  { name: "Dharaa by Smriti", url: "https://dharaabysmriti.com/", type: "Shopify", scope: "End-to-end store" },
  { name: "Aadvik Crystals", url: "https://www.aadvikcrystals.com/", type: "Shopify", scope: "End-to-end store" },
  { name: "NYK Clothing", url: "https://nykclothing.com/", type: "Shopify", scope: "Redesign & features" },
  { name: "Paula Frassinetti", url: "https://esepf.onyx-sites.io/", type: "Figma → Web", scope: "Design to build", region: "Portugal" },
  { name: "Colégio da Paz", url: "https://colegiodapaz.onyx-sites.io/", type: "Figma → Web", scope: "Design to build", region: "Portugal" },
  { name: "Mass For Awareness", url: "https://massforawareness.com/", type: "Figma → Web", scope: "Design to build" },
  { name: "Vote For Bihar", url: "https://voteforbihar.com/", type: "Figma → Web", scope: "Design to build" },
  { name: "Bee9 Nutraceuticals", url: "https://bee9.co.in/", type: "WooCommerce", scope: "End-to-end store" },
  { name: "Toqri", url: "https://toqri.com/", type: "WooCommerce", scope: "End-to-end store" },
  { name: "Kalamkari Textile", url: "https://kalamkari.in/", type: "WooCommerce", scope: "End-to-end store" },
  { name: "Tripod Global", url: "https://tripodapac.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Meed Metals", url: "https://meedmetals.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Black Kite Technologies", url: "https://blackkitetechnologies.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Digisigns", url: "https://digisigns.in/", type: "WordPress", scope: "End-to-end build" },
  { name: "Digiqueue", url: "https://digiqueue.in/", type: "WordPress", scope: "End-to-end build" },
  { name: "Epitome Realtors", url: "https://epitomerealtors.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Replay Tattoo Studio", url: "https://replaytattoostudio.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Welcoming Mindfulness", url: "https://welcomingmindfulness.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Kefilwe Tsela", url: "https://kefilwetsela.co.za/", type: "WordPress", scope: "Custom features", region: "South Africa" },
  { name: "Intra IT Solutions", url: "https://intraitsol.com/", type: "WordPress", scope: "End-to-end build" },
  { name: "Pioneer Events", url: "https://pioneerevents.in/", type: "WordPress", scope: "End-to-end build" },
  { name: "TechSnitch", url: "https://www.techsnitch.co/", type: "WordPress", scope: "End-to-end build" },
  { name: "TheHomes", url: "https://thehomes.group/", type: "WordPress", scope: "End-to-end build" },
  { name: "Kidopazl Worksheets", url: "https://worksheet.kidopazl.com/", type: "WordPress", scope: "End-to-end build" },
];

export const services = [
  {
    n: "01",
    title: "Web apps & dashboards",
    body: "Production React and Next.js applications — SaaS tools, admin panels and internal platforms with auth, roles and real data on Supabase.",
    tags: ["React", "Next.js", "Supabase", "TypeScript"],
  },
  {
    n: "02",
    title: "Marketing sites & landing pages",
    body: "Figma to pixel-perfect, animated websites that score well on Lighthouse and are structured for search from day one.",
    tags: ["Next.js", "Tailwind CSS", "Motion", "SEO"],
  },
  {
    n: "03",
    title: "E-commerce storefronts",
    body: "Shopify and WooCommerce stores with custom sections, clean product pages and checkout flows that convert.",
    tags: ["Shopify", "WooCommerce", "Liquid", "UX"],
  },
  {
    n: "04",
    title: "Speed, SEO & audits",
    body: "Core Web Vitals fixes, caching strategy, technical SEO and pre-launch QA audits for sites that already exist.",
    tags: ["Core Web Vitals", "Caching", "Schema", "QA"],
  },
];

export const workflow = ["Discover", "Design", "Build", "Ship", "Support"];

export const stack = {
  Frontend: ["React", "Next.js", "TypeScript", "JavaScript", "Tailwind CSS", "shadcn/ui", "Motion", "Redux", "HTML5", "CSS3"],
  "Backend & Data": ["Node.js", "Express", "Supabase", "PostgreSQL", "MongoDB", "MySQL", "Firebase", "REST APIs"],
  "Platforms & Tools": ["Vercel", "AWS", "Git & GitHub", "Figma", "Postman", "Shopify", "WordPress", "NVDA (a11y)"],
};

export const experience = [
  {
    company: "BrightRays",
    role: "Developer",
    period: "Oct 2025 — Present",
    body: "Figma-to-production builds with custom PHP, JavaScript and CSS; internal tools for auditing, Slack notifications and activity logging; pre-launch audits across a 100+ site portfolio; AI-assisted development workflows.",
  },
  {
    company: "Binmark IT Consultancy",
    role: "Full Stack Developer",
    period: "Jul 2023 — Sep 2025",
    body: "Owned projects end to end across React, Shopify and WordPress, and led delivery teams on client builds for brands in India, Canada, the UAE and Europe.",
  },
  {
    company: "Binmark IT Consultancy",
    role: "Web Developer",
    period: "May 2022 — Jun 2023",
    body: "Built 50+ client websites — the fastest went from brief to live in five hours — with a focus on responsive layouts and performance.",
  },
  {
    company: "Binmark IT Consultancy",
    role: "Web Developer Intern",
    period: "Feb 2022 — Apr 2022",
    body: "Started in production from week one: theme customisation, landing pages and bug fixes on live client sites.",
  },
];

export const education = [
  { degree: "Master of Computer Applications (MCA)", school: "Chandigarh University", period: "2020 — 2022" },
  { degree: "Bachelor of Computer Applications (BCA)", school: "Invertis University", period: "2017 — 2020" },
];

export const faqs = [
  {
    q: "Who is Prince Gupta?",
    a: "Prince Gupta is a frontend and full stack developer based in Uttar Pradesh, India, with 4+ years of experience. He builds web apps, dashboards and marketing sites with React, Next.js and TypeScript, and has shipped 100+ production websites.",
  },
  {
    q: "Are you available for full-time roles or freelance projects?",
    a: "Yes. I'm open to frontend and full stack developer roles (remote or hybrid) and take on a limited number of freelance projects. Email contact@devoprince.com with a short brief.",
  },
  {
    q: "Which technologies do you specialise in?",
    a: "React, Next.js, TypeScript and Tailwind CSS on the frontend; Supabase, PostgreSQL and Node.js for data and APIs; and Vercel for deployment. I also have deep experience with Shopify and WooCommerce for e-commerce.",
  },
  {
    q: "Do you work with international clients?",
    a: "Yes. I've delivered websites for clients in Canada, the UAE, Portugal and South Africa, working remotely with async updates and overlapping hours in IST.",
  },
  {
    q: "How long does it take to build a website?",
    a: "It depends on scope. A landing page can ship within days; a multi-page site or web app usually takes a few weeks. You'll get a clear timeline after a short discovery call.",
  },
  {
    q: "Can you improve the speed and SEO of my existing website?",
    a: "Yes. I audit Core Web Vitals, caching, images, scripts and technical SEO (metadata, schema, sitemaps), then fix what's slowing the site down or holding back rankings.",
  },
];
