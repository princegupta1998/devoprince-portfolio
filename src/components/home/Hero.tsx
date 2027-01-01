"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { site } from "@/lib/brand";
import Btn from "../Btn";

const words = ["websites", "Shopify stores", "WooCommerce stores", "web apps", "landing pages"];

/** CSS-driven line reveal: paints on the very first frame, no JS wait. */
function Line({ children, delay }: { children: React.ReactNode; delay: number }) {
  return (
    <span className="block overflow-hidden pb-[0.06em]">
      <span className="rise-word block" style={{ animationDelay: `${delay}s` }}>{children}</span>
    </span>
  );
}

/**
 * All words are rendered once and the column slides with a CSS transform.
 * No new elements are created on each swap, so the browser's LCP stays at first paint.
 */
function Rotator() {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = setInterval(() => setI((v) => (v + 1) % words.length), 2400);
    return () => clearInterval(id);
  }, []);
  return (
    <span className="relative inline-block h-[1.02em] overflow-hidden align-bottom">
      <span
        className="flex flex-col transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)]"
        style={{ transform: `translate3d(0, ${-i * 1.02}em, 0)` }}
      >
        {words.map((w) => (
          <span key={w} className="block h-[1.02em] whitespace-nowrap">{w}</span>
        ))}
      </span>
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
  const ref = useRef<HTMLElement>(null);
  const content = useRef<HTMLDivElement>(null);
  const bg = useRef<HTMLDivElement>(null);

  // scroll parallax — passive listener, rAF-throttled, transform/opacity only
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let ticking = false;
    const update = () => {
      ticking = false;
      const el = ref.current;
      if (!el) return;
      const p = Math.min(1, Math.max(0, window.scrollY / (el.offsetHeight || 1)));
      if (content.current) {
        content.current.style.transform = `translate3d(0, ${p * 25}%, 0)`;
        content.current.style.opacity = String(Math.max(0, 1 - p / 0.8));
      }
      if (bg.current) bg.current.style.transform = `translate3d(0, ${p * 40}%, 0)`;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <section
      ref={ref}
      aria-label="Introduction"
      className="hero-sec relative flex min-h-[100svh] flex-col justify-end overflow-hidden pb-24 pt-32 sm:pb-10"
      onPointerMove={(e) => {
        if (e.pointerType !== "mouse") return;
        const r = e.currentTarget.getBoundingClientRect();
        e.currentTarget.style.setProperty("--mx", `${((e.clientX - r.left) / r.width) * 100}%`);
        e.currentTarget.style.setProperty("--my", `${((e.clientY - r.top) / r.height) * 100}%`);
      }}
    >
      <div ref={bg} aria-hidden className="pointer-events-none absolute inset-0 will-change-transform">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -right-[10%] -top-[20%] h-[70vmax] w-[70vmax] md:animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.28),transparent_60%)]" />
        <div className="absolute -left-[20%] top-[30%] h-[60vmax] w-[60vmax] md:animate-blob rounded-full bg-[radial-gradient(circle,rgba(155,140,255,0.15),transparent_60%)] [animation-delay:-6s]" />
      </div>
      <div aria-hidden className="pointer-events-none absolute inset-0 hidden md:block" style={{ background: "radial-gradient(600px circle at var(--mx, 60%) var(--my, 40%), rgba(255,107,44,0.13), transparent 60%)" }} />

      <div ref={content} className="container-x relative will-change-transform">
        <div className="fade-up flex flex-wrap items-center gap-3" style={{ animationDelay: "0.1s" }}>
          <span className="inline-flex items-center gap-2.5 rounded-full border border-line bg-ink/50 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-bone/80">
            <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#3ddc97]" /> {site.availability}
          </span>
          <h1 className="font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
            Prince Gupta · Freelance Web Developer in India
          </h1>
        </div>

        <p className="t-hero mt-8 font-semibold leading-[0.9] tracking-[-0.06em]">
          <span className="sr-only">Super-fast websites, Shopify stores, WooCommerce stores and web apps that grow your business.</span>
          <span aria-hidden>
            <Line delay={0.05}><span className="serif-i font-normal text-ember">Super-fast</span></Line>
            <Line delay={0.13}><Rotator /></Line>
            <Line delay={0.21}>that grow your business.</Line>
          </span>
        </p>

        <div className="mt-10 grid gap-8 border-t border-line pt-8 lg:grid-cols-[1.2fr_1fr_auto] lg:items-end">
          <p className="fade-up max-w-xl text-lg leading-relaxed text-bone/75" style={{ animationDelay: "0.35s" }}>
            I&apos;ve shipped 100+ sites in {site.years}+ years. Explore{" "}
            <Link className="underline underline-offset-4 hover:text-ember" href="/services/website-development">WordPress and Next.js websites</Link>,{" "}
            <Link className="underline underline-offset-4 hover:text-ember" href="/services/shopify-store-development">Shopify stores</Link> or{" "}
            <Link className="underline underline-offset-4 hover:text-ember" href="/services/ecommerce-website-development">WooCommerce stores</Link>.
            What would you like to build or fix?
          </p>
          <div className="fade-up flex flex-wrap gap-3" style={{ animationDelay: "0.45s" }}>
            <Btn href="/contact" cursor="Quote">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
            <Btn href="/work" variant="ghost">See my work</Btn>
          </div>
          <div className="fade-in hidden lg:block" style={{ animationDelay: "0.6s" }}>
            <SpinBadge />
          </div>
        </div>
      </div>
    </section>
  );
}
