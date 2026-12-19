"use client";

import { useRef } from "react";
import Link from "next/link";
import { motion, useScroll, useTransform, type MotionValue } from "motion/react";
import { caseStudies, type CaseStudy } from "@/lib/site";
import ProjectArt from "./ProjectArt";

function Card({ p, i, total, progress }: { p: CaseStudy; i: number; total: number; progress: MotionValue<number> }) {
  const targetScale = 1 - (total - 1 - i) * 0.04;
  const start = i / total;
  const scale = useTransform(progress, [start, 1], [1, targetScale]);
  const dim = useTransform(progress, [start, Math.min(1, start + 1 / total)], [0, i === total - 1 ? 0 : 0.5]);

  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center" style={{ paddingTop: `calc(4.5rem + ${i * 18}px)` }}>
      <motion.article
        style={{ scale, transformOrigin: "top center" }}
        className="relative grid h-[min(78svh,720px)] w-full overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 md:grid-cols-[1fr_1.25fr]"
        aria-labelledby={`fw-${p.slug}`}
      >
        <div className="relative z-10 flex flex-col justify-between gap-6 p-6 md:p-10">
          <div>
            <div className="flex items-center justify-between font-mono text-[11px] uppercase tracking-wider text-mute">
              <span style={{ color: p.accent }}>0{i + 1} / 0{total}</span>
              <span>{p.year}</span>
            </div>
            <p className="mt-6 font-mono text-[11px] uppercase tracking-wider text-mute md:mt-10">{p.kind}</p>
            <h3 id={`fw-${p.slug}`} className="mt-2 text-4xl font-semibold tracking-[-0.045em] md:text-6xl">{p.title}</h3>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-bone/70 md:text-base">{p.summary}</p>
          </div>
          <div className="space-y-5">
            <ul className="flex flex-wrap gap-1.5" aria-label="Tech stack">
              {p.stack.map((s) => (
                <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-bone/70">{s}</li>
              ))}
            </ul>
            <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
              <Link href={`/work/${p.slug}`} data-cursor="Read" className="group inline-flex items-center gap-3 text-sm font-medium">
                <span className="grid h-10 w-10 place-items-center rounded-full text-ink transition-transform duration-500 group-hover:rotate-45" style={{ background: p.accent }}>↗</span>
                Read case study
              </Link>
              {p.live && (
                <a href={p.live} target="_blank" rel="noopener" className="text-sm text-mute underline-offset-4 transition-colors hover:text-bone hover:underline">
                  Visit live ↗
                </a>
              )}
            </div>
          </div>
        </div>
        <Link href={`/work/${p.slug}`} tabIndex={-1} aria-hidden className="relative hidden border-l border-line md:block" data-cursor="View">
          <ProjectArt project={p} />
        </Link>
        <div aria-hidden className="pointer-events-none absolute inset-0 md:hidden" style={{ background: `radial-gradient(90% 60% at 100% 0%, ${p.accent}30, transparent 60%)` }} />
        <motion.div className="pointer-events-none absolute inset-0 bg-ink" style={{ opacity: dim }} />
      </motion.article>
    </div>
  );
}

export default function FeaturedWork() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  return (
    <div ref={ref} className="relative">
      {caseStudies.map((p, i) => (
        <Card key={p.slug} p={p} i={i} total={caseStudies.length} progress={scrollYProgress} />
      ))}
    </div>
  );
}
