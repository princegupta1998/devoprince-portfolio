"use client";

import { motion } from "motion/react";
import { RevealText } from "./Reveal";
import Breadcrumbs from "./Breadcrumbs";

/** Hero for inner pages: breadcrumbs, eyebrow, big title (one H1), lead and actions. */
export default function PageHero({
  eyebrow, title, accent, lead, crumbs, children, aside,
}: {
  eyebrow: string;
  title: string;
  accent?: string;
  lead?: string;
  crumbs: { name: string; href?: string }[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -right-[15%] -top-[30%] h-[60vmax] w-[60vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.2),transparent_60%)] blur-3xl" />
      </div>
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end" : ""}>
          <div>
            <motion.p initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8 }} className="mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
              <span className="h-px w-8 bg-ember" /> {eyebrow}
            </motion.p>
            <h1 className="max-w-5xl text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-[5.6rem]">
              <RevealText text={title} />
              {accent && (
                <>
                  {" "}
                  <RevealText text={accent} className="serif-i font-normal text-ember" delay={0.15} />
                </>
              )}
            </h1>
            {lead && (
              <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.4, ease: [0.16, 1, 0.3, 1] }} className="mt-8 max-w-2xl text-lg leading-relaxed text-bone/70 md:text-xl">
                {lead}
              </motion.p>
            )}
            {children && (
              <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.55, ease: [0.16, 1, 0.3, 1] }} className="mt-10 flex flex-wrap gap-3">
                {children}
              </motion.div>
            )}
          </div>
          {aside && (
            <motion.div initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}>
              {aside}
            </motion.div>
          )}
        </div>
      </div>
    </section>
  );
}
