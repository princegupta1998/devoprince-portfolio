import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { posts, postBySlug } from "@/lib/blog";
import { site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { postSchema } from "@/lib/schema";
import { waLink } from "@/lib/lead";
import JsonLd from "@/components/JsonLd";
import Breadcrumbs from "@/components/Breadcrumbs";
import RichText from "@/components/RichText";
import Btn from "@/components/Btn";
import { WhatsAppIcon } from "@/components/Icon";
import CtaBand from "@/components/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() {
  return posts.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const p = postBySlug((await params).slug);
  if (!p) return {};
  const m = pageMeta({ title: p.seoTitle, description: p.description, path: `/blog/${p.slug}`, keywords: p.keywords });
  return { ...m, openGraph: { ...m.openGraph, type: "article", publishedTime: p.published, modifiedTime: p.updated, authors: [site.name] } };
}

const fmt = (d: string) => new Date(d).toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric" });

export default async function PostPage({ params }: { params: Promise<{ slug: string }> }) {
  const p = postBySlug((await params).slug);
  if (!p) notFound();
  const toc = p.body.filter((b): b is Extract<typeof b, { t: "h2" }> => b.t === "h2");
  const more = posts.filter((x) => x.slug !== p.slug).slice(0, 3);

  return (
    <>
      <JsonLd data={postSchema(p)} />
      <article>
        <header className="relative overflow-hidden pb-12 pt-32 md:pb-16 md:pt-44">
          <div aria-hidden className="pointer-events-none absolute inset-0">
            <div className="grid-bg absolute inset-0" />
            <div className="absolute -right-[15%] -top-[30%] h-[60vmax] w-[60vmax] rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.16),transparent_60%)]" />
          </div>
          <div className="container-x relative max-w-4xl">
            <Breadcrumbs items={[{ name: "Home", href: "/" }, { name: "Blog", href: "/blog" }, { name: p.category }]} />
            <p className="fade-up font-mono text-[11px] uppercase tracking-wider text-mute">
              <span className="text-ember">{p.category}</span> · {p.readMins} min read
            </p>
            <h1 className="fade-up mt-6 text-4xl font-semibold leading-[1.02] tracking-[-0.045em] md:text-6xl">{p.title}</h1>
            <p className="fade-up mt-6 max-w-2xl text-lg leading-relaxed text-bone/70 md:text-xl">{p.description}</p>
            <div className="fade-up mt-8 flex flex-wrap items-center gap-x-6 gap-y-2 border-t border-line pt-6 text-sm text-mute">
              <span>By <Link href="/about" className="text-bone hover:text-ember">{site.name}</Link>, freelance web developer, {site.location.city}</span>
              <span>Published <time dateTime={p.published}>{fmt(p.published)}</time></span>
              {p.updated !== p.published && <span>Updated <time dateTime={p.updated}>{fmt(p.updated)}</time></span>}
            </div>
          </div>
        </header>

        <div className="container-x grid max-w-6xl gap-12 pb-16 lg:grid-cols-[1fr_260px] lg:gap-16">
          <div className="min-w-0 max-w-[720px]">
            <RichText blocks={p.body} />
            <aside className="mt-16 rounded-[1.75rem] border border-line bg-ink-2 p-7 md:p-9" aria-label="About the author">
              <p className="font-mono text-[11px] uppercase tracking-wider text-mute">About the author</p>
              <p className="mt-4 text-lg leading-relaxed text-bone/80">
                {site.name} is a freelance web developer in {site.location.city} with 5+ years of experience and 100+ websites shipped on WordPress, WooCommerce, Shopify and Next.js.
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                <Btn href="/contact">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
                <Btn href={waLink(`Hi Prince, I read your article "${p.title}" and have a question.`)} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp</Btn>
              </div>
            </aside>
          </div>

          <aside className="lg:sticky lg:top-28 lg:self-start" aria-label="On this page">
            <p className="font-mono text-[11px] uppercase tracking-wider text-mute">On this page</p>
            <ol className="mt-4 space-y-2 border-l border-line text-sm">
              {toc.map((h) => (
                <li key={h.id}><a href={`#${h.id}`} className="-ml-px block border-l border-transparent py-1 pl-4 text-mute transition-colors hover:border-ember hover:text-bone">{h.text}</a></li>
              ))}
            </ol>
            <p className="mt-10 font-mono text-[11px] uppercase tracking-wider text-mute">Related</p>
            <ul className="mt-4 space-y-2 text-sm">
              {p.related.map((r) => (
                <li key={r.href}><Link href={r.href} className="group flex items-center justify-between gap-3 rounded-xl border border-line px-4 py-3 transition-colors hover:border-ember/60">{r.label}<span className="text-mute group-hover:text-ember">↗</span></Link></li>
              ))}
            </ul>
          </aside>
        </div>
      </article>

      <section aria-labelledby="more-posts" className="pb-10 pt-6">
        <div className="container-x">
          <h2 id="more-posts" className="mb-8 text-3xl font-medium tracking-tight md:text-4xl">More <span className="serif-i">guides</span></h2>
          <ul className="grid gap-3 md:grid-cols-3">
            {more.map((m) => (
              <li key={m.slug}>
                <Link href={`/blog/${m.slug}`} className="group flex h-full flex-col rounded-2xl border border-line p-6 transition-colors hover:border-ember/60 hover:bg-ink-2">
                  <span className="font-mono text-[11px] uppercase tracking-wider text-ember">{m.category}</span>
                  <span className="mt-3 text-lg font-medium leading-snug">{m.title}</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
