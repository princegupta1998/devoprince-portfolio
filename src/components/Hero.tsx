"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from "motion/react";
import { heroRoles, site } from "@/lib/site";
import { useLoaded } from "./hooks";
import Magnetic from "./Magnetic";

const ease = [0.16, 1, 0.3, 1] as const;

function SplitName({ text, show, delay = 0 }: { text: string; show: boolean; delay?: number }) {
  return (
    <span className="flex overflow-hidden" aria-hidden>
      {text.split("").map((c, i) => (
        <motion.span
          key={i}
          className="inline-block will-change-transform"
          initial={{ y: "105%", rotate: 6 }}
          animate={show ? { y: "0%", rotate: 0 } : undefined}
          transition={{ duration: 1.2, ease, delay: delay + i * 0.045 }}
        >
          {c === " " ? "\u00A0" : c}
        </motion.span>
      ))}
    </span>
  );
}

function RotatingWord() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % heroRoles.length), 2200);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex overflow-hidden align-bottom text-ember">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={heroRoles[i]}
          initial={{ y: "100%", opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: "-100%", opacity: 0 }}
          transition={{ duration: 0.6, ease }}
          className="serif-i inline-block whitespace-nowrap"
        >
          {heroRoles[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SpinBadge() {
  const text = " AVAILABLE FOR WORK • REACT • NEXT.JS • TYPESCRIPT •";
  return (
    <a href="#contact" className="group relative grid h-32 w-32 place-items-center md:h-36 md:w-36" data-cursor="Say hi" aria-label="Contact Prince Gupta">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs>
          <path id="circ" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" />
        </defs>
        <text className="fill-bone/70 font-mono" fontSize="6.2" letterSpacing="0.9">
          <textPath href="#circ">{text}</textPath>
        </text>
      </svg>
      <span className="grid h-12 w-12 place-items-center rounded-full bg-ember text-xl text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">↗</span>
    </a>
  );
}

export default function Hero() {
  const loaded = useLoaded();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const nameY = useTransform(scrollYProgress, [0, 1], ["0%", "60%"]);
  const nameScale = useTransform(scrollYProgress, [0, 1], [1, 0.9]);
  const fade = useTransform(scrollYProgress, [0, 0.7], [1, 0]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const mx = useMotionValue(50);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(255,107,44,0.12), transparent 60%)`;

  return (
    <section
      id="top"
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-8 pt-28 md:pb-10"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      {/* background */}
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ y: blobY }}>
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -right-[10%] -top-[20%] h-[70vmax] w-[70vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.28),transparent_60%)] blur-3xl" />
        <div className="absolute -left-[20%] top-[30%] h-[60vmax] w-[60vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(155,140,255,0.16),transparent_60%)] blur-3xl [animation-delay:-6s]" />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      <motion.div style={{ opacity: fade }} className="container-x relative">
        {/* top meta row */}
        <div className="mb-10 flex flex-wrap items-end justify-between gap-6 md:mb-14">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={loaded ? { opacity: 1, y: 0 } : undefined}
            transition={{ duration: 1, ease, delay: 0.7 }}
            className="max-w-xl"
          >
            <span className="mb-6 inline-flex items-center gap-2.5 rounded-full border border-line bg-ink/50 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-bone/80 backdrop-blur">
              <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#3ddc97]" />
              {site.availability}
            </span>
            <p className="text-balance text-2xl leading-[1.25] tracking-tight text-bone md:text-[2.1rem]">
              I design &amp; engineer <span className="serif-i">fast, thoughtful</span>{" "}
              <RotatingWord />
              <br className="hidden sm:block" /> with React, Next.js &amp; TypeScript.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.6, rotate: -90 }}
            animate={loaded ? { opacity: 1, scale: 1, rotate: 0 } : undefined}
            transition={{ duration: 1.2, ease, delay: 0.9 }}
            className="hidden sm:block"
          >
            <SpinBadge />
          </motion.div>
        </div>

        {/* H1: role + giant name */}
        <h1 className="relative">
          <motion.span
            className="mb-3 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.18em] text-mute md:text-xs"
            initial={{ opacity: 0 }}
            animate={loaded ? { opacity: 1 } : undefined}
            transition={{ duration: 1, delay: 0.5 }}
          >
            <span className="h-px w-8 bg-ember" />
            {site.role} — {site.location.region}, {site.location.country}
          </motion.span>
          <motion.span
            style={{ y: nameY, scale: nameScale }}
            className="block origin-bottom-left font-semibold uppercase leading-[0.82] tracking-[-0.065em]"
          >
            <span className="sr-only">Prince Gupta</span>
            <span className="block text-[25.5vw] md:hidden">
              <SplitName text="PRINCE" show={loaded} />
              <SplitName text="GUPTA" show={loaded} delay={0.15} />
            </span>
            <span className="hidden text-[12.2vw] md:block 2xl:text-[11.4rem]">
              <SplitName text="PRINCE GUPTA" show={loaded} />
            </span>
          </motion.span>
        </h1>

        {/* bottom row */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={loaded ? { opacity: 1, y: 0 } : undefined}
          transition={{ duration: 1, ease, delay: 1.1 }}
          className="mt-8 flex flex-wrap items-center justify-between gap-6 border-t border-line pt-6"
        >
          <div className="flex flex-wrap items-center gap-3">
            <Magnetic>
              <a href="#work" className="group relative inline-flex items-center gap-3 overflow-hidden rounded-full bg-bone px-6 py-3.5 text-sm font-medium text-ink">
                <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                <span className="relative">View selected work</span>
                <span className="relative transition-transform duration-500 group-hover:translate-y-0.5">↓</span>
              </a>
            </Magnetic>
            <Magnetic>
              <a href={`mailto:${site.email}`} className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3.5 text-sm transition-colors hover:border-bone/40">
                {site.email}
              </a>
            </Magnetic>
            {site.resume && (
              <a href={site.resume} target="_blank" rel="noopener" className="px-3 py-3 text-sm text-mute underline-offset-4 hover:text-bone hover:underline">
                Résumé ↗
              </a>
            )}
          </div>
          <div className="flex items-center gap-3 font-mono text-[11px] uppercase tracking-wider text-mute">
            <span>Scroll</span>
            <span className="relative block h-10 w-px overflow-hidden bg-line">
              <span className="absolute inset-x-0 top-0 h-1/2 animate-[scrollLine_1.8s_cubic-bezier(.85,0,.15,1)_infinite] bg-ember" />
            </span>
          </div>
        </motion.div>
      </motion.div>
    </section>
  );
}
