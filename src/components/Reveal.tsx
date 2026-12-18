"use client";

import { motion, type Variants } from "motion/react";

const ease = [0.16, 1, 0.3, 1] as const;

/** Words slide up out of a mask when scrolled into view. Keeps real text for SEO/a11y. */
export function RevealText({
  text, as = "span", className = "", delay = 0, stagger = 0.04, once = true,
}: { text: string; as?: "h1" | "h2" | "h3" | "p" | "span"; className?: string; delay?: number; stagger?: number; once?: boolean }) {
  const Tag = motion[as];
  const words = text.split(" ");
  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: stagger, delayChildren: delay } } };
  const child: Variants = { hidden: { y: "110%" }, show: { y: "0%", transition: { duration: 0.9, ease } } };
  return (
    <Tag className={className} initial="hidden" whileInView="show" viewport={{ once, margin: "0px 0px -10% 0px" }} variants={container} aria-label={text}>
      {words.map((w, i) => (
        <span key={i} aria-hidden className="inline-flex overflow-hidden pb-[0.08em] align-bottom">
          <motion.span variants={child} className="inline-block will-change-transform">
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}

export function FadeUp({
  children, delay = 0, className = "", y = 40, as = "div",
}: { children: React.ReactNode; delay?: number; className?: string; y?: number; as?: "div" | "li" | "article" | "p" }) {
  const Tag = motion[as];
  return (
    <Tag
      className={className}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "0px 0px -8% 0px" }}
      transition={{ duration: 1, ease, delay }}
    >
      {children}
    </Tag>
  );
}

export function SectionLabel({ index, label }: { index: string; label: string }) {
  return (
    <FadeUp y={16} className="mb-10 flex items-center gap-4 md:mb-16">
      <span className="font-mono text-xs text-ember">({index})</span>
      <span className="h-px w-10 bg-line" />
      <span className="eyebrow">{label}</span>
    </FadeUp>
  );
}
