# Prince Gupta — Portfolio (devoprince.com)

Next.js 15 · React 19 · TypeScript · Tailwind CSS v4 · Motion · Lenis

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # production build check
```

## Deploy to Vercel

1. Push this folder to a new GitHub repo.
2. In Vercel: **Add New → Project → Import** the repo. The Next.js preset is detected automatically — no settings to change.
3. (Optional) Add an environment variable `NEXT_PUBLIC_SITE_URL` = `https://devoprince.com` (this is already the default).
4. **Settings → Domains** → add `devoprince.com` and `www.devoprince.com`, then update DNS at your registrar as Vercel shows.
5. After the domain is live, submit `https://devoprince.com/sitemap.xml` in Google Search Console.

## Editing content

All text lives in **`src/lib/site.ts`** — projects, client sites, services, stack, experience, FAQs, socials and SEO title/description. Every section and the structured data (JSON-LD) read from that one file.

- **Résumé button:** put your PDF in `/public` (e.g. `prince-gupta-resume.pdf`) and set `resume: "/prince-gupta-resume.pdf"` in `site.ts`.
- **Availability line:** change `availability` in `site.ts`.

## What's included

**SEO**
- Keyword-focused title, meta description, canonical URL, Open Graph + Twitter cards
- Auto-generated OG/Twitter image (`src/app/opengraph-image.tsx`)
- `sitemap.xml`, `robots.txt`, web manifest, SVG favicon + Apple icon
- JSON-LD graph: Person, WebSite, ProfilePage, ProfessionalService, ItemList (projects), FAQPage
- One H1, semantic sections with labelled H2s, real text (no text-in-images)
- Fully static (SSG) — fast TTFB on Vercel's edge

**Motion**
- Counter preloader with word cycle and curtain exit (first visit per session only)
- Lenis smooth scrolling, scroll progress bar, hide-on-scroll header
- Split-letter hero name, rotating role word, cursor spotlight, animated grain + gradient blobs
- Custom cursor with contextual labels, magnetic buttons, scramble-text nav links
- Velocity-reactive marquees, scroll-scrubbed word-by-word About text, number counters
- Sticky stacking project cards with animated UI mockups
- Filterable client list with cursor-following preview card
- Draggable tech-stack playground, scroll-drawn timeline and process lines, animated FAQ

**Accessibility**
- Respects `prefers-reduced-motion` (disables preloader, smooth scroll, heavy motion)
- Skip link, visible focus styles, ARIA on menu/accordion/tabs, custom cursor only on mouse devices
