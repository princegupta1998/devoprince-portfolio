import fs from "node:fs";
import path from "node:path";
import { caseStudies, clientProjects } from "./site";
import type { WorkItem } from "@/components/WorkCard";

/** Server-only: builds work items and picks up screenshots from /public/work/<slug>.(jpg|png|webp). */
export function getWorkItems(): WorkItem[] {
  let files: string[] = [];
  try { files = fs.readdirSync(path.join(process.cwd(), "public", "work")); } catch {}
  const img = (slug: string) => {
    const f = files.find((x) => x.replace(/\.(jpe?g|png|webp|avif)$/i, "") === slug);
    return f ? `/work/${f}` : undefined;
  };
  const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

  return [
    ...caseStudies.map<WorkItem>((c) => ({
      key: c.slug,
      title: c.title,
      category: c.category,
      meta: `${c.kind} · ${c.year}`,
      href: `/work/${c.slug}`,
      external: false,
      image: img(c.slug),
      accent: c.accent,
      domain: c.live ? host(c.live) : `${c.slug}.app`,
      caseStudy: true,
    })),
    ...clientProjects.map<WorkItem>((p) => ({
      key: p.slug,
      title: p.name,
      category: p.category,
      meta: [p.industry, p.scope, p.region].filter(Boolean).join(" · "),
      href: p.url,
      external: true,
      image: img(p.slug),
      domain: host(p.url),
    })),
  ];
}
