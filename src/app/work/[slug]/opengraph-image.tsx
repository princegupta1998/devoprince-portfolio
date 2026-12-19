import { renderOg, ogSize } from "@/lib/og";
import { caseStudies, caseStudyBySlug } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Case study by Prince Gupta";
export function generateStaticParams() { return caseStudies.map((c) => ({ slug: c.slug })); }

export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseStudyBySlug((await params).slug)!;
  return renderOg({ eyebrow: `Case study · ${c.kind}`, title: `${c.title} — ${c.summary.split(" — ")[0].split(".")[0]}`, chips: c.stack, accent: c.accent });
}
