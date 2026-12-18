"use client";

import { useRef } from "react";
import { motion } from "motion/react";
import { stack } from "@/lib/site";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

const featured = ["React", "Next.js", "TypeScript", "Tailwind CSS", "Supabase", "Node.js", "PostgreSQL", "Motion", "Figma", "Vercel", "shadcn/ui", "Git & GitHub"];

export default function Stack() {
  const box = useRef<HTMLDivElement>(null);

  return (
    <section id="stack" aria-labelledby="stack-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="05" label="Toolkit" />
        <div className="grid gap-14 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
          <div>
            <h2 id="stack-title" className="text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-7xl">
              <RevealText text="The" />{" "}
              <RevealText text="stack" className="serif-i font-normal text-ember" delay={0.05} />
              <RevealText text="behind the work" className="block" delay={0.1} />
            </h2>
            <div className="mt-12 space-y-10">
              {Object.entries(stack).map(([group, items], gi) => (
                <FadeUp key={group} delay={gi * 0.08}>
                  <h3 className="eyebrow mb-4">{group}</h3>
                  <ul className="flex flex-wrap gap-x-4 gap-y-2 text-lg text-bone/85">
                    {items.map((t, i) => (
                      <li key={t} className="flex items-center gap-4">
                        {t}
                        {i < items.length - 1 && <span className="h-1 w-1 rounded-full bg-dim" aria-hidden />}
                      </li>
                    ))}
                  </ul>
                </FadeUp>
              ))}
            </div>
          </div>

          <FadeUp>
            <div
              ref={box}
              className="relative h-[460px] overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 md:h-[560px]"
              aria-label="Interactive playground: drag the technology chips"
            >
              <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
              <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute">
                <span className="h-1.5 w-1.5 rounded-full bg-ember" /> Drag to play
              </div>
              <div className="absolute bottom-5 right-5 font-mono text-[11px] text-dim">guest@devoprince:~$ npm run build_</div>
              {featured.map((t, i) => {
                const col = i % 3;
                const row = Math.floor(i / 3);
                const accent = i === 0 || i === 2 || i === 4;
                return (
                  <motion.button
                    key={t}
                    type="button"
                    drag
                    dragConstraints={box}
                    dragElastic={0.25}
                    dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
                    whileDrag={{ scale: 1.12, rotate: 0, zIndex: 10 }}
                    whileHover={{ scale: 1.05 }}
                    initial={{ opacity: 0, y: -120, rotate: (i % 2 ? 1 : -1) * (6 + (i % 4) * 3) }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ type: "spring", stiffness: 120, damping: 12, delay: i * 0.06 }}
                    className={`absolute cursor-grab touch-none select-none rounded-full border px-3.5 py-2 text-sm font-medium active:cursor-grabbing md:px-5 md:py-3 md:text-lg ${
                      accent ? "border-transparent bg-ember text-ink" : i % 4 === 1 ? "border-transparent bg-bone text-ink" : "border-line bg-ink-3 text-bone"
                    }`}
                    style={{ left: `${8 + col * 29 + (row % 2) * 6}%`, top: `${16 + row * 19}%` }}
                    data-cursor="Drag"
                  >
                    {t}
                  </motion.button>
                );
              })}
            </div>
          </FadeUp>
        </div>
      </div>
    </section>
  );
}
