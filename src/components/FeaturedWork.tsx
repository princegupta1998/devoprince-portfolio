"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import type { ProjectCard as CaseStudy } from "@/lib/brand";

type Refs = { card: HTMLElement | null; dim: HTMLDivElement | null };

function Card({ p, i, total, art, refs }: { p: CaseStudy; i: number; total: number; art: React.ReactNode; refs: Refs }) {
  return (
    <div className="sticky top-0 flex h-[100svh] items-center justify-center" style={{ paddingTop: `calc(4.5rem + ${i * 18}px)` }}>
      <article
        ref={(el) => { refs.card = el; }}
        style={{ transformOrigin: "top center" }}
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
          {art}
        </Link>
        <div aria-hidden className="pointer-events-none absolute inset-0 md:hidden" style={{ background: `radial-gradient(90% 60% at 100% 0%, ${p.accent}30, transparent 60%)` }} />
        <div ref={(el) => { refs.dim = el; }} className="pointer-events-none absolute inset-0 bg-ink opacity-0" />
      </article>
    </div>
  );
}

/**
 * Sticky stacking cards. Earlier cards shrink and dim as later ones slide over them.
 * One passive, rAF-throttled scroll listener; `arts` are server-rendered mockups.
 */
export default function FeaturedWork({ arts, projects: caseStudies }: { arts: React.ReactNode[]; projects: CaseStudy[] }) {
  const ref = useRef<HTMLDivElement>(null);
  const refs = useRef<Refs[]>(caseStudies.map(() => ({ card: null, dim: null })));

  useEffect(() => {
    const total = caseStudies.length;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = ref.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const span = r.height - window.innerHeight;
      const p = Math.min(1, Math.max(0, -r.top / (span || 1)));
      refs.current.forEach((c, i) => {
        const start = i / total;
        const local = Math.min(1, Math.max(0, (p - start) / (1 - start || 1)));
        const scale = 1 - (total - 1 - i) * 0.04 * local;
        const d = i === total - 1 ? 0 : Math.min(1, Math.max(0, (p - start) * total)) * 0.5;
        if (c.card) c.card.style.transform = `scale(${scale})`;
        if (c.dim) c.dim.style.opacity = String(d);
      });
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); };
  }, []);

  return (
    <div ref={ref} className="relative">
      {caseStudies.map((p, i) => (
        <Card key={p.slug} p={p} i={i} total={caseStudies.length} art={arts[i]} refs={refs.current[i]} />
      ))}
    </div>
  );
}
