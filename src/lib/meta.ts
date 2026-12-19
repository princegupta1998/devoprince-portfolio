import type { Metadata } from "next";
import { site } from "./site";

/** Per-page metadata with canonical, OG and Twitter set consistently. */
export function pageMeta({
  title, description, path, image, absoluteTitle = false,
}: { title: string; description: string; path: string; image?: string; absoluteTitle?: boolean }): Metadata {
  const img = image || "/opengraph-image";
  return {
    title: absoluteTitle ? { absolute: title } : title,
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      url: path,
      siteName: `${site.name} · ${site.brand}`,
      title,
      description,
      locale: "en_IN",
      images: [{ url: img, width: 1200, height: 630, alt: title }],
    },
    twitter: { card: "summary_large_image", title, description, images: [img] },
  };
}
