"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { faqs } from "@/lib/site";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

export default function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <section id="faq" aria-labelledby="faq-title" className="relative py-28 md:py-40">
      <div className="container-x grid gap-14 lg:grid-cols-[0.8fr_1.2fr] lg:gap-24">
        <div>
          <SectionLabel index="07" label="FAQ" />
          <h2 id="faq-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
            <RevealText text="Questions," className="block" />
            <RevealText text="answered" className="serif-i block font-normal text-ember" delay={0.1} />
          </h2>
        </div>
        <div className="border-t border-line">
          {faqs.map((f, i) => {
            const on = open === i;
            return (
              <FadeUp key={f.q} delay={i * 0.04} y={20} className="border-b border-line">
                <h3>
                  <button
                    id={`faq-q-${i}`}
                    aria-expanded={on}
                    aria-controls={`faq-a-${i}`}
                    onClick={() => setOpen(on ? null : i)}
                    className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
                  >
                    <span className={`text-xl font-medium tracking-tight transition-colors md:text-2xl ${on ? "text-bone" : "text-bone/75 group-hover:text-bone"}`}>{f.q}</span>
                    <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${on ? "border-ember bg-ember text-ink" : "border-line"}`} aria-hidden>
                      <span className="absolute h-px w-3.5 bg-current" />
                      <motion.span className="absolute h-3.5 w-px bg-current" animate={{ rotate: on ? 90 : 0, opacity: on ? 0 : 1 }} />
                    </span>
                  </button>
                </h3>
                <motion.div
                  id={`faq-a-${i}`}
                  role="region"
                  aria-labelledby={`faq-q-${i}`}
                  initial={false}
                  animate={{ height: on ? "auto" : 0, opacity: on ? 1 : 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="overflow-hidden"
                >
                  <p className="max-w-2xl pb-7 leading-relaxed text-mute">{f.a}</p>
                </motion.div>
              </FadeUp>
            );
          })}
        </div>
      </div>
    </section>
  );
}
