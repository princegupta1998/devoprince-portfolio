import type { MetadataRoute } from "next";
import { site, services, caseStudies } from "@/lib/site";

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  const u = (path: string, priority: number, changeFrequency: "weekly" | "monthly" = "monthly") => ({ url: `${site.url}${path}`, lastModified: now, changeFrequency, priority });
  return [
    u("/", 1, "weekly"),
    u("/services", 0.9),
    ...services.map((s) => u(`/services/${s.slug}`, 0.9)),
    u("/work", 0.8, "weekly"),
    ...caseStudies.map((c) => u(`/work/${c.slug}`, 0.7)),
    u("/about", 0.7),
    u("/contact", 0.8),
  ];
}
