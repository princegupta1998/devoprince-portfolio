import type { Metadata } from "next";
import { site } from "./site";

/**
 * Per-page metadata: absolute title (kept under ~60 chars), description, canonical,
 * Open Graph and Twitter. Page-level opengraph-image files override `image` automatically.
 */
export function pageMeta({
  title, description, path, image, keywords,
}: { title: string; description: string; path: string; image?: string; keywords?: string[]; absoluteTitle?: boolean }): Metadata {
  const img = image || "/opengraph-image";
  return {
    title: { absolute: title },
    description,
    keywords: keywords?.length ? keywords : undefined,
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
