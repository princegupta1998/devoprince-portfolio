# Prince Gupta — Freelance Web Developer (devoprince.com)

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis

## Pages
| Route | Purpose |
|---|---|
| `/` | Home — hero, services, speed, featured work, free-audit lead magnet, why me, process, FAQ |
| `/services` | All 9 services + engagement models |
| `/services/[slug]` | One SEO landing page per service (9 pages) with FAQ + Service schema |
| `/work` | Filterable portfolio — SaaS & Web Apps, Custom Websites, E-commerce, WordPress, WooCommerce, Shopify |
| `/work/[slug]` | Case studies (PageFrame, ByteVitals Panel, ByteVitals Website, WFH Request Manager) |
| `/about` | Story, experience, toolkit |
| `/contact` | Lead form + WhatsApp + email (supports `?service=<slug>` pre-selection) |

## Run locally
```bash
npm install
npm run dev     # http://localhost:3000
npm run build
```

## Setup checklist (5 minutes)

All content lives in **`src/lib/site.ts`**.

1. **WhatsApp number** — set `whatsappNumber` in `site.ts` (e.g. `"919876543210"`, no `+`), or add env var `NEXT_PUBLIC_WHATSAPP_NUMBER` in Vercel. With a number, every WhatsApp button opens a chat with a pre-filled message (including the full enquiry from the contact form).
2. **Get enquiries by email** — create a free access key at https://web3forms.com (enter `contact@devoprince.com`, the key is emailed to you). In Vercel → Project → Settings → Environment Variables add `NEXT_PUBLIC_WEB3FORMS_KEY` = your key, then redeploy. Without a key, the form still works: it hands the visitor off to WhatsApp or their email app with the message pre-filled.
3. **Project screenshots** — drop images into `public/work/` named after the project slug, e.g. `public/work/sarayu-weaves.jpg`, `public/work/pageframe.jpg` (1600×1000 works well — capture them with PageFrame). They replace the generated card art automatically.
4. **Testimonials** — add real ones to `testimonials` in `site.ts`; the section appears automatically.
5. **Analytics** — enable *Analytics* in your Vercel project dashboard (the script is already included).

## Deploy (Vercel)
Push to GitHub → Vercel → Add New → Project → Import → Deploy. Then Settings → Domains → add `devoprince.com`. Submit `https://devoprince.com/sitemap.xml` in Google Search Console.

## SEO included
- Unique title, description, canonical, OG + Twitter image for every page (per-service and per-case-study OG images are generated automatically)
- JSON-LD: Person, ProfessionalService with offer catalogue, WebSite, Service, FAQPage, BreadcrumbList, CreativeWork, Contact/About/Collection pages
- `sitemap.xml` (all 20 pages), `robots.txt`, manifest, icons
- One H1 per page, semantic sections, internal linking between services ↔ work ↔ contact
- Fully static (SSG) — very fast on Vercel's edge
