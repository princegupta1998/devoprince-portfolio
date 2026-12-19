"use client";

import { useEffect, useRef, useState } from "react";
import { motion, AnimatePresence, useScroll, useTransform, useMotionValue, useSpring, useMotionTemplate } from "motion/react";
import { site } from "@/lib/site";
import Link from "next/link";
import { useLoaded } from "../hooks";
import Btn from "../Btn";

const ease = [0.16, 1, 0.3, 1] as const;
const words = ["websites", "Shopify stores", "WooCommerce stores", "web apps", "landing pages"];

function Line({ children, show, delay }: { children: React.ReactNode; show: boolean; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <motion.span className="block will-change-transform" initial={{ y: "110%", rotate: 3 }} animate={show ? { y: "0%", rotate: 0 } : undefined} transition={{ duration: 1.2, ease, delay }}>
        {children}
      </motion.span>
    </span>
  );
}

function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-flex h-[1.02em] overflow-hidden align-bottom">
      <AnimatePresence mode="popLayout" initial={false}>
        <motion.span
          key={words[i]}
          initial={{ y: "100%" }}
          animate={{ y: "0%" }}
          exit={{ y: "-100%" }}
          transition={{ duration: 0.7, ease }}
          className="inline-block whitespace-nowrap"
        >
          {words[i]}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function SpinBadge() {
  const text = " FREE QUOTE • FAST REPLY • 5+ YEARS • 100+ SITES •";
  return (
    <Link href="/contact" className="group relative grid h-32 w-32 place-items-center md:h-36 md:w-36" data-cursor="Quote" aria-label="Get a free quote">
      <svg viewBox="0 0 100 100" className="absolute inset-0 h-full w-full animate-[spin_18s_linear_infinite] motion-reduce:animate-none" aria-hidden>
        <defs><path id="hcirc" d="M50,50 m-40,0 a40,40 0 1,1 80,0 a40,40 0 1,1 -80,0" /></defs>
        <text className="fill-bone/70 font-mono" fontSize="6.6" letterSpacing="1"><textPath href="#hcirc">{text}</textPath></text>
      </svg>
      <span className="grid h-14 w-14 place-items-center rounded-full bg-ember text-2xl text-ink transition-transform duration-500 group-hover:rotate-45 group-hover:scale-110">↗</span>
    </Link>
  );
}

export default function Hero() {
  const loaded = useLoaded();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "25%"]);
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0]);
  const blobY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);

  const mx = useMotionValue(60);
  const my = useMotionValue(40);
  const sx = useSpring(mx, { stiffness: 60, damping: 20 });
  const sy = useSpring(my, { stiffness: 60, damping: 20 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${sx}% ${sy}%, rgba(255,107,44,0.13), transparent 60%)`;

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-10 pt-32"
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect();
        mx.set(((e.clientX - r.left) / r.width) * 100);
        my.set(((e.clientY - r.top) / r.height) * 100);
      }}
    >
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ y: blobY }}>
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -right-[10%] -top-[20%] h-[70vmax] w-[70vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.28),transparent_60%)] blur-3xl" />
        <div className="absolute -left-[20%] top-[30%] h-[60vmax] w-[60vmax] animate-blob rounded-full bg-[radial-gradient(circle,rgba(155,140,255,0.15),transparent_60%)] blur-3xl [animation-delay:-6s]" />
      </motion.div>
      <motion.div aria-hidden className="pointer-events-none absolute inset-0" style={{ background: spotlight }} />

      <motion.div style={{ opacity: fade, y }} className="container-x relative">
        <motion.div initial={{ opacity: 0, y: 16 }} animate={loaded ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 0.9, ease, delay: 0.2 }} className="flex flex-wrap items-center gap-3">
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink/50 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-bone/80 backdrop-blur">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#3ddc97]" /> {site.availability}
          </span>
          <h1 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            Prince Gupta — Freelance Web Developer in India
          </h1>
        </motion.div>

        <p className="mt-8 text-[13.5vw] font-semibold leading-[0.9] tracking-[-0.06em] sm:text-[11vw] md:text-[8.6vw] 2xl:text-[9.5rem]" aria-label="Super-fast websites, Shopify stores, WooCommerce stores and web apps that grow your business.">
          <span aria-hidden>
            <Line show={loaded} delay={0.1}><span className="serif-i font-normal text-ember">Super-fast</span></Line>
            <Line show={loaded} delay={0.2}><Rotator /></Line>
            <Line show={loaded} delay={0.3}>that grow your business.</Line>
          </span>
        </p>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-end">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, ease, delay: 0.6 }} className="max-w-xl text-lg leading-relaxed text-bone/75">
            Hi, I&apos;m Prince — a freelance developer with {site.years}+ years and 100+ websites shipped. WordPress, Shopify, WooCommerce or custom Next.js: built fast, SEO-ready and easy for you to manage.
          </motion.p>
          <motion.div initial={{ opacity: 0, y: 20 }} animate={loaded ? { opacity: 1, y: 0 } : undefined} transition={{ duration: 1, ease, delay: 0.75 }} className="flex flex-wrap gap-3">
            <Btn href="/contact" cursor="Quote">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
            <Btn href="/work" variant="ghost">See my work</Btn>
          </motion.div>
          <motion.div initial={{ opacity: 0, scale: 0.6, rotate: -90 }} animate={loaded ? { opacity: 1, scale: 1, rotate: 0 } : undefined} transition={{ duration: 1.2, ease, delay: 0.9 }} className="hidden lg:block">
            <SpinBadge />
          </motion.div>
        </div>
      </motion.div>
    </section>
  );
}
