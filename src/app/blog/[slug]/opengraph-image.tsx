import { renderOg, ogSize } from "@/lib/og";
import { posts, postBySlug } from "@/lib/blog";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Article by Prince Gupta";
export function generateStaticParams() { return posts.map((p) => ({ slug: p.slug })); }

export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug)!;
  return renderOg({ eyebrow: `Blog · ${p.category}`, title: p.title, chips: [`${p.readMins} min read`, "devoprince.com"] });
}
