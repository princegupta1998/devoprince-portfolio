import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";
import { caseStudies, caseStudyBySlug, serviceBySlug } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { caseStudySchema } from "@/lib/schema";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import ProjectArt from "@/components/ProjectArt";
import Btn from "@/components/Btn";
import CtaBand from "@/components/CtaBand";
import { FadeUp, SectionLabel } from "@/components/Reveal";
import { ServiceIcon } from "@/components/Icon";

export const dynamicParams = false;
export function generateStaticParams() {
  return caseStudies.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = caseStudyBySlug((await params).slug);
  if (!c) return {};
  return pageMeta({ title: `${c.title} Case Study — ${c.category} | Prince Gupta`.replace(" | Prince Gupta", c.title.length > 16 ? "" : " | Prince Gupta"), description: `${c.summary} Built with ${c.stack.slice(0, 3).join(", ")}.`.slice(0, 160), path: `/work/${c.slug}` });
}

export default async function CaseStudyPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = caseStudyBySlug((await params).slug);
  if (!c) notFound();
  const i = caseStudies.findIndex((x) => x.slug === c.slug);
  const next = caseStudies[(i + 1) % caseStudies.length];

  return (
    <>
      <JsonLd data={caseStudySchema(c)} />
      <PageHero
        h1={`${c.title} — ${c.kind} case study`}
        title={c.title}
        lead={c.summary}
        crumbs={[{ name: "Home", href: "/" }, { name: "Work", href: "/work" }, { name: c.title }]}
      >
        {c.live ? (
          <Btn href={c.live} cursor="Visit">Visit live site <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-full border border-line px-5 py-3 font-mono text-[11px] uppercase tracking-wider text-mute">
            <span className="h-1.5 w-1.5 rounded-full bg-mute" /> {c.note}
          </span>
        )}
        <Btn href="/contact" variant="ghost">Start a similar project</Btn>
      </PageHero>

      <section aria-label="Project overview" className="pb-20">
        <div className="container-x">
          <FadeUp>
            <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line md:grid-cols-4">
              {[
                ["Category", c.category],
                ["Type", c.kind],
                ["Year", c.year],
                ["Stack", c.stack.slice(0, 3).join(", ")],
              ].map(([k, v]) => (
                <div key={k} className="bg-ink p-5 md:p-6">
                  <dt className="font-mono text-[10px] uppercase tracking-wider text-mute">{k}</dt>
                  <dd className="mt-2 text-[15px]">{v}</dd>
                </div>
              ))}
            </dl>
          </FadeUp>
          <FadeUp className="mt-6">
            <div className="relative aspect-[16/10] overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 md:aspect-[16/8]">
              <ProjectArt project={c} />
            </div>
          </FadeUp>
        </div>
      </section>

      <section aria-label="Case study" className="py-16 md:py-24">
        <div className="container-x space-y-20 md:space-y-28">
          {[
            ["01", "The challenge", c.challenge],
            ["02", "The solution", c.solution],
          ].map(([n, h, body]) => (
            <div key={h} className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
              <SectionLabel index={n} label={h} />
              <FadeUp>
                <h2 className="sr-only">{h}</h2>
                <p className="text-2xl leading-[1.35] tracking-[-0.02em] text-bone/90 md:text-[2rem]">{body}</p>
              </FadeUp>
            </div>
          ))}

          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <SectionLabel index="03" label="Key features" />
            <div>
              <h2 className="sr-only">Key features</h2>
              <ul className="grid gap-3 sm:grid-cols-2">
                {c.features.map((f, k) => (
                  <FadeUp as="li" key={f} delay={k * 0.05} y={20} className="flex items-center gap-4 rounded-2xl border border-line bg-ink-2 p-5">
                    <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full text-sm text-ink" style={{ background: c.accent }}>✓</span>
                    {f}
                  </FadeUp>
                ))}
              </ul>
            </div>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <SectionLabel index="04" label="The result" />
            <FadeUp>
              <h2 className="sr-only">The result</h2>
              <p className="text-3xl font-medium leading-[1.2] tracking-[-0.03em] md:text-5xl">
                <span className="serif-i font-normal" style={{ color: c.accent }}>“</span>
                {c.result}
              </p>
              <ul className="mt-10 flex flex-wrap gap-2" aria-label="Technologies">
                {c.stack.map((s) => <li key={s} className="rounded-full border border-line px-3.5 py-1.5 font-mono text-[12px] text-bone/75">{s}</li>)}
              </ul>
            </FadeUp>
          </div>

          <div className="grid gap-8 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            <SectionLabel index="05" label="Services used" />
            <ul className="grid gap-2 sm:grid-cols-2">
              {c.services.map((slug) => {
                const s = serviceBySlug(slug)!;
                return (
                  <li key={slug}>
                    <Link href={`/services/${slug}`} className="group flex items-center gap-3 rounded-2xl border border-line p-4 transition-colors hover:border-ember/60">
                      <span className="grid h-10 w-10 place-items-center rounded-xl bg-bone/[0.05] text-ember"><ServiceIcon name={s.icon} className="h-5 w-5" /></span>
                      <span className="font-medium">{s.title}</span>
                      <span className="ml-auto text-mute transition-transform duration-500 group-hover:rotate-45">↗</span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>
      </section>

      <CtaBand title="Have a similar project in mind?" />

      <section aria-label="Next case study" className="pb-24">
        <div className="container-x">
          <Link href={`/work/${next.slug}`} className="group block border-t border-line pt-10" data-cursor="Next">
            <p className="eyebrow">Next case study</p>
            <p className="mt-4 flex items-center justify-between text-5xl font-semibold tracking-[-0.05em] transition-colors group-hover:text-ember md:text-8xl">
              {next.title}
              <span className="text-4xl transition-transform duration-700 group-hover:translate-x-3 md:text-7xl">→</span>
            </p>
          </Link>
        </div>
      </section>
    </>
  );
}
