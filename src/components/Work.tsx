"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { projects, tools, type Project } from "@/lib/site";
import ProjectArt from "./ProjectArt";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

function Card({ p, i, total, progress }: { p: Project; i: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - i) * 0.04;
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.5]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center" style={{ paddingTop: `calc(4.5rem + ${i * 18}px)` }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="relative grid h-[min(78svh,720px)] w-full overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 md:grid-cols-[1fr_1.25fr]"
        aria-labelledby={`p-${p.slug}`}
      >
        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 md:p-10">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-mute">
              <span style={{ color: p.accent }}>{p.index} / 0{total}</span>
              <span>{p.year}</span>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-mute md:mt-10">{p.kind}</p>
            <h3 id={`p-${p.slug}`} className="mt-2 text-4xl font-semibold tracking-[-0.045em] md:text-6xl">{p.title}</h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-bone/70 md:text-base">{p.summary}</p>
            <ul className="mt-5 hidden space-y-1.5 text-sm text-bone/80 sm:block">
              {p.highlights.map((h) => (
                <li key={h} className="flex items-center gap-2.5">
                  <span className="h-1 w-1 rounded-full" style={{ background: p.accent }} />
                  {h}
                </li>
              ))}
            </ul>
          </div>
          <div className="space-y-5">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-bone/70">{s}</li>
              ))}
            </ul>
            {p.live ? (
              <a
                href={p.live}
                target="_blank"
                rel="noopener"
                data-cursor="Visit"
                className="group inline-flex items-center gap-3 text-sm font-medium"
              >
                <span className="grid h-10 w-10 place-items-center rounded-full text-ink transition-transform duration-500 group-hover:rotate-45" style={{ background: p.accent }}>↗</span>
                <span className="relative">
                  Visit live site
                  <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-bone transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                </span>
              </a>
            ) : (
              <p className="inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-mute" /> {p.note}
              </p>
            )}
          </div>
        </div>
        <div className="relative hidden border-l border-line md:block" data-cursor={p.live ? "Visit" : undefined}>
          <ProjectArt project={p} />
        </div>
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 md:hidden"
          style={{ background: `radial-gradient(90% 60% at 100% 0%, ${p.accent}30, transparent 60%)` }}
        />
        <motion.div className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

export default function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });

  return (
    <section id="work" aria-labelledby="work-title" className="relative pt-28 md:pt-40">
      <div className="container-x">
        <SectionLabel index="02" label="Selected work" />
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="work-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">
            <RevealText text="Products I've" className="block" />
            <span className="block">
              <RevealText text="designed &" className="serif-i font-normal text-ember" delay={0.1} />{" "}
              <RevealText text="built" delay={0.2} />
            </span>
          </h2>
          <FadeUp className="max-w-sm text-mute">
            Custom React and Next.js applications — from public developer tools to the internal platforms that run a business.
          </FadeUp>
        </div>

        <div ref={ref} className="relative mt-10 md:mt-16">
          {projects.map((p, i) => (
            <Card key={p.slug} p={p} i={i} total={projects.length} progress={scrollYProgress} />
          ))}
        </div>

        <div className="mt-10 md:mt-20">
          <FadeUp className="mb-8 flex items-center justify-between">
            <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
              Tools &amp; <span className="serif-i">internals</span>
            </h3>
            <span className="eyebrow">Built for real teams</span>
          </FadeUp>
          <div className="grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-4">
            {tools.map((t, i) => (
              <FadeUp key={t.title} delay={i * 0.06} className="group relative h-full bg-ink p-7 transition-colors duration-500 hover:bg-ink-2">
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[11px] text-mute">{t.tag}</span>
                  <span className="text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span>
                </div>
                <h4 className="mt-10 text-xl font-medium tracking-tight">{t.title}</h4>
                <p className="mt-2 text-sm leading-relaxed text-mute">{t.body}</p>
              </FadeUp>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
