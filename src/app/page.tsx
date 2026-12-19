import type { Metadata } from "next";
import Link from "next/link";
import { site, homeFaqs, caseStudies, projectCards } from "@/lib/site";
import { pageMeta } from "@/lib/meta";
import { homeSchema } from "@/lib/schema";
import { getWorkItems } from "@/lib/work";
import JsonLd from "@/components/JsonLd";
import Hero from "@/components/home/Hero";
import Marquee from "@/components/Marquee";
import Stats from "@/components/Stats";
import ServiceGrid from "@/components/ServiceGrid";
import SpeedSection from "@/components/SpeedSection";
import FeaturedWork from "@/components/FeaturedWork";
import WorkCard from "@/components/WorkCard";
import AuditForm from "@/components/AuditForm";
import WhyMe from "@/components/WhyMe";
import Process from "@/components/Process";
import Engagement from "@/components/Engagement";
import Testimonials from "@/components/Testimonials";
import ProjectArt from "@/components/ProjectArt";
import Faq from "@/components/Faq";
import { RevealText, SectionLabel, FadeUp } from "@/components/Reveal";

export const metadata: Metadata = pageMeta({ title: site.title, description: site.description, path: "/", keywords: site.keywords });

export default function Home() {
  const clientWork = getWorkItems().filter((w) => !w.caseStudy);

  return (
    <>
      <JsonLd data={homeSchema()} />
      <Hero />

      <div className="border-y border-line py-6 text-5xl md:py-8 md:text-7xl">
        <Marquee items={["WordPress", "Shopify", "WooCommerce", "Next.js", "React", "SEO", "Speed", "Supabase"]} />
      </div>

      {/* intro + stats */}
      <section aria-labelledby="intro-title" className="py-28 md:py-40">
        <div className="container-x">
          <SectionLabel index="01" label="Hello" />
          <div className="grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end">
            <h2 id="intro-title" className="text-balance text-[1.9rem] font-medium leading-[1.15] tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-[3.4rem]">
              <RevealText text="One developer for your whole website — design, build, speed, SEO and support." stagger={0.025} />
            </h2>
            <FadeUp className="space-y-6">
              <p className="text-lg leading-relaxed text-bone/70">
                I&apos;m a freelance web developer in India helping businesses worldwide as a WordPress developer, Shopify &amp; WooCommerce developer and Next.js developer. No agency layers, no hand-offs — you work directly with me from the first call to launch day and after.
              </p>
              <Link href="/about" className="group inline-flex items-center gap-3 text-sm font-medium">
                <span className="grid h-10 w-10 place-items-center rounded-full border border-line transition-all duration-500 group-hover:rotate-45 group-hover:border-ember group-hover:bg-ember group-hover:text-ink">↗</span>
                More about me
              </Link>
            </FadeUp>
          </div>
          <div className="mt-20 md:mt-28"><Stats /></div>
        </div>
      </section>

      {/* services — light section */}
      <section id="services" aria-labelledby="services-title" className="relative rounded-[2rem] bg-bone py-24 text-ink md:rounded-[3rem] md:py-36">
        <div className="container-x">
          <FadeUp y={16} className="mb-10 flex items-center gap-4 md:mb-16">
            <span className="font-mono text-xs text-ember">(02)</span>
            <span className="h-px w-10 bg-ink/15" />
            <span className="font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink/50">Services</span>
          </FadeUp>
          <div className="mb-14 flex flex-wrap items-end justify-between gap-8 md:mb-20">
            <h2 id="services-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">
              <RevealText text="Everything you need" className="block" />
              <span className="block">
                <RevealText text="to grow" delay={0.1} />{" "}
                <RevealText text="online" className="serif-i font-normal text-ember" delay={0.15} />
              </span>
            </h2>
            <FadeUp className="max-w-sm">
              <p className="text-ink/60">From a new website to a full online store, faster pages and more Google traffic — pick what you need, or I&apos;ll recommend it.</p>
              <Link href="/services" className="mt-5 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">All services ↗</Link>
            </FadeUp>
          </div>
          <ServiceGrid light />
        </div>
      </section>

      <SpeedSection />

      {/* work */}
      <section aria-labelledby="work-title" className="pt-10 md:pt-16">
        <div className="container-x">
          <SectionLabel index="04" label="Selected work" />
          <div className="flex flex-wrap items-end justify-between gap-8">
            <h2 id="work-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">
              <RevealText text="Real projects," className="block" />
              <RevealText text="real results" className="serif-i block font-normal text-ember" delay={0.1} />
            </h2>
            <FadeUp className="max-w-sm text-mute">Case studies from custom apps and websites, plus 100+ sites and stores shipped on WordPress, WooCommerce and Shopify.</FadeUp>
          </div>
          <div className="mt-10 md:mt-16"><FeaturedWork projects={projectCards} arts={caseStudies.map((c) => <ProjectArt key={c.slug} project={c} />)} /></div>

          <div className="mt-24 md:mt-32">
            <FadeUp className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h3 className="text-3xl font-medium tracking-tight md:text-5xl">
                Client websites &amp; <span className="serif-i">stores</span>
              </h3>
              <Link href="/work" className="group inline-flex items-center gap-2 text-sm font-medium">
                View full portfolio <span className="transition-transform duration-500 group-hover:rotate-45">↗</span>
              </Link>
            </FadeUp>
            <ul className="grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
              {clientWork.slice(0, 6).map((w, i) => (
                <FadeUp as="li" key={w.key} delay={(i % 3) * 0.08}><WorkCard item={w} /></FadeUp>
              ))}
            </ul>
            <div className="mt-14 flex justify-center">
              <Link href="/work" className="group inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-bone/40">
                See all {clientWork.length + caseStudies.length} projects <span className="transition-transform duration-500 group-hover:translate-x-1">→</span>
              </Link>
            </div>
          </div>
        </div>
      </section>

      <div className="mt-28 md:mt-40"><AuditForm /></div>

      <section aria-labelledby="why-title" className="py-28 md:py-40">
        <div className="container-x">
          <SectionLabel index="05" label="Why work with me" />
          <h2 id="why-title" className="mb-14 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:mb-20 md:text-8xl">
            <RevealText text="Freelancer focus," className="block" />
            <RevealText text="agency quality" className="serif-i block font-normal text-ember" delay={0.1} />
          </h2>
          <WhyMe />
        </div>
      </section>

      <section aria-labelledby="process-title" className="py-20 md:py-32">
        <div className="container-x">
          <SectionLabel index="06" label="How it works" />
          <h2 id="process-title" className="mb-16 max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:mb-24 md:text-7xl">
            <RevealText text="Simple process," className="block" />
            <RevealText text="no surprises" className="serif-i block font-normal text-ember" delay={0.1} />
          </h2>
          <Process />
          <div className="mt-24 md:mt-32">
            <FadeUp className="mb-10 flex flex-wrap items-end justify-between gap-6">
              <h3 className="text-3xl font-medium tracking-tight md:text-5xl">Ways to <span className="serif-i">work together</span></h3>
              <span className="eyebrow">Projects · monthly plans · white-label</span>
            </FadeUp>
            <Engagement />
          </div>
        </div>
      </section>

      <Testimonials />

      <section aria-labelledby="faq-title" className="py-28 md:py-40">
        <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div>
            <SectionLabel index="07" label="FAQ" />
            <h2 id="faq-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text="Questions," className="block" />
              <RevealText text="answered" className="serif-i block font-normal text-ember" delay={0.1} />
            </h2>
          </div>
          <Faq items={homeFaqs} />
        </div>
      </section>

    </>
  );
}
