/**
 * Blog posts. Content is structured blocks (no MDX dependency) so pages stay static and fast.
 * Inline text supports **bold** and [link text](/path).
 */
export type Block =
  | { t: "p"; text: string }
  | { t: "h2"; text: string; id: string }
  | { t: "h3"; text: string }
  | { t: "ul"; items: string[] }
  | { t: "ol"; items: string[] }
  | { t: "table"; head: string[]; rows: string[][] }
  | { t: "note"; text: string };

export type Post = {
  slug: string;
  title: string;
  seoTitle: string;
  description: string;
  keywords: string[];
  category: string;
  published: string;
  updated: string;
  readMins: number;
  excerpt: string;
  /** service + location pages this post supports */
  related: { label: string; href: string }[];
  body: Block[];
};

export const posts: Post[] = [
  {
    slug: "website-cost-in-india",
    title: "How much does a website cost in India in 2027?",
    seoTitle: "Website Cost in India (2027): Real Prices Explained",
    description:
      "What a business website, online store or web app really costs in India in 2027, what drives the price, and the yearly costs most quotes leave out.",
    keywords: ["website cost in India", "website development cost India", "how much does a website cost", "ecommerce website cost India", "website price Noida"],
    category: "Pricing",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMins: 7,
    excerpt: "Real price ranges for business sites, stores and web apps, what changes the quote, and the yearly costs nobody mentions.",
    related: [
      { label: "Website Development", href: "/services/website-development" },
      { label: "Freelance Web Developer in Noida", href: "/freelance-web-developer-noida" },
    ],
    body: [
      { t: "p", text: "Ask five developers in India what a website costs and you'll hear five answers, from ₹5,000 to ₹5 lakh. Both can be honest. The price depends on what the website has to do, who builds it and what happens after launch. This guide breaks it down so you can budget properly and compare quotes fairly." },
      { t: "h2", id: "quick-answer", text: "The quick answer" },
      { t: "p", text: "These are typical ranges for work done by an experienced freelance developer. Agencies usually charge 1.5 to 3 times more for the same scope because of their overheads." },
      {
        t: "table",
        head: ["Type of website", "Typical one-time cost", "Timeline"],
        rows: [
          ["Landing page or 1 to 5 page business site", "₹15,000 to ₹40,000", "1 to 2 weeks"],
          ["Business website, 6 to 15 pages, blog, SEO setup", "₹30,000 to ₹80,000", "2 to 4 weeks"],
          ["Online store (Shopify or WooCommerce)", "₹40,000 to ₹1.5 lakh", "3 to 6 weeks"],
          ["Custom web app, dashboard or portal", "₹1.5 lakh and up", "6 weeks and up"],
        ],
      },
      { t: "note", text: "Very cheap quotes (₹5,000 to ₹10,000) usually mean a template with your logo dropped in, no SEO setup, no speed work and no support. That can be fine for a test, but it rarely brings in customers." },
      { t: "h2", id: "what-changes-price", text: "What actually changes the price" },
      { t: "h3", text: "1. Custom design or a template" },
      { t: "p", text: "A good premium template customised to your brand is the cheapest route. A design made from scratch in Figma, then built pixel by pixel, takes more hours but gives you a site that looks like nobody else's." },
      { t: "h3", text: "2. Number of page types, not just pages" },
      { t: "p", text: "Ten service pages that share one layout cost less than five pages that all look different. When you ask for a quote, list the types of page you need: home, service, about, blog post, product, contact." },
      { t: "h3", text: "3. Features and integrations" },
      { t: "p", text: "Payment gateways like Razorpay, booking systems, CRMs, WhatsApp integration, multi-language content, user logins and custom calculators all add development and testing time. Each one should be listed in the quote." },
      { t: "h3", text: "4. Content" },
      { t: "p", text: "If you provide text and photos, the price is lower. If the developer writes SEO copy or sources images, that is extra work and should be a separate line item." },
      { t: "h3", text: "5. Speed and SEO work" },
      { t: "p", text: "A site that loads in under two seconds and is set up properly for Google takes extra effort: image optimisation, caching, schema markup, meta tags and Search Console setup. It's the difference between a website that exists and one that brings enquiries. I include this in every build, because it's [what a website is for](/services/seo-services)." },
      { t: "h2", id: "yearly-costs", text: "The yearly costs most quotes leave out" },
      { t: "p", text: "The build is a one-time cost, but every website has running costs. Ask for these upfront so the second year doesn't surprise you." },
      {
        t: "table",
        head: ["Running cost", "Typical yearly cost"],
        rows: [
          ["Domain name (.com or .in)", "₹800 to ₹1,500"],
          ["Hosting for a business site", "₹2,000 to ₹10,000"],
          ["Shopify plan (if you sell on Shopify)", "From about ₹18,000 (Basic, yearly) + GST"],
          ["Premium plugins, theme or app licences", "₹0 to ₹15,000"],
          ["Maintenance: updates, backups, security, small changes", "₹12,000 to ₹60,000"],
        ],
      },
      { t: "p", text: "Maintenance is optional but sensible. WordPress sites need regular updates to stay secure, and Shopify stores need app and theme upkeep. A [monthly maintenance plan](/services/website-maintenance) is usually cheaper than fixing a hacked or broken site later." },
      { t: "h2", id: "freelancer-vs-agency", text: "Freelancer or agency: where the money goes" },
      { t: "p", text: "An agency quote pays for an office, a sales team, project managers and margin, on top of the developer's time. A freelancer's quote is mostly the actual work. The trade-off is that a freelancer has limited capacity, so for very large projects with many parallel workstreams, an agency can make sense." },
      { t: "p", text: "For most small and mid-size businesses, an experienced freelancer gives you the same quality, faster communication and a lower price. I wrote a separate guide on [how to choose a freelance web developer](/blog/how-to-hire-a-freelance-web-developer-in-india) without getting burned." },
      { t: "h2", id: "compare-quotes", text: "How to compare two quotes fairly" },
      {
        t: "ol",
        items: [
          "Check the scope is the same: number of page types, features, content and revisions.",
          "Ask what is included for speed and SEO, in writing.",
          "Ask who owns the domain, hosting, code and accounts. It should be you.",
          "Check the payment milestones. 30 to 50% upfront is normal, never 100%.",
          "Ask what support is included after launch, and what it costs after that.",
          "Open live websites they've built on your phone. Do they load fast?",
        ],
      },
      { t: "h2", id: "my-pricing", text: "How I price projects" },
      { t: "p", text: "Every project starts with a free call. Then you get a written scope and a fixed quote, paid in milestones, with speed and SEO setup included. Most business sites I build land under ₹40,000, stores and larger sites between ₹40,000 and ₹1.5 lakh, and custom apps above that. If you're in [Noida](/freelance-web-developer-noida) or anywhere in [Delhi NCR](/freelance-web-developer-delhi-ncr), we can also meet in person." },
    ],
  },
  {
    slug: "shopify-vs-woocommerce-india",
    title: "Shopify vs WooCommerce for Indian businesses",
    seoTitle: "Shopify vs WooCommerce in India: Which Should You Pick?",
    description:
      "An honest Shopify vs WooCommerce comparison for Indian brands: real costs, payment gateways, GST, speed, SEO and which one fits your business.",
    keywords: ["Shopify vs WooCommerce India", "best ecommerce platform India", "Shopify or WooCommerce", "Shopify developer Noida", "WooCommerce developer India"],
    category: "E-commerce",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMins: 8,
    excerpt: "Costs, payments, GST, speed and SEO compared for Indian stores, plus a simple way to decide.",
    related: [
      { label: "Shopify Store Development", href: "/services/shopify-store-development" },
      { label: "Shopify Developer in Noida", href: "/shopify-developer-noida" },
      { label: "E-commerce Website Development", href: "/services/ecommerce-website-development" },
    ],
    body: [
      { t: "p", text: "I build stores on both platforms, so I don't have a favourite. Shopify and WooCommerce are both excellent, but they suit different businesses. Here's how they compare for a store selling in India, and a simple way to choose." },
      { t: "h2", id: "short-answer", text: "The short answer" },
      {
        t: "ul",
        items: [
          "**Choose Shopify** if you want to start selling fast, don't want to manage hosting or updates, and sell physical products with a fairly standard checkout.",
          "**Choose WooCommerce** if you already run WordPress, need unusual product or pricing logic, want full control of your data and code, or want lower monthly platform costs.",
        ],
      },
      { t: "h2", id: "cost", text: "Cost: monthly fees vs hosting" },
      { t: "p", text: "Shopify is a subscription. In India the Basic plan is around ₹1,499 a month on yearly billing, with higher plans for larger stores, and 18% GST is added on top. Prices change, so check Shopify's India pricing page before you budget. Many stores also pay for a few apps, from free to a few thousand rupees a month each." },
      { t: "p", text: "WooCommerce itself is free. You pay for hosting (good hosting for a store is roughly ₹5,000 to ₹20,000 a year), your domain and any premium plugins. For a small store, WooCommerce usually costs less per year. As traffic grows, you'll need better hosting and more maintenance time." },
      {
        t: "table",
        head: ["", "Shopify", "WooCommerce"],
        rows: [
          ["Platform fee", "Monthly plan + GST", "Free"],
          ["Hosting", "Included", "You buy it"],
          ["Extra features", "Apps, often monthly", "Plugins, often yearly"],
          ["Updates and security", "Handled by Shopify", "Your job (or your developer's)"],
          ["Setup speed", "Fastest", "Fast with a good developer"],
        ],
      },
      { t: "h2", id: "payments", text: "Payments, COD and shipping in India" },
      { t: "p", text: "Both platforms work well with Indian payment gateways such as Razorpay, PayU and Cashfree, and both support cash on delivery. One detail to know: Shopify charges an extra transaction fee on lower plans when you use a third-party gateway, so factor that into your margins. WooCommerce charges nothing extra; you only pay your gateway's fee." },
      { t: "p", text: "Shipping aggregators like Shiprocket integrate with both. Shopify's integrations are usually plug-and-play, while WooCommerce gives you more control over custom shipping rules, for example pincode-based charges or different rates for heavy items." },
      { t: "h2", id: "gst", text: "GST and invoices" },
      { t: "p", text: "Both can show GST-inclusive prices and generate GST invoices, usually through an app on Shopify or a plugin on WooCommerce. If you have complex tax needs (B2B invoices with GSTIN, different rates per category), WooCommerce is easier to customise exactly." },
      { t: "h2", id: "speed", text: "Speed" },
      { t: "p", text: "Most Indian shoppers buy on mobile, often on patchy connections, so speed directly affects sales. Shopify gives you fast hosting and a global CDN out of the box, but stores often get slow from too many apps. WooCommerce speed depends on your hosting, theme and plugins; a well-built WooCommerce store is very fast, a careless one is very slow. In both cases, a [speed optimisation](/services/website-speed-optimization) pass usually pays for itself." },
      { t: "h2", id: "seo", text: "SEO" },
      { t: "p", text: "Both rank well when set up properly. WooCommerce, being WordPress, is stronger for content: blogs, guides and landing pages are easier to build and customise. Shopify covers the basics well but has some fixed URL structures. If content marketing is a big part of your plan, that's a point for WooCommerce." },
      { t: "h2", id: "control", text: "Control and ownership" },
      { t: "p", text: "With WooCommerce you own everything: code, data and hosting. You can move hosts anytime. With Shopify you rent the platform; it's reliable and well supported, but you work within its rules. Either way, make sure the store account, domain and payment accounts are in your name, not your developer's." },
      { t: "h2", id: "decide", text: "A simple way to decide" },
      {
        t: "ol",
        items: [
          "Do you already have a WordPress site with good traffic? Lean towards WooCommerce.",
          "Do you want zero technical upkeep and to launch in a few weeks? Lean towards Shopify.",
          "Do you need custom pricing, bookings, subscriptions with special rules or B2B features? WooCommerce gives you more freedom.",
          "Do you expect fast growth with flash sales and big traffic spikes? Shopify handles that without hosting worries.",
        ],
      },
      { t: "p", text: "Still not sure? Send me a few lines about what you sell and how you plan to grow. I'll recommend one honestly and quote for it. I build [Shopify stores](/services/shopify-store-development) and [WooCommerce stores](/services/ecommerce-website-development), and manage both [month to month](/services/shopify-woocommerce-store-management)." },
    ],
  },
  {
    slug: "why-is-my-wordpress-site-slow",
    title: "Why is my WordPress site slow? 9 causes and how to fix them",
    seoTitle: "Why Is My WordPress Site Slow? 9 Causes and Fixes",
    description:
      "The 9 most common reasons WordPress sites are slow, how to check each one in minutes, and the fixes that actually improve your PageSpeed score.",
    keywords: ["why is my WordPress site slow", "speed up WordPress", "WordPress speed optimization", "PageSpeed score WordPress", "WordPress developer Noida"],
    category: "Speed",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMins: 8,
    excerpt: "Heavy builders, plugins, images, hosting and more: how to find what's slowing you down and fix it.",
    related: [
      { label: "Website Speed Optimization", href: "/services/website-speed-optimization" },
      { label: "WordPress Developer in Noida", href: "/wordpress-developer-noida" },
      { label: "Website Maintenance", href: "/services/website-maintenance" },
    ],
    body: [
      { t: "p", text: "A slow website quietly costs you money. Visitors leave before the page loads, Google ranks you lower, and ads cost more per lead. I've optimised many WordPress sites, and the same handful of problems show up again and again. Here's how to find yours." },
      { t: "h2", id: "measure", text: "First, measure properly" },
      { t: "p", text: "Run your homepage and one inner page through Google PageSpeed Insights. Look at the mobile score and the Core Web Vitals: **LCP** (how fast the main content appears, aim for under 2.5 seconds), **INP** (how quickly the page responds to taps) and **CLS** (how much the layout jumps). Note the numbers so you can see what each fix changes." },
      { t: "h2", id: "causes", text: "The 9 most common causes" },
      { t: "h3", text: "1. Huge images" },
      { t: "p", text: "A 4 MB photo straight from a phone or camera is the most common problem. Resize images to the size they're shown at, compress them and serve modern formats like WebP or AVIF. Lazy-load images below the fold, but never the main hero image." },
      { t: "h3", text: "2. Too many plugins, or the wrong ones" },
      { t: "p", text: "It's not the number of plugins that matters, it's what they load. A slider, a chat widget and a social feed can each add scripts to every page. Check which plugins load assets on pages that don't need them, and remove or replace the heavy ones." },
      { t: "h3", text: "3. A heavy theme or page builder setup" },
      { t: "p", text: "Page builders like Elementor can be fast, but only with care: fewer nested sections, no unused widgets, and their performance settings turned on. Multipurpose themes with dozens of demos often load far more CSS and JavaScript than your site uses." },
      { t: "h3", text: "4. No caching" },
      { t: "p", text: "Without page caching, WordPress builds every page from scratch for every visitor. A caching plugin or server-level cache (LiteSpeed, Nginx) serves a ready-made copy instead, which is often the single biggest improvement." },
      { t: "h3", text: "5. Slow or overloaded hosting" },
      { t: "p", text: "If your server takes more than about 600 ms to respond (PageSpeed calls this server response time or TTFB), no front-end fix will fully help. Cheap shared hosting is the usual culprit. A good VPS or managed WordPress host makes a big difference for business sites and stores." },
      { t: "h3", text: "6. Render-blocking CSS and JavaScript" },
      { t: "p", text: "Scripts and styles that load in the page head delay everything else. Deferring non-critical JavaScript and loading only the CSS each page needs helps a lot. Do this carefully and test, because aggressive settings can break menus and forms." },
      { t: "h3", text: "7. Third-party scripts" },
      { t: "p", text: "Analytics, ad pixels, chat widgets, embedded videos and fonts from other servers all compete for bandwidth. Keep only the ones you actually use, load them after the main content, and replace YouTube embeds with a lightweight preview that loads the video on click." },
      { t: "h3", text: "8. Web fonts" },
      { t: "p", text: "Loading four font families in six weights is common and slow. Use one or two families, only the weights you need, host them locally and use font-display: swap so text appears immediately." },
      { t: "h3", text: "9. A bloated database" },
      { t: "p", text: "Years of post revisions, spam comments, expired transients and leftover data from deleted plugins slow down admin pages and uncached requests. A careful clean-up (after a backup) helps, especially on older sites and WooCommerce stores." },
      { t: "h2", id: "order", text: "What to fix first" },
      {
        t: "ol",
        items: [
          "Turn on proper caching and check your hosting response time.",
          "Optimise and resize images, especially the main image at the top of each page.",
          "Remove plugins and third-party scripts you don't need.",
          "Defer non-critical JavaScript and reduce unused CSS.",
          "Clean up fonts and the database.",
        ],
      },
      { t: "note", text: "Always take a full backup and test on a staging copy first. Speed plugins with aggressive settings can break layouts, forms and checkouts." },
      { t: "h2", id: "help", text: "When to get help" },
      { t: "p", text: "If you've tried a caching plugin and your mobile score is still below 50, the problem is usually deeper: theme structure, hosting or scripts that need careful handling. That's what my [website speed optimisation](/services/website-speed-optimization) service covers, with before and after scores in writing. I'm a [WordPress developer in Noida](/wordpress-developer-noida) and work with sites across India and abroad." },
    ],
  },
  {
    slug: "how-to-hire-a-freelance-web-developer-in-india",
    title: "How to hire a freelance web developer in India (without getting burned)",
    seoTitle: "How to Hire a Freelance Web Developer in India",
    description:
      "A practical checklist for hiring the best freelance web developer in India: where to look, what to ask, red flags, contracts, payments and ownership.",
    keywords: ["best freelance web developer in India", "hire freelance web developer India", "how to hire a web developer", "freelance web developer Noida", "freelance web developer Delhi NCR"],
    category: "Hiring",
    published: "2026-12-21",
    updated: "2026-12-21",
    readMins: 7,
    excerpt: "Where to find good developers, the questions to ask, red flags to watch for, and how to protect yourself.",
    related: [
      { label: "Freelance Web Developer in India", href: "/freelance-web-developer-india" },
      { label: "Freelance Web Developer in Delhi NCR", href: "/freelance-web-developer-delhi-ncr" },
      { label: "All services", href: "/services" },
    ],
    body: [
      { t: "p", text: "A good freelance web developer can give you an agency-quality website for much less. A bad one can cost you months and money. The difference is usually visible before you hire, if you know what to check. This is the checklist I'd give a friend." },
      { t: "h2", id: "know-what-you-need", text: "1. Know what you need first" },
      { t: "p", text: "Write half a page: what the website is for (enquiries, sales, bookings), the pages you need, features like payments or WhatsApp, examples of sites you like, your budget range and your deadline. This one page makes every quote you get comparable." },
      { t: "h2", id: "where-to-look", text: "2. Where to find good freelancers" },
      {
        t: "ul",
        items: [
          "**Referrals** from other business owners are still the best source.",
          "**Google and Google Maps**: search for a freelance web developer in your city and read the reviews.",
          "**LinkedIn**: check the person's history and who recommends them.",
          "**Marketplaces** like Upwork or Fiverr: useful, but check reviews on similar projects, not just the star rating.",
          "**Their own website**: a developer whose own site is slow or broken is a warning sign.",
        ],
      },
      { t: "h2", id: "check-work", text: "3. Check real work, on your phone" },
      { t: "p", text: "Ask for links to live websites, not screenshots. Open them on your phone on mobile data. Do they load quickly? Do the menus, forms and buttons work? Run one or two through Google PageSpeed Insights. Ask which parts the developer built personally." },
      { t: "h2", id: "questions", text: "4. Questions to ask before hiring" },
      {
        t: "ol",
        items: [
          "Which platform do you recommend for my project, and why?",
          "What exactly is included in the price: pages, features, revisions, content, SEO setup?",
          "How will you make the site fast, and what score do you aim for?",
          "Who owns the domain, hosting, code and logins at the end?",
          "What is the timeline, and what are the milestones?",
          "How do we communicate, and how quickly do you reply?",
          "What happens after launch if something breaks?",
        ],
      },
      { t: "h2", id: "red-flags", text: "5. Red flags" },
      {
        t: "ul",
        items: [
          "Asks for 100% payment upfront.",
          "Registers the domain or hosting in their own name.",
          "No written scope, just a price on WhatsApp.",
          "A price far below everyone else with no explanation.",
          "Can't show live work or explain what they built.",
          "Promises \"first page of Google in 7 days\". Nobody can guarantee rankings.",
        ],
      },
      { t: "h2", id: "contract", text: "6. Put it in writing" },
      { t: "p", text: "Even a one-page agreement helps: scope, price, milestones, timeline, revisions, ownership, and support after launch. Pay in milestones, for example 40% to start, 40% on design or staging approval and 20% at launch. Keep all logins in a password manager you control." },
      { t: "h2", id: "after-launch", text: "7. Plan for after launch" },
      { t: "p", text: "Websites need care. Agree on how updates, backups, security and small changes will be handled, whether through a monthly plan or pay-as-you-go. The best freelancers want a long-term relationship, not a one-off job." },
      { t: "h2", id: "about-me", text: "How I work" },
      { t: "p", text: "I'm Prince, a [freelance web developer in India](/freelance-web-developer-india) based in [Noida](/freelance-web-developer-noida), with 5+ years of experience and 100+ websites shipped. Every project gets a written scope, a fixed quote, milestone payments, speed and SEO setup, and full ownership for you. You can see [my work here](/work), or [send me your project details](/contact) for a free quote within 24 hours." },
    ],
  },
];

export const postBySlug = (slug: string) => posts.find((p) => p.slug === slug);
