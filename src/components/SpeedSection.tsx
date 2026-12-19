"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useInView } from "motion/react";
import Link from "next/link";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

const metrics = [
  { k: "LCP", label: "Largest Contentful Paint", v: "< 2.5s" },
  { k: "INP", label: "Interaction to Next Paint", v: "< 200ms" },
  { k: "CLS", label: "Cumulative Layout Shift", v: "< 0.1" },
];

const checklist = [
  "Next-gen images (WebP / AVIF) & lazy loading",
  "Critical CSS and deferred scripts",
  "Server, page & browser caching",
  "Cloudflare CDN worldwide",
  "Plugin / app bloat removed",
  "Fonts self-hosted & preloaded",
];

function Gauge() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-15%" });
  const [n, setN] = useState(0);
  const target = 95;
  useEffect(() => {
    if (!inView) return;
    const s = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - s) / 1800);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  const r = 88;
  const c = 2 * Math.PI * r;
  const color = n >= 90 ? "#3ddc97" : n >= 50 ? "#ffc24b" : "#ff5a5a";
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[340px]">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(236,232,225,0.08)" strokeWidth="10" />
        <circle cx="100" cy="100" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * n) / 100} style={{ transition: "stroke .3s" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="text-7xl font-semibold tabular-nums tracking-[-0.06em] md:text-8xl" style={{ color }}>{n}</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-mute">Performance target</div>
        </div>
      </div>
      <motion.div
        className="absolute -right-2 top-6 rounded-full bg-[#3ddc97] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink md:-right-6"
        initial={{ scale: 0, rotate: -20 }}
        animate={inView ? { scale: 1, rotate: 6 } : undefined}
        transition={{ delay: 1.6, type: "spring", stiffness: 300, damping: 14 }}
      >
        Core Web Vitals ✓
      </motion.div>
    </div>
  );
}

export default function SpeedSection({ index = "03" }: { index?: string }) {
  return (
    <section id="speed" aria-labelledby="speed-title" className="relative overflow-hidden py-28 md:py-40">
      <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 h-[70vmax] w-[70vmax] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[radial-gradient(circle,rgba(61,220,151,0.08),transparent_60%)]" />
      <div className="container-x relative">
        <SectionLabel index={index} label="Performance" />
        <div className="grid items-center gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-24">
          <div>
            <h2 id="speed-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text="Super-fast" className="serif-i block font-normal text-ember" />
              <RevealText text="websites, by default." className="block" delay={0.1} />
            </h2>
            <FadeUp className="mt-8 max-w-xl text-lg leading-relaxed text-bone/70">
              Slow pages lose customers and rankings. Every site I build — or fix — is tuned for speed before it goes live, so it loads instantly on a phone in a busy market, not just on office Wi-Fi.
            </FadeUp>
            <ul className="mt-10 grid gap-3 sm:grid-cols-2">
              {checklist.map((c, i) => (
                <FadeUp as="li" key={c} delay={i * 0.05} y={16} className="flex items-start gap-3 text-bone/85">
                  <span className="mt-1 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-[#3ddc97]/15 text-[11px] text-[#3ddc97]">✓</span>
                  {c}
                </FadeUp>
              ))}
            </ul>
            <FadeUp className="mt-10">
              <Link href="/services/speed-optimisation" className="group inline-flex items-center gap-3 text-sm font-medium">
                <span className="grid h-10 w-10 place-items-center rounded-full bg-[#3ddc97] text-ink transition-transform duration-500 group-hover:rotate-45">↗</span>
                Speed up my existing website
              </Link>
            </FadeUp>
          </div>
          <FadeUp>
            <div className="rounded-[1.75rem] border border-line bg-ink-2 p-8 md:p-10">
              <Gauge />
              <div className="mt-8 grid grid-cols-3 gap-2">
                {metrics.map((m) => (
                  <div key={m.k} className="rounded-xl border border-line p-3 text-center">
                    <div className="font-mono text-[11px] text-mute" title={m.label}>{m.k}</div>
                    <div className="mt-1 text-sm font-medium text-[#3ddc97] md:text-base">{m.v}</div>
                  </div>
                ))}
              </div>
              <p className="mt-4 text-center font-mono text-[10px] uppercase tracking-wider text-dim">Google&apos;s “good” thresholds — what every build aims for</p>
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
