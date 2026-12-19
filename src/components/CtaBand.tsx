"use client";

import { motion } from "motion/react";
import { waLink } from "@/lib/lead";
import Btn from "./Btn";
import { WhatsAppIcon } from "./Icon";
import { RevealText } from "./Reveal";

/** Bright ember call-to-action band used between sections. */
export default function CtaBand({
  title = "Let's build something that brings you customers.",
  sub = "Free discovery call · fixed quote · no obligation",
  service,
}: { title?: string; sub?: string; service?: string }) {
  const href = service ? `/contact?service=${service}` : "/contact";
  return (
    <section className="container-x py-16 md:py-24" aria-label="Call to action">
      <motion.div
        initial={{ clipPath: "inset(12% 6% 12% 6% round 40px)" }}
        whileInView={{ clipPath: "inset(0% 0% 0% 0% round 32px)" }}
        viewport={{ once: true, margin: "-10%" }}
        transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative overflow-hidden bg-ember px-6 py-14 text-ink md:px-16 md:py-20"
      >
        <div aria-hidden className="absolute -right-24 -top-24 h-80 w-80 animate-blob rounded-full bg-white/25 blur-3xl" />
        <div aria-hidden className="absolute -bottom-32 left-1/3 h-80 w-80 animate-blob rounded-full bg-[#ffb48f]/50 blur-3xl [animation-delay:-8s]" />
        <div className="relative flex flex-col gap-10 md:flex-row md:items-end md:justify-between">
          <div className="max-w-3xl">
            <p className="font-mono text-[11px] uppercase tracking-wider text-ink/70">{sub}</p>
            <h2 className="mt-4 text-4xl font-semibold leading-[0.98] tracking-[-0.045em] md:text-6xl">
              <RevealText text={title} />
            </h2>
          </div>
          <div className="flex shrink-0 flex-wrap gap-3">
            <Btn href={href} variant="dark" cursor="Quote">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
            <Btn href={waLink()} variant="whatsapp" cursor="Chat"><WhatsAppIcon className="h-4 w-4" /> WhatsApp</Btn>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
