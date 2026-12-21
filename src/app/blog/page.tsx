import type { Metadata } from "next";
import Link from "next/link";
import { posts } from "@/lib/blog";
import { pageMeta } from "@/lib/meta";
import { blogIndexSchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import { FadeUp } from "@/components/Reveal";
import CtaBand from "@/components/CtaBand";

export const metadata: Metadata = pageMeta({
  title: "Blog: Website, Shopify & SEO Guides | Prince Gupta",
  description: "Practical guides on website costs in India, Shopify vs WooCommerce, WordPress speed and hiring a developer, from a freelance web developer in Noida.",
  path: "/blog",
});

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "short", year: "numeric" });

export default function Blog() {
  return (
    <>
      <JsonLd data={blogIndexSchema(posts)} />
      <PageHero
        eyebrow="Blog"
        title="Straight answers"
        accent="about websites."
        lead="Pricing, platforms, speed and hiring: practical guides for business owners in India, written by the developer who does the work."
        crumbs={[{ name: "Home", href: "/" }, { name: "Blog" }]}
      />
      <section aria-label="Articles" className="pb-20 md:pb-28">
        <div className="container-x">
          <ul className="grid gap-4 md:grid-cols-2">
            {posts.map((p, i) => (
              <FadeUp as="li" key={p.slug} delay={(i % 2) * 0.08}>
                <Link href={`/blog/${p.slug}`} className="group flex h-full flex-col rounded-[1.75rem] border border-line bg-ink-2 p-8 transition-colors duration-500 hover:border-ember/50 md:p-10">
                  <span className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-mute">
                    <span className="text-ember">{p.category}</span> · {fmt(p.published)} · {p.readMins} min read
                  </span>
                  <h2 className="mt-8 text-2xl font-semibold leading-tight tracking-[-0.03em] md:text-3xl">{p.title}</h2>
                  <p className="mt-4 leading-relaxed text-mute">{p.excerpt}</p>
                  <span className="mt-auto inline-flex items-center gap-2 pt-8 text-sm font-medium">Read article <span className="transition-transform duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span></span>
                </Link>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
