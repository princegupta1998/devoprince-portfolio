"use client";

import { useRef } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { experience } from "@/lib/site";
import { FadeUp } from "./Reveal";

export default function Timeline() {
  const ref = useRef<HTMLOListElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.7", "end 0.6"] });
  const h = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);
  return (
    <ol ref={ref} className="relative pl-8 md:pl-12">
      <span className="absolute bottom-0 left-[5px] top-2 w-px bg-line" aria-hidden />
      <motion.span className="absolute left-[5px] top-2 w-px bg-ember" style={{ height: h }} aria-hidden />
      {experience.map((e, i) => (
        <FadeUp as="li" key={e.role + e.period} className="relative pb-14 last:pb-0">
          <span className={`absolute -left-8 top-2 h-[11px] w-[11px] rounded-full border md:-left-12 ${i === 0 ? "border-ember bg-ember" : "border-mute bg-ink"}`} aria-hidden />
          <p className="font-mono text-[11px] uppercase tracking-wider text-mute">{e.period}</p>
          <h3 className="mt-2 text-3xl font-medium tracking-[-0.03em] md:text-4xl">{e.role}</h3>
          <p className="mt-1 text-lg text-bone/80"><span className="serif-i text-xl">at</span> {e.company}</p>
          <p className="mt-4 max-w-xl leading-relaxed text-mute">{e.body}</p>
        </FadeUp>
      ))}
    </ol>
  );
}
