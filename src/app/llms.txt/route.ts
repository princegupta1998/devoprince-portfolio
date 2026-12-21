import { site, services, caseStudies } from "@/lib/site";
import { locations } from "@/lib/locations";
import { posts } from "@/lib/blog";

export const dynamic = "force-static";

/** llms.txt — a plain summary for AI search engines and assistants. */
export function GET() {
  const body = [
    `# ${site.name}, ${site.role}`,
    "",
    `> ${site.description}`,
    "",
    `Based in ${site.location.city}, ${site.location.region}, ${site.location.country}. Works with clients worldwide. Contact: ${site.email}`,
    "",
    "## Services",
    ...services.map((s) => `- [${s.title}](${site.url}/services/${s.slug}): ${s.short}`),
    "",
    "## Case studies",
    ...caseStudies.map((c) => `- [${c.title}](${site.url}/work/${c.slug}): ${c.summary}`),
    "",
    "## Areas served",
    ...locations.map((l) => `- [${l.h1}](${site.url}/${l.slug}): ${l.metaDescription}`),
    "",
    "## Guides",
    ...posts.map((p) => `- [${p.title}](${site.url}/blog/${p.slug}): ${p.description}`),
    "",
    "## Pages",
    `- [Portfolio](${site.url}/work)`,
    `- [About](${site.url}/about)`,
    `- [Contact / free quote](${site.url}/contact)`,
  ].join("\n");
  return new Response(body, { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
