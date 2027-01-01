import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, site } from "@/lib/site";
import { locations, locationBySlug } from "@/lib/locations";
import { posts } from "@/lib/blog";
import { budgets } from "@/lib/brand";
import { pageMeta } from "@/lib/meta";
import { locationSchema } from "@/lib/schema";
import { getWorkItems } from "@/lib/work";
import { waLink } from "@/lib/lead";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Btn from "@/components/Btn";
import { ServiceIcon, WhatsAppIcon } from "@/components/Icon";
import { RevealText, SectionLabel, FadeUp } from "@/components/Reveal";
import WorkCard from "@/components/WorkCard";
import Process from "@/components/Process";
import Faq from "@/components/Faq";
import CtaBand from "@/components/CtaBand";

export const dynamicParams = false;
export function generateStaticParams() {
  return locations.map((l) => ({ location: l.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ location: string }> }): Promise<Metadata> {
  const l = locationBySlug((await params).location);
  if (!l) return {};
  return pageMeta({ title: l.seoTitle, description: l.metaDescription, path: `/${l.slug}`, keywords: l.keywords });
}

export default async function LocationPage({ params }: { params: Promise<{ location: string }> }) {
  const l = locationBySlug((await params).location);
  if (!l) notFound();
  const svc = l.services.map((slug) => services.find((s) => s.slug === slug)!).filter(Boolean);
  const work = getWorkItems().filter((w) => l.workCategories.includes(w.category)).slice(0, 6);
  const others = locations.filter((x) => x.slug !== l.slug);
  const quoteService = l.quoteService;
  const prices = budgets.slice(0, 3);
  const priceNotes = ["Business websites, landing pages, small WordPress sites", "Online stores, larger sites, Shopify and WooCommerce builds", "Custom web apps, dashboards and complex stores"];

  return (
    <>
      <JsonLd data={locationSchema(l)} />
      <PageHero
        h1={l.h1}
        title={l.title}
        accent={l.accent}
        lead={l.lead}
        crumbs={[{ name: "Home", href: "/" }, { name: l.h1 }]}
        aside={
          <div className="flex flex-col rounded-[1.75rem] border border-line bg-ink-2/80 p-7 backdrop-blur md:p-8">
            <p className="font-mono text-[11px] uppercase tracking-wider text-mute">Areas I work with</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {l.areas.map((a) => (
                <li key={a} className="rounded-full border border-line px-3 py-1.5 text-sm text-bone/80">{a}</li>
              ))}
            </ul>
            <dl className="mt-7 space-y-4 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-mute">Based in</dt><dd>{site.location.city}, {site.location.region}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-mute">Experience</dt><dd>5+ years · 100+ sites</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-mute">Reply time</dt><dd>Within 24 hours</dd></div>
            </dl>
            <div className="order-first mb-7 grid gap-2 lg:order-last lg:mb-0 lg:mt-7">
              <Btn href={quoteService ? `/contact?service=${quoteService}` : "/contact"} cursor="Quote" className="w-full">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
              <Btn href={waLink(`Hi Prince, I found you searching for a ${l.h1.toLowerCase()}. Can we talk about my project?`)} variant="whatsapp" className="w-full"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</Btn>
            </div>
          </div>
        }
      />

      {/* intro copy */}
      <section aria-labelledby="loc-intro" className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <SectionLabel index="01" label={`Working in ${l.place}`} />
          <div>
            <h2 id="loc-intro" className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
              {l.h1} <span className="serif-i font-normal text-ember">you can call directly</span>
            </h2>
            <div className="mt-8 space-y-6">
              {l.intro.map((para, k) => (
                <FadeUp key={k} delay={k * 0.05}>
                  <p className="text-lg leading-relaxed text-bone/75 md:text-xl">{para}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* reasons */}
      <section aria-labelledby="loc-why" className="py-16 md:py-24">
        <div className="container-x">
          <SectionLabel index="02" label="Why work with me" />
          <h2 id="loc-why" className="sr-only">Why hire Prince in {l.place}</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {l.reasons.map((o, i) => (
              <FadeUp as="li" key={o.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 p-8 transition-colors duration-500 hover:border-ember/50 md:p-10">
                  <span className="serif-i text-6xl text-ember/80">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 text-2xl font-semibold tracking-tight md:text-3xl">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{o.body}</p>
                </div>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* services */}
      <section aria-labelledby="loc-svc" className="py-16 md:py-24">
        <div className="container-x">
          <SectionLabel index="03" label="Services" />
          <h2 id="loc-svc" className="mb-12 text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
            <RevealText text="What I build in" /> <RevealText text={`${l.place}.`} className="serif-i font-normal text-ember" delay={0.08} />
          </h2>
          <ul className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {svc.map((s, i) => (
              <FadeUp as="li" key={s.slug} delay={(i % 3) * 0.06}>
                <Link href={`/services/${s.slug}`} className="group flex h-full flex-col rounded-[1.5rem] border border-line p-6 transition-colors hover:border-ember/60 hover:bg-ink-2 md:p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-bone/[0.05] text-ember transition-colors group-hover:bg-ember group-hover:text-ink"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                  <span className="mt-6 flex items-center justify-between gap-3 text-xl font-medium tracking-tight">{s.title}<span className="text-mute transition-transform duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span></span>
                  <span className="mt-2 text-[15px] leading-relaxed text-mute">{s.short}</span>
                </Link>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* pricing guide */}
      <section aria-labelledby="loc-price" className="py-16 md:py-24">
        <div className="container-x">
          <SectionLabel index="04" label="Pricing guide" />
          <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
            <h2 id="loc-price" className="text-4xl font-semibold tracking-[-0.045em] md:text-6xl">Typical <span className="serif-i font-normal text-ember">budgets</span></h2>
            <p className="max-w-md text-mute">Every project gets a fixed written quote after a free call. These ranges help you plan. <Link href="/blog/website-cost-in-india" className="text-bone underline decoration-ember underline-offset-4">How website pricing works</Link></p>
          </div>
          <ul className="grid gap-3 md:grid-cols-3">
            {prices.map((p, i) => (
              <FadeUp as="li" key={p} delay={i * 0.06}>
                <div className="h-full rounded-[1.5rem] border border-line bg-ink-2 p-7">
                  <p className="text-2xl font-semibold tracking-tight">{p.split(" / ")[0]}</p>
                  <p className="mt-1 font-mono text-xs text-dim">{p.split(" / ")[1]}</p>
                  <p className="mt-5 text-[15px] leading-relaxed text-mute">{priceNotes[i]}</p>
                </div>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      <CtaBand service={quoteService} title={`Need a website in ${l.place}? Let's talk this week.`} />

      {work.length > 0 && (
        <section aria-labelledby="loc-work" className="py-20 md:py-28">
          <div className="container-x">
            <SectionLabel index="05" label="Recent work" />
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 id="loc-work" className="text-4xl font-semibold tracking-[-0.045em] md:text-6xl">Selected <span className="serif-i font-normal text-ember">projects</span></h2>
              <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium">All work <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Link>
            </div>
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {work.map((w, i) => (
                <FadeUp as="li" key={w.key} delay={(i % 3) * 0.08}><WorkCard item={w} /></FadeUp>
              ))}
            </ul>
          </div>
        </section>
      )}

      <section aria-labelledby="loc-proc" className="py-20 md:py-28">
        <div className="container-x">
          <SectionLabel index="06" label="Process" />
          <h2 id="loc-proc" className="mb-16 text-4xl font-semibold tracking-[-0.045em] md:text-6xl">How we&apos;ll <span className="serif-i font-normal text-ember">work together</span></h2>
          <Process />
        </div>
      </section>

      <section aria-labelledby="loc-faq" className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel index="07" label="FAQ" />
            <h2 id="loc-faq" className="text-4xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-6xl">
              Common <span className="serif-i font-normal text-ember">questions</span>
            </h2>
          </div>
          <Faq items={l.faqs} idPrefix={`faq-${l.slug}`} />
        </div>
      </section>

      {/* more locations + guides: internal links */}
      <section aria-labelledby="loc-more" className="pb-28 pt-10 md:pb-36">
        <div className="container-x grid gap-12 lg:grid-cols-2">
          <div>
            <h2 id="loc-more" className="mb-6 text-2xl font-medium tracking-tight md:text-3xl">Also <span className="serif-i">serving</span></h2>
            <ul className="grid gap-2">
              {others.map((o) => (
                <li key={o.slug}>
                  <Link href={`/${o.slug}`} className="group flex items-center justify-between rounded-2xl border border-line p-4 transition-colors hover:border-ember/60 hover:bg-ink-2">
                    <span className="text-[15px] font-medium">{o.h1}</span>
                    <span className="text-mute transition-transform duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h2 className="mb-6 text-2xl font-medium tracking-tight md:text-3xl">Helpful <span className="serif-i">guides</span></h2>
            <ul className="grid gap-2">
              {posts.slice(0, 4).map((p) => (
                <li key={p.slug}>
                  <Link href={`/blog/${p.slug}`} className="group flex items-center justify-between gap-4 rounded-2xl border border-line p-4 transition-colors hover:border-ember/60 hover:bg-ink-2">
                    <span className="text-[15px] font-medium">{p.title}</span>
                    <span className="shrink-0 text-mute transition-transform duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>
    </>
  );
}
