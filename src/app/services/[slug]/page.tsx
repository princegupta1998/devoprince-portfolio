import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { services, serviceBySlug } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { serviceSchema } from "@/lib/schema";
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
import SpeedSection from "@/components/SpeedSection";

export const dynamicParams = false;
export function generateStaticParams() {
  return services.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const s = serviceBySlug((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle, description: s.metaDescription, path: `/services/${s.slug}`, keywords: s.keywords });
}

export default async function ServicePage({ params }: { params: Promise<{ slug: string }> }) {
  const s = serviceBySlug((await params).slug);
  if (!s) notFound();
  const idx = services.findIndex((x) => x.slug === s.slug);
  const next = services[(idx + 1) % services.length];
  const work = getWorkItems().filter((w) => s.workCategories.includes(w.category)).slice(0, 6);
  const others = services.filter((x) => x.slug !== s.slug);

  return (
    <>
      <JsonLd data={serviceSchema(s)} />
      <PageHero
        h1={s.h1}
        title={s.headline}
        lead={s.intro}
        crumbs={[{ name: "Home", href: "/" }, { name: "Services", href: "/services" }, { name: s.title }]}
        aside={
          <div className="flex flex-col rounded-[1.75rem] border border-line bg-ink-2/80 p-7 backdrop-blur md:p-8">
            <div className="flex items-center gap-4">
              <span className="grid h-14 w-14 place-items-center rounded-2xl bg-ember text-ink"><ServiceIcon name={s.icon} className="h-7 w-7" /></span>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-wider text-mute">Service</p>
                <p className="text-xl font-medium tracking-tight">{s.title}</p>
              </div>
            </div>
            <dl className="mt-7 space-y-4 border-t border-line pt-6 text-sm">
              <div className="flex justify-between gap-4"><dt className="text-mute">Engagement</dt><dd>{s.billing === "Monthly" ? "Monthly plan" : s.billing === "Project" ? "Fixed-price project" : "Project or monthly"}</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-mute">Reply time</dt><dd>Within 24 hours</dd></div>
              <div className="flex justify-between gap-4"><dt className="text-mute">Discovery call</dt><dd>Free</dd></div>
            </dl>
            <div className="order-first mb-7 grid gap-2 lg:order-last lg:mb-0 lg:mt-7">
              <Btn href={`/contact?service=${s.slug}`} cursor="Quote" className="w-full">Get a quote for this <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
              <Btn href={waLink(`Hi Prince, I'm interested in your ${s.title} service. Can we talk?`)} variant="whatsapp" className="w-full"><WhatsAppIcon className="h-4 w-4" /> Ask on WhatsApp</Btn>
            </div>
          </div>
        }
      />

      {/* outcomes */}
      <section aria-labelledby="outcomes-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionLabel index="01" label="What you get" />
          <h2 id="outcomes-title" className="sr-only">Benefits of {s.title}</h2>
          <ul className="grid gap-4 md:grid-cols-3">
            {s.outcomes.map((o, i) => (
              <FadeUp as="li" key={o.title} delay={i * 0.08}>
                <div className="group relative h-full overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 p-8 transition-colors duration-500 hover:border-ember/50 md:p-10">
                  <span className="serif-i text-6xl text-ember/80">{String(i + 1).padStart(2, "0")}</span>
                  <h3 className="mt-10 text-2xl font-semibold tracking-tight md:text-3xl">{o.title}</h3>
                  <p className="mt-3 leading-relaxed text-mute">{o.body}</p>
                  <span aria-hidden className="absolute -bottom-16 -right-16 h-40 w-40 rounded-full bg-ember/10 blur-2xl transition-transform duration-700 group-hover:scale-150" />
                </div>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* deliverables */}
      <section aria-labelledby="incl-title" className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.3fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionLabel index="02" label="Included" />
            <h2 id="incl-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text="What's" />{" "}
              <RevealText text="included" className="serif-i font-normal text-ember" delay={0.08} />
            </h2>
            <FadeUp className="mt-10">
              <p className="eyebrow mb-4">Ideal for</p>
              <ul className="flex flex-wrap gap-2">
                {s.idealFor.map((x) => <li key={x} className="rounded-full border border-line px-4 py-2 text-sm text-bone/80">{x}</li>)}
              </ul>
              <p className="eyebrow mb-4 mt-10">Tools &amp; platforms</p>
              <ul className="flex flex-wrap gap-2">
                {s.tech.map((x) => <li key={x} className="rounded-full bg-bone/[0.06] px-3 py-1.5 font-mono text-[12px] text-bone/75">{x}</li>)}
              </ul>
            </FadeUp>
          </div>
          <ul className="border-t border-line">
            {s.deliverables.map((d, i) => (
              <FadeUp as="li" key={d} delay={i * 0.03} y={20} className="group flex items-center gap-5 border-b border-line py-5 md:py-6">
                <span className="font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-ember/15 text-xs text-ember transition-colors duration-300 group-hover:bg-ember group-hover:text-ink">✓</span>
                <span className="text-lg tracking-tight transition-transform duration-500 group-hover:translate-x-1.5 md:text-xl">{d}</span>
              </FadeUp>
            ))}
          </ul>
        </div>
      </section>

      {/* about this service — keyword-rich body copy */}
      <section aria-labelledby="about-svc-title" className="py-16 md:py-24">
        <div className="container-x grid gap-10 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <SectionLabel index="★" label="About this service" />
          <div>
            <h2 id="about-svc-title" className="text-3xl font-semibold tracking-[-0.04em] md:text-5xl">
              {s.title} <span className="serif-i font-normal text-ember">by a freelance developer</span>
            </h2>
            <div className="mt-8 space-y-6">
              {s.about.map((para, k) => (
                <FadeUp key={k} delay={k * 0.05}>
                  <p className="text-lg leading-relaxed text-bone/75 md:text-xl">{para}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
      </section>

      {s.slug === "website-speed-optimization" && <SpeedSection index="★" />}

      <CtaBand title={`Ready to start your ${s.title} project?`} service={s.slug} />

      {work.length > 0 && (
        <section aria-labelledby="related-title" className="py-20 md:py-28">
          <div className="container-x">
            <SectionLabel index="03" label="Related work" />
            <div className="mb-12 flex flex-wrap items-end justify-between gap-6">
              <h2 id="related-title" className="text-4xl font-semibold tracking-[-0.045em] md:text-6xl">
                Related <span className="serif-i font-normal text-ember">projects</span>
              </h2>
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

      <section aria-labelledby="proc-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionLabel index="04" label="Process" />
          <h2 id="proc-title" className="mb-16 text-4xl font-semibold tracking-[-0.045em] md:text-6xl">How we&apos;ll <span className="serif-i font-normal text-ember">work together</span></h2>
          <Process />
        </div>
      </section>

      <section aria-labelledby="sfaq-title" className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel index="05" label="FAQ" />
            <h2 id="sfaq-title" className="text-4xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-6xl">
              {s.title} <span className="serif-i font-normal text-ember">questions</span>
            </h2>
          </div>
          <Faq items={s.faqs} idPrefix={`faq-${s.slug}`} />
        </div>
      </section>

      {/* other services */}
      <section aria-labelledby="more-title" className="pb-28 pt-10 md:pb-36">
        <div className="container-x">
          <div className="mb-10 flex flex-wrap items-end justify-between gap-6">
            <h2 id="more-title" className="text-3xl font-medium tracking-tight md:text-5xl">Other <span className="serif-i">services</span></h2>
            <Link href={`/services/${next.slug}`} className="group inline-flex items-center gap-2 text-sm font-medium">
              Next: {next.title} <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
            </Link>
          </div>
          <ul className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4">
            {others.map((o) => (
              <li key={o.slug}>
                <Link href={`/services/${o.slug}`} className="group flex items-center gap-3 rounded-2xl border border-line p-4 transition-colors hover:border-ember/60 hover:bg-ink-2">
                  <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-bone/[0.05] text-ember transition-colors group-hover:bg-ember group-hover:text-ink"><ServiceIcon name={o.icon} className="h-5 w-5" /></span>
                  <span className="text-[15px] font-medium">{o.title}</span>
                  <span className="ml-auto text-mute transition-transform duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </>
  );
}
