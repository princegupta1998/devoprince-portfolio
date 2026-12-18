"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { experience, education } from "@/lib/site";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

export default function Experience() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section id="experience" aria-labelledby="exp-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="06" label="Experience" />
        <div className="grid gap-16 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
          <div className="lg:sticky lg:top-32 lg:self-start">
            <h2 id="exp-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text="Four years" className="block" />
              <RevealText text="in production" className="serif-i block font-normal text-ember" delay={0.1} />
            </h2>
            <FadeUp className="mt-8 max-w-sm text-mute">
              From intern to full stack developer and team lead — shipping client work every week since 2022.
            </FadeUp>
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

          <ol ref={ref} className="relative pl-8 md:pl-12">
            <span className="absolute bottom-0 left-[5px] top-2 w-px bg-line" aria-hidden />
            <motion.span className="absolute left-[5px] top-2 w-px bg-ember" style={{ height: h }} aria-hidden />
            {experience.map((e, i) => (
              <FadeUp as="li" key={e.role + e.period} delay={0.05} className="relative pb-14 last:pb-0">
                <>
                  <span className={`absolute -left-8 top-2 h-[11px] w-[11px] rounded-full border md:-left-12 ${i === 0 ? "border-ember bg-ember" : "border-mute bg-ink"}`} aria-hidden />
                  <p className="font-mono text-[11px] uppercase tracking-wider text-mute">{e.period}</p>
                  <h3 className="mt-2 text-3xl font-medium tracking-[-0.03em] md:text-4xl">{e.role}</h3>
                  <p className="mt-1 text-lg text-bone/80">
                    <span className="serif-i text-xl">at</span> {e.company}
                  </p>
                  <p className="mt-4 max-w-xl leading-relaxed text-mute">{e.body}</p>
                </>
              </FadeUp>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
