import type { Metadata } from "next";
import { about, education, stack, site } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { simplePageSchema } from "@/lib/schema";
import { waLink } from "@/lib/lead";
import JsonLd from "@/components/JsonLd";
import PageHero from "@/components/PageHero";
import Stats from "@/components/Stats";
import Timeline from "@/components/Timeline";
import dynamic from "next/dynamic";
const StackPlayground = dynamic(() => import("@/components/StackPlayground"));
import WhyMe from "@/components/WhyMe";
import CtaBand from "@/components/CtaBand";
import Btn from "@/components/Btn";
import { WhatsAppIcon } from "@/components/Icon";
import { FadeUp, RevealText, SectionLabel } from "@/components/Reveal";

export const metadata: Metadata = pageMeta({
  title: "About Prince Gupta — Freelance Web Developer, India",
  description:
    "Meet Prince Gupta, a freelance web developer from Uttar Pradesh, India with 5+ years' experience and 100+ websites, stores and web apps shipped worldwide.",
  path: "/about",
});

export default function AboutPage() {
  return (
    <>
      <JsonLd data={simplePageSchema("AboutPage", "About", "/about")} />
      <PageHero
        h1="About Prince Gupta — Freelance Web Developer in India"
        title="Hi, I'm Prince."
        accent="I build for the web."
        lead={about.intro}
        crumbs={[{ name: "Home", href: "/" }, { name: "About" }]}
      >
        <Btn href="/contact" cursor="Quote">Work with me <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
        <Btn href={waLink()} variant="whatsapp"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</Btn>
        {site.resume && <Btn href={site.resume} variant="ghost">Résumé ↗</Btn>}
      </PageHero>

      <section aria-labelledby="story-title" className="py-20 md:py-28">
        <div className="container-x grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
          <SectionLabel index="01" label="My story" />
          <div>
            <h2 id="story-title" className="sr-only">My story</h2>
            <div className="space-y-8">
              {about.story.map((p, i) => (
                <FadeUp key={i} delay={i * 0.05}>
                  <p className={i === 0 ? "text-2xl leading-[1.4] tracking-[-0.02em] md:text-3xl" : "text-lg leading-relaxed text-bone/70 md:text-xl"}>{p}</p>
                </FadeUp>
              ))}
            </div>
          </div>
        </div>
        <div className="container-x mt-24 md:mt-32"><Stats /></div>
      </section>

      <section aria-labelledby="exp-title" className="py-20 md:py-28">
        <div className="container-x grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <SectionLabel index="02" label="Experience" />
            <h2 id="exp-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text={`${site.years}+ years`} className="block" />
              <RevealText text="of shipping" className="serif-i block font-normal text-ember" delay={0.1} />
            </h2>
            <FadeUp className="mt-12">
              <h3 className="eyebrow mb-5">Education</h3>
              <ul className="space-y-5">
                {education.map((e) => (
                  <li key={e.degree} className="border-l border-line pl-5">
                    <p className="font-medium">{e.degree}</p>
                    <p className="text-sm text-mute">{e.school} · {e.period}</p>
                  </li>
                ))}
              </ul>
            </FadeUp>
          </div>
          <Timeline />
        </div>
      </section>

      <section aria-labelledby="stack-title" className="py-20 md:py-28">
        <div className="container-x grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <SectionLabel index="03" label="Toolkit" />
            <h2 id="stack-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text="The right tool" className="block" />
              <RevealText text="for each job" className="serif-i block font-normal text-ember" delay={0.1} />
            </h2>
            <div className="mt-12 space-y-10">
              {Object.entries(stack).map(([group, items], gi) => (
                <FadeUp key={group} delay={gi * 0.08}>
                  <h3 className="eyebrow mb-4">{group}</h3>
                  <ul className="flex flex-wrap gap-2">
                    {items.map((t) => <li key={t} className="rounded-full border border-line px-3.5 py-1.5 text-[15px] text-bone/85">{t}</li>)}
                  </ul>
                </FadeUp>
              ))}
            </div>
          </div>
          <FadeUp><StackPlayground /></FadeUp>
        </div>
      </section>

      <section aria-labelledby="why-title" className="py-20 md:py-28">
        <div className="container-x">
          <SectionLabel index="04" label="Why clients choose me" />
          <h2 id="why-title" className="mb-14 text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
            <RevealText text="What you" />{" "}
            <RevealText text="can expect" className="serif-i font-normal text-ember" delay={0.08} />
          </h2>
          <WhyMe />
        </div>
      </section>

      <CtaBand title="Let's build something great together." />
    </>
  );
}
