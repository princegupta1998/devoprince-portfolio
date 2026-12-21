import { renderOg, ogSize } from "@/lib/og";
import { locations, locationBySlug } from "@/lib/locations";

export const size = ogSize;
export const contentType = "image/png";
export const alt = "Prince Gupta, freelance web developer";
export function generateStaticParams() { return locations.map((l) => ({ location: l.slug })); }

export default async function Og({ params }: { params: Promise<{ location: string }> }) {
  const l = locationBySlug((await params).location)!;
  return renderOg({ eyebrow: l.h1, title: `${l.title} ${l.accent}`, chips: l.areas.slice(0, 5) });
}
