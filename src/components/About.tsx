"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useScroll, useTransform, useInView, type MotionValue } from "motion/react";
import { about, stats } from "@/lib/site";
import { SectionLabel, FadeUp } from "./Reveal";

function Word({ children, progress, range }: { children: string; progress: MotionValue<number>; range: [number, number] }) {
  const opacity = useTransform(progress, range, [0.14, 1]);
  return (
    <span className="relative mr-[0.25em] inline-block">
      <motion.span style={{ opacity }}>{children}</motion.span>
    </span>
  );
}

function ScrollParagraph({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.45"] });
  const words = text.split(" ");
  return (
    <p ref={ref} className="text-balance text-[1.75rem] font-medium leading-[1.18] tracking-[-0.03em] sm:text-4xl md:text-5xl lg:text-[3.6rem]">
      {words.map((w, i) => {
        const start = i / words.length;
        return (
          <Word key={i} progress={scrollYProgress} range={[start, start + 1 / words.length]}>
            {w}
          </Word>
        );
      })}
    </p>
  );
}

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [n, setN] = useState(0);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    const d = 1600;
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / d);
      setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
  return (
    <span ref={ref} className="tabular-nums">
      {inView ? n : value}
      <span className="text-ember">{suffix}</span>
    </span>
  );
}

export default function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="relative py-28 md:py-44">
      <div className="container-x">
        <SectionLabel index="01" label="About" />
        <h2 id="about-title" className="sr-only">About Prince Gupta — frontend & full stack developer in India</h2>
        <ScrollParagraph text={about.lead} />

        <div className="mt-20 grid gap-px overflow-hidden rounded-2xl border border-line bg-line md:mt-28 md:grid-cols-3">
          {about.points.map((p, i) => (
            <FadeUp key={p.title} delay={i * 0.08} className="group relative bg-ink p-8 transition-colors duration-500 hover:bg-ink-2 md:p-10">
              <span className="font-mono text-xs text-ember">0{i + 1}</span>
              <h3 className="mt-10 text-2xl font-medium tracking-tight">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-mute">{p.body}</p>
              <span className="absolute bottom-0 left-0 h-px w-0 bg-ember transition-all duration-700 group-hover:w-full" />
            </FadeUp>
          ))}
        </div>

        <dl className="mt-20 grid grid-cols-2 gap-y-12 md:mt-28 md:grid-cols-4">
          {stats.map((s, i) => (
            <FadeUp key={s.label} delay={i * 0.08} className="border-l border-line pl-5 md:pl-8">
              <dt className="sr-only">{s.label}</dt>
              <dd className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
                <Counter value={s.value} suffix={s.suffix} />
              </dd>
              <dd className="mt-3 max-w-[14ch] text-sm text-mute">{s.label}</dd>
            </FadeUp>
          ))}
        </dl>
      </div>
    </section>
  );
}
