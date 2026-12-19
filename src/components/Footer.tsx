"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { site, services, nav } from "@/lib/site";
import { waLink } from "@/lib/lead";
import { RevealText, FadeUp } from "./Reveal";
import Btn from "./Btn";
import Clock from "./Clock";
import { WhatsAppIcon } from "./Icon";

export default function Footer() {
  return (
    <footer className="relative overflow-hidden rounded-t-[2rem] border-t border-line bg-ink-2 pt-24 md:rounded-t-[3rem] md:pt-32">
      <div aria-hidden className="pointer-events-none absolute -bottom-1/3 left-1/2 h-[80vmax] w-[80vmax] -translate-x-1/2 animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.16),transparent_55%)] blur-3xl" />
      <div className="container-x relative">
        <div className="flex items-center gap-3">
          <span className="h-2 w-2 animate-pulse-dot rounded-full bg-[#3ddc97]" />
          <span className="eyebrow">{site.availability}</span>
        </div>
        <p className="mt-8 text-[13vw] font-semibold leading-[0.88] tracking-[-0.06em] md:text-[8.5vw] 2xl:text-[9rem]">
          <RevealText text="Have a project" className="block" />
          <span className="block">
            <RevealText text="in" delay={0.05} />{" "}
            <RevealText text="mind?" className="serif-i font-normal text-ember" delay={0.1} />
          </span>
        </p>

        <FadeUp className="mt-10 flex flex-col gap-8 md:mt-14 md:flex-row md:items-end md:justify-between">
          <p className="max-w-md text-lg leading-relaxed text-bone/70">
            Tell me what you need — a new website, a store, faster pages or more traffic. {site.responseTime}.
          </p>
          <div className="flex flex-wrap gap-3">
            <Btn href="/contact" cursor="Let's go">Get a free quote <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
            <Btn href={waLink()} variant="whatsapp" cursor="Chat"><WhatsAppIcon className="h-4 w-4" /> Chat on WhatsApp</Btn>
          </div>
        </FadeUp>

        <div className="mt-20 grid gap-10 border-t border-line pt-10 sm:grid-cols-2 md:mt-28 lg:grid-cols-[1.4fr_1fr_1fr_1fr]">
          <div>
            <p className="eyebrow mb-4">Services</p>
            <ul className="grid grid-cols-1 gap-x-6 gap-y-2 sm:grid-cols-2 lg:grid-cols-1 xl:grid-cols-2">
              {services.map((s) => (
                <li key={s.slug}><Link href={`/services/${s.slug}`} className="text-bone/75 transition-colors hover:text-ember">{s.title}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Explore</p>
            <ul className="space-y-2">
              <li><Link href="/" className="text-bone/75 transition-colors hover:text-ember">Home</Link></li>
              {nav.map((n) => (
                <li key={n.href}><Link href={n.href} className="text-bone/75 transition-colors hover:text-ember">{n.label}</Link></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Contact</p>
            <ul className="space-y-2 text-bone/75">
              <li><a href={`mailto:${site.email}`} className="transition-colors hover:text-ember">{site.email}</a></li>
              <li><a href={waLink()} target="_blank" rel="noopener" className="transition-colors hover:text-ember">WhatsApp</a></li>
              {site.socials.map((s) => (
                <li key={s.label}><a href={s.href} target="_blank" rel="me noopener" className="transition-colors hover:text-ember">{s.label}</a></li>
              ))}
            </ul>
          </div>
          <div>
            <p className="eyebrow mb-4">Based in</p>
            <address className="not-italic text-bone/75">
              {site.location.city}, {site.location.region}, {site.location.country}
              <br />Working with clients worldwide
            </address>
            <p className="mt-4 text-bone/75"><Clock /> IST</p>
          </div>
        </div>

        <div className="relative mt-16 select-none overflow-hidden" aria-hidden>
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
          <p>© {new Date().getFullYear()} {site.name} · Freelance Web Developer</p>
          <p>Built with Next.js — and it&apos;s fast</p>
          <button onClick={() => (window.__lenis ? window.__lenis.scrollTo(0) : window.scrollTo({ top: 0, behavior: "smooth" }))} className="group inline-flex items-center gap-2 uppercase hover:text-bone">
            Back to top <span className="transition-transform duration-500 group-hover:-translate-y-1">↑</span>
          </button>
        </div>
      </div>
    </footer>
  );
}
