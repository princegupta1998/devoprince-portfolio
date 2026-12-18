"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { site, nav } from "@/lib/site";
import { RevealText, FadeUp, SectionLabel } from "./Reveal";
import Magnetic from "./Magnetic";
import Clock from "./Clock";

export default function Contact() {
  const [copied, setCopied] = useState(false);
  const copy = async () => {
    try {
      await navigator.clipboard.writeText(site.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${site.email}`;
    }
  };

  return (
    <footer id="contact" aria-labelledby="contact-title" className="relative overflow-hidden rounded-t-[2rem] border-t border-line bg-ink-2 pt-24 md:rounded-t-[3rem] md:pt-36">
      <div aria-hidden className="pointer-events-none absolute -bottom-1/3 left-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.18),transparent_55%)] blur-3xl" />
      <div className="container-x relative">
        <SectionLabel index="08" label="Contact" />
        <h2 id="contact-title" className="text-[13vw] font-semibold leading-[0.88] tracking-[-0.06em] md:text-[9.5vw] 2xl:text-[10rem]">
          <RevealText text="Let's build" className="block" />
          <span className="block">
            <RevealText text="something" className="serif-i font-normal text-ember" delay={0.1} />{" "}
            <RevealText text="great." delay={0.2} />
          </span>
        </h2>

        <FadeUp className="mt-12 flex flex-col gap-8 md:mt-16 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-bone/70">
            Hiring for a frontend role, or have a product that needs building? Tell me about it — I usually reply within a day.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic strength={0.25}>
              <button
                onClick={copy}
                data-cursor={copied ? "Copied" : "Copy"}
                className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-bone px-7 py-4 text-base font-medium text-ink md:text-lg"
              >
                <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                <span className="relative">{site.email}</span>
                <span className="relative inline-flex h-5 w-14 justify-center overflow-hidden font-mono text-[11px] uppercase">
                  <AnimatePresence mode="wait" initial={false}>
                    <motion.span key={copied ? "c" : "n"} initial={{ y: 14 }} animate={{ y: 2 }} exit={{ y: -14 }} transition={{ duration: 0.25 }}>
                      {copied ? "Copied" : "Copy"}
                    </motion.span>
                  </AnimatePresence>
                </span>
              </button>
            </Magnetic>
            <Magnetic strength={0.25}>
              <a href={`mailto:${site.email}?subject=Project%20enquiry`} className="inline-flex items-center gap-2 rounded-full border border-line px-7 py-4 text-base transition-colors hover:border-bone/40 md:text-lg">
                Send an email ↗
              </a>
            </Magnetic>
          </div>
        </FadeUp>

        <div className="mt-24 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 md:mt-32 lg:grid-cols-4">
          <div>
            <p className="eyebrow mb-4">Socials</p>
            <ul className="space-y-2">
              {site.socials.map((s) => (
                <li key={s.label}>
                  <a href={s.href} target="_blank" rel="me noopener" className="group inline-flex items-center gap-2 text-bone/80 transition-colors hover:text-bone">
                    <span className="relative">
                      {s.label}
                      <span className="absolute -bottom-0.5 left-0 h-px w-full origin-right scale-x-0 bg-ember transition-transform duration-500 group-hover:origin-left group-hover:scale-x-100" />
                    </span>
                    <span className="text-mute transition-transform duration-500 group-hover:rotate-45">↗</span>
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Navigate</p>
            <ul className="space-y-2">
              {nav.map((n) => (
                <li key={n.href}><a href={n.href} className="text-bone/80 transition-colors hover:text-ember">{n.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Based in</p>
            <address className="not-italic text-bone/80">
              {site.location.city}, {site.location.region}<br />{site.location.country} · Working worldwide
            </address>
          </div>
          <div>
            <p className="eyebrow mb-4">Local time</p>
            <p className="text-bone/80"><Clock /> IST</p>
          </div>
        </div>

        <div className="relative mt-20 select-none overflow-hidden" aria-hidden>
          <motion.p
            initial={{ y: "60%" }}
            whileInView={{ y: "0%" }}
            viewport={{ once: true }}
            transition={{ duration: 1.4, ease: [0.16, 1, 0.3, 1] }}
            className="text-center text-[17.5vw] font-semibold leading-[0.78] tracking-[-0.07em] text-bone/[0.06] 2xl:text-[16rem]"
          >
            devoprince
          </motion.p>
        </div>

        <div className="flex flex-col items-center justify-between gap-4 border-t border-line py-6 font-mono text-[11px] uppercase tracking-wider text-mute sm:flex-row">
          <p>© {new Date().getFullYear()} {site.name} · {site.brand}</p>
          <p>Built with Next.js, TypeScript &amp; Motion</p>
          <a href="#top" className="group inline-flex items-center gap-2 hover:text-bone">
            Back to top <span className="transition-transform duration-500 group-hover:-translate-y-1">↑</span>
          </a>
        </div>
      </div>
    </footer>
  );
}
