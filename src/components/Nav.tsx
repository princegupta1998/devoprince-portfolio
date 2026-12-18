"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence, useScroll, useMotionValueEvent, useSpring } from "motion/react";
import { nav, site } from "@/lib/site";
import Scramble from "./Scramble";
import Magnetic from "./Magnetic";
import Clock from "./Clock";
import { useLoaded } from "./hooks";

export default function Nav() {
  const loaded = useLoaded();
  const [open, setOpen] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const { scrollY, scrollYProgress } = useScroll();
  const progress = useSpring(scrollYProgress, { stiffness: 120, damping: 30 });

  useMotionValueEvent(scrollY, "change", (v) => {
    const prev = scrollY.getPrevious() ?? 0;
    setHidden(v > prev && v > 400 && !open);
    setScrolled(v > 40);
  });

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <>
      <motion.div className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left bg-ember" style={{ scaleX: progress }} aria-hidden />
      <motion.header
        initial={{ y: -100 }}
        animate={{ y: loaded && !hidden ? 0 : -100 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
        className="fixed inset-x-0 top-0 z-[65]"
      >
        <div className={`container-x flex items-center justify-between py-4 transition-[background,backdrop-filter] duration-500 md:py-5 ${scrolled ? "backdrop-blur-xl" : ""}`}>
          <a href="#top" className="group flex items-center gap-2.5" aria-label={`${site.name} — home`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-line serif-i text-xl transition-colors group-hover:border-ember group-hover:text-ember">
              p<span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-ember" />
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              Prince Gupta<span className="text-mute"> / devoprince</span>
            </span>
          </a>

          <nav aria-label="Primary" className="hidden items-center gap-1 rounded-full border border-line bg-ink/60 px-2 py-1.5 backdrop-blur-xl md:flex">
            {nav.map((n) => (
              <a key={n.href} href={n.href} className="rounded-full px-4 py-1.5 font-mono text-[12px] uppercase tracking-wider text-mute transition-colors hover:bg-bone/5 hover:text-bone">
                <Scramble text={n.label} />
              </a>
            ))}
          </nav>

          <div className="flex items-center gap-4">
            <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute lg:flex">
              IN <Clock />
            </span>
            <Magnetic className="hidden md:inline-block">
              <a href="#contact" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-bone px-5 py-2.5 text-sm font-medium text-ink">
                <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                <span className="relative">Let&apos;s talk</span>
                <span className="relative transition-transform duration-500 group-hover:rotate-45">↗</span>
              </a>
            </Magnetic>
            <button
              onClick={() => setOpen((o) => !o)}
              className="relative z-[80] grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/70 backdrop-blur md:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {open && (
          <motion.div
            id="mobile-menu"
            className="fixed inset-0 z-[75] flex flex-col justify-between bg-ink-2 px-6 pb-10 pt-28 md:hidden"
            initial={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 44px) 40px)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 44px) 40px)" }}
            transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1] }}
          >
            <nav aria-label="Mobile" className="flex flex-col">
              {nav.map((n, i) => (
                <div key={n.href} className="overflow-hidden border-b border-line">
                  <motion.a
                    href={n.href}
                    onClick={() => setOpen(false)}
                    initial={{ y: "100%" }}
                    animate={{ y: 0 }}
                    transition={{ delay: 0.25 + i * 0.06, duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                    className="flex items-baseline justify-between py-4 text-5xl font-semibold tracking-[-0.04em]"
                  >
                    {n.label}
                    <span className="font-mono text-xs text-mute">0{i + 1}</span>
                  </motion.a>
                </div>
              ))}
            </nav>
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.6 }} className="space-y-4">
              <a href={`mailto:${site.email}`} className="block text-lg">{site.email}</a>
              <div className="flex flex-wrap gap-x-5 gap-y-2 font-mono text-xs uppercase tracking-wider text-mute">
                {site.socials.map((s) => (
                  <a key={s.label} href={s.href} target="_blank" rel="noopener noreferrer">{s.label}</a>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
