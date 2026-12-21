import type { MetadataRoute } from "next";
import { site, services, caseStudies } from "@/lib/site";
import { locations } from "@/lib/locations";
import { posts } from "@/lib/blog";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    u("/", 1, "weekly"),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.9)),
    u("/work", 0.8, "weekly"),
    ...caseStudies.map((c) => u(`/work/${c.slug}`, 0.7)),
    ...locations.map((l) => u(`/${l.slug}`, 0.9)),
    u("/blog", 0.7, "weekly"),
    ...posts.map((p) => ({ url: `${site.url}/blog/${p.slug}`, lastModified: new Date(p.updated), changeFrequency: "monthly" as const, priority: 0.6 })),
    u("/about", 0.7),
    u("/contact", 0.8),
  ];
}
