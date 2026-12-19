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
2. **Get enquiries by email (Resend)** — the contact & audit forms post to `/api/contact`, which emails you via Resend and (once your domain is verified) sends the client a branded thank-you email. Set `RESEND_API_KEY`, `CONTACT_TO_EMAIL` and later `RESEND_FROM` (see `.env.example`), then redeploy. Without a key the form still works: it hands the visitor off to WhatsApp or their email app with the message pre-filled. Spam protection: honeypot field, "submitted too fast" check, per-IP rate limit, input validation.
3. **Project screenshots** — drop images into `public/work/` named after the project slug, e.g. `public/work/sarayu-weaves.jpg`, `public/work/pageframe.jpg` (1600×1000 works well — capture them with PageFrame). They replace the generated card art automatically.
4. **Testimonials** — add real ones to `testimonials` in `site.ts`; the section appears automatically.
5. **Analytics** — enable *Analytics* in your Vercel project dashboard (the script is already included).

## Deploy (Vercel) + domain
1. Push to GitHub → Vercel imports and deploys automatically.
2. Vercel → Project → **Settings → Domains** → add `devoprince.com` (and `www.devoprince.com` → redirect to `devoprince.com`). Update the DNS records at your domain registrar exactly as Vercel shows (usually an `A` record `76.76.21.21` for the root and a `CNAME` `cname.vercel-dns.com` for www). Until DNS points to Vercel, devoprince.com keeps showing the old WordPress site.
3. `devoprince.vercel.app` permanently redirects to `devoprince.com` (configured in `next.config.ts`), so Google only ever indexes the main domain.
4. Optional env vars are listed in `.env.example`.

## Google Search Console (do this once the domain is live)
1. Add property `https://devoprince.com` → verify with the HTML tag method → put the code in `NEXT_PUBLIC_GSC_VERIFICATION` → redeploy → click Verify.
2. Sitemaps → submit `sitemap.xml`.
3. URL Inspection → request indexing for `/`, `/services`, and each service page.
4. Old WordPress URLs like `/project`, `/portfolio`, `/contact-us`, `/about-us` already 301-redirect to the new pages.

## SEO included
- Unique title, description, canonical, OG + Twitter image for every page (per-service and per-case-study OG images are generated automatically)
- JSON-LD: Person, ProfessionalService with offer catalogue, WebSite, Service, FAQPage, BreadcrumbList, CreativeWork, Contact/About/Collection pages
- `sitemap.xml` (18 pages), `robots.txt`, `llms.txt` (for AI search), manifest, icons
- Preview deployments are automatically `noindex`
- One H1 per page, semantic sections, internal linking between services ↔ work ↔ contact
- Fully static (SSG) — very fast on Vercel's edge

## Performance notes
- Lighthouse (mobile, applied throttling): ~96–99 · LCP ≈ 1.0–1.1 s · CLS ≈ 0 · Accessibility 100 · SEO 100
- Lighthouse desktop: 100 performance
- Above-the-fold text animates with pure CSS (paints on first frame); scroll reveals use one IntersectionObserver + CSS — no animation library on most pages (Motion only loads for the drag playground on /about).
- Inlined critical CSS, self-hosted fonts, modern-browser JS target, no layout-thrashing animations, decorative motion disabled on phones and for reduced-motion users.
- Keep it fast: add screenshots as compressed `.jpg`/`.webp` (≤ 250 KB each) in `public/work/`.
