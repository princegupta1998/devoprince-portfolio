import { renderOg, ogSize } from "@/lib/og";
import { services, serviceBySlug } from "@/lib/site";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Service by Prince Gupta";
export function generateStaticParams() { return services.map((s) => ({ slug: s.slug })); }

export default async function Og({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug)!;
  return renderOg({ eyebrow: `Service · ${s.title}`, title: s.headline, chips: s.tech });
}
