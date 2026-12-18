"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { services, workflow } from "@/lib/site";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

export default function Services() {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.6"] });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);

  return (
    <section id="services" aria-labelledby="services-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="04" label="Services" />
        <h2 id="services-title" className="max-w-5xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">
          <RevealText text="What I can" className="block" />
          <RevealText text="build for you" className="serif-i block font-normal text-ember" delay={0.1} />
        </h2>

        <div className="mt-16 border-t border-line md:mt-24">
          {services.map((s, i) => (
            <FadeUp key={s.n} delay={i * 0.05} y={30}>
              <article className="group relative grid gap-4 overflow-hidden border-b border-line py-8 md:grid-cols-[6rem_1.1fr_1fr] md:items-center md:gap-10 md:py-12">
                <span className="absolute inset-0 -z-0 origin-left scale-x-0 bg-gradient-to-r from-ember/[0.08] to-transparent transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-x-100" />
                <span className="relative font-mono text-sm text-ember">{s.n}</span>
                <h3 className="relative text-3xl font-medium tracking-[-0.035em] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-x-3 md:text-5xl">
                  {s.title}
                </h3>
                <div className="relative">
                  <p className="leading-relaxed text-mute">{s.body}</p>
                  <ul className="mt-4 flex flex-wrap gap-1.5">
                    {s.tags.map((t) => (
                      <li key={t} className="rounded-full border border-line px-3 py-1 font-mono text-[11px] text-bone/70">{t}</li>
                    ))}
                  </ul>
                </div>
              </article>
            </FadeUp>
          ))}
        </div>

        <div ref={ref} className="mt-20 md:mt-28">
          <FadeUp className="mb-10 flex items-center justify-between">
            <h3 className="text-2xl font-medium tracking-tight md:text-3xl">How a project <span className="serif-i">flows</span></h3>
            <span className="eyebrow hidden sm:inline">Clear steps · no surprises</span>
          </FadeUp>
          <div className="relative">
            <div className="absolute left-0 right-0 top-[11px] hidden h-px bg-line md:block" />
            <motion.div className="absolute left-0 right-0 top-[11px] hidden h-px origin-left bg-ember md:block" style={{ scaleX: lineScale }} />
            <ol className="relative grid gap-8 md:grid-cols-5 md:gap-6">
              {workflow.map((p, i) => (
                <FadeUp as="li" key={p} delay={i * 0.1} y={20} className="flex items-center gap-4 md:block">
                  <>
                    <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full border border-ember bg-ink">
                      <span className="h-2 w-2 rounded-full bg-ember" />
                    </span>
                    <div className="md:mt-6">
                      <span className="font-mono text-[11px] text-mute">[{String(i + 1).padStart(2, "0")}]</span>
                      <p className="text-2xl font-medium tracking-tight">{p}</p>
                    </div>
                  </>
                </FadeUp>
              ))}
            </ol>
          </div>
        </div>
      </div>
    </section>
  );
}
