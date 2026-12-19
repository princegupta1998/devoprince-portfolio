"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { nav, site, type ServiceLink } from "@/lib/brand";
import { waLink } from "@/lib/lead";
import Scramble from "./Scramble";
import Magnetic from "./Magnetic";
import Clock from "./Clock";
import { ServiceIcon, WhatsAppIcon } from "./Icon";

/**
 * Header, desktop mega-menu and mobile menu — CSS transitions only.
 * Menus stay in the HTML (good for crawlers and internal linking) and are `inert` while closed.
 */
export default function Nav({ services }: { services: ServiceLink[] }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [mega, setMega] = useState(false);
  const [mServices, setMServices] = useState(false);
  const [mounted, setMounted] = useState(false); // mobile menu is created on first open
  const [hidden, setHidden] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const bar = useRef<HTMLDivElement>(null);
  const closeT = useRef<ReturnType<typeof setTimeout> | null>(null);
  const state = useRef({ open, mega });
  state.current = { open, mega };

  // hide on scroll down, show on scroll up + progress bar (rAF-throttled, passive)
  useEffect(() => {
    let last = window.scrollY, ticking = false;
    const update = () => {
      ticking = false;
      const y = window.scrollY;
      const max = document.documentElement.scrollHeight - window.innerHeight;
      if (bar.current) bar.current.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
      setScrolled(y > 40);
      if (!state.current.open && !state.current.mega) setHidden(y > last && y > 400);
      last = y;
    };
    const onScroll = () => { if (!ticking) { ticking = true; requestAnimationFrame(update); } };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => { setOpen(false); setMega(false); }, [pathname]);

  useEffect(() => {
    document.documentElement.style.overflow = open ? "hidden" : "";
    if (window.__lenis) open ? window.__lenis.stop() : window.__lenis.start();
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") { setOpen(false); setMega(false); } };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));
  const openMega = () => { if (closeT.current) clearTimeout(closeT.current); setMega(true); };
  const closeMega = () => { closeT.current = setTimeout(() => setMega(false), 140); };

  return (
    <>
      <div ref={bar} className="fixed left-0 right-0 top-0 z-[70] h-[2px] origin-left scale-x-0 bg-ember" aria-hidden />
      <header className={`fixed inset-x-0 top-0 z-[65] transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${hidden ? "-translate-y-full" : ""}`}>
        <div className={`container-x flex items-center justify-between py-4 transition-[background-color,backdrop-filter] duration-500 md:py-5 ${scrolled ? "bg-ink/40 backdrop-blur-xl" : ""}`}>
          <Link href="/" className="group flex items-center gap-2.5" aria-label={`${site.name}, home`}>
            <span className="relative grid h-9 w-9 place-items-center rounded-full border border-line serif-i text-xl transition-colors group-hover:border-ember group-hover:text-ember">
              p<span className="absolute bottom-1.5 right-1.5 h-1.5 w-1.5 rounded-full bg-ember" />
            </span>
            <span className="hidden text-sm font-medium tracking-tight sm:block">
              Prince Gupta<span className="text-mute"> / freelance dev</span>
            </span>
          </Link>

          <nav aria-label="Primary" className="relative hidden items-center gap-1 rounded-full border border-line bg-ink/60 px-2 py-1.5 backdrop-blur-xl lg:flex">
            {nav.map((n) =>
              n.href === "/services" ? (
                <div key={n.href} onPointerEnter={openMega} onPointerLeave={closeMega}>
                  <Link
                    href={n.href}
                    aria-expanded={mega}
                    aria-controls="mega-menu"
                    onFocus={openMega}
                    className={`flex items-center gap-1.5 rounded-full px-4 py-1.5 font-mono text-[12px] uppercase tracking-wider transition-colors hover:bg-bone/5 hover:text-bone ${isActive(n.href) ? "text-bone" : "text-mute"}`}
                  >
                    <Scramble text={n.label} />
                    <span className={`text-[9px] transition-transform duration-300 ${mega ? "rotate-180" : ""}`} aria-hidden>▼</span>
                  </Link>
                </div>
              ) : (
                <Link
                  key={n.href}
                  href={n.href}
                  className={`relative rounded-full px-4 py-1.5 font-mono text-[12px] uppercase tracking-wider transition-colors hover:bg-bone/5 hover:text-bone ${isActive(n.href) ? "text-bone" : "text-mute"}`}
                >
                  <Scramble text={n.label} />
                  {isActive(n.href) && <span className="absolute bottom-0.5 left-1/2 h-1 w-1 -translate-x-1/2 rounded-full bg-ember" />}
                </Link>
              )
            )}
          </nav>

          <div className="flex items-center gap-2.5 md:gap-3">
            <span className="hidden items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute xl:flex">
              IN <Clock />
            </span>
            <Magnetic className="hidden sm:inline-block">
              <a
                href={waLink()}
                target="_blank"
                rel="noopener"
                aria-label="Chat on WhatsApp"
                data-cursor="Chat"
                className="grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/60 text-[#25D366] backdrop-blur transition-colors hover:border-[#25D366]"
              >
                <WhatsAppIcon />
              </a>
            </Magnetic>
            <Magnetic className="inline-block">
              <Link href="/contact" className="group relative inline-flex items-center gap-2 overflow-hidden rounded-full bg-bone px-4 py-2.5 text-[13px] font-medium text-ink sm:px-5 sm:py-3 sm:text-sm">
                <span className="absolute inset-0 translate-y-full rounded-full bg-ember transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:translate-y-0" />
                <span className="relative">Get a quote</span>
                <span className="relative transition-transform duration-500 group-hover:rotate-45">↗</span>
              </Link>
            </Magnetic>
            <button
              onClick={() => { setMounted(true); requestAnimationFrame(() => setOpen((o) => !o)); }}
              className="relative z-[80] grid h-11 w-11 place-items-center rounded-full border border-line bg-ink/70 backdrop-blur lg:hidden"
              aria-expanded={open}
              aria-controls="mobile-menu"
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? "rotate-45" : "-translate-y-1"}`} />
              <span className={`absolute h-px w-5 bg-bone transition-transform duration-500 ${open ? "-rotate-45" : "translate-y-1"}`} />
            </button>
          </div>
        </div>

        {/* desktop mega menu */}
        <div
          id="mega-menu"
          onPointerEnter={openMega}
          onPointerLeave={closeMega}
          inert={!mega}
          className={`container-x absolute inset-x-0 top-full hidden transition-[opacity,transform,clip-path,visibility] duration-500 ease-[cubic-bezier(.16,1,.3,1)] lg:block ${
            mega ? "visible translate-y-0 opacity-100 [clip-path:inset(0_0_0%_0_round_24px)]" : "invisible -translate-y-2 opacity-0 [clip-path:inset(0_0_100%_0_round_24px)]"
          }`}
        >
          <div className="grid grid-cols-[1fr_280px] gap-2 rounded-3xl border border-line bg-ink-2/95 p-2 shadow-2xl shadow-black/60 backdrop-blur-xl">
            <ul className="grid grid-cols-3 gap-1">
              {services.map((s) => (
                <li key={s.slug}>
                  <Link href={`/services/${s.slug}`} className="group flex gap-3 rounded-2xl p-4 transition-colors hover:bg-bone/[0.04]">
                    <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line text-mute transition-colors group-hover:border-ember group-hover:bg-ember group-hover:text-ink">
                      <ServiceIcon name={s.icon} className="h-5 w-5" />
                    </span>
                    <span>
                      <span className="block text-[15px] font-medium">{s.title}</span>
                      <span className="mt-0.5 line-clamp-2 block text-[13px] leading-snug text-mute">{s.short}</span>
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl bg-ember p-6 text-ink">
              <div aria-hidden className="absolute -right-10 -top-10 h-40 w-40 rounded-full bg-[radial-gradient(circle,rgba(255,255,255,0.4),transparent_65%)]" />
              <div className="relative">
                <p className="font-mono text-[11px] uppercase tracking-wider">Free offer</p>
                <p className="mt-3 text-2xl font-semibold leading-tight tracking-tight">Free speed &amp; SEO audit of your website</p>
              </div>
              <Link href="/contact?service=free-audit" className="relative mt-6 inline-flex items-center gap-2 text-sm font-medium underline-offset-4 hover:underline">
                Claim your audit ↗
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* mobile menu */}
      {mounted && (
      <div
        id="mobile-menu"
        data-lenis-prevent
        inert={!open}
        className={`fixed inset-0 z-[63] flex flex-col overflow-y-auto bg-ink-2 px-6 pb-10 pt-24 transition-[clip-path,visibility] duration-700 ease-[cubic-bezier(.85,0,.15,1)] lg:hidden ${
          open ? "visible [clip-path:circle(150%_at_calc(100%-44px)_40px)]" : "invisible [clip-path:circle(0%_at_calc(100%-44px)_40px)]"
        }`}
      >
        <nav aria-label="Mobile" className="flex flex-col">
          {[{ label: "Home", href: "/" }, ...nav].map((n, i) => (
            <div key={n.href} className="border-b border-line">
              <div className="flex items-center justify-between overflow-hidden">
                <span
                  className={`block flex-1 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] ${open ? "translate-y-0" : "translate-y-full"}`}
                  style={{ transitionDelay: open ? `${0.25 + i * 0.05}s` : "0s" }}
                >
                  <Link href={n.href} className={`flex items-baseline gap-3 py-4 text-4xl font-semibold tracking-[-0.04em] ${isActive(n.href) ? "text-ember" : ""}`}>
                    {n.label}
                    <span className="font-mono text-xs font-normal text-mute">0{i + 1}</span>
                  </Link>
                </span>
                {n.href === "/services" && (
                  <button onClick={() => setMServices((v) => !v)} aria-expanded={mServices} aria-label="Show services" className="grid h-10 w-10 place-items-center rounded-full border border-line">
                    <span className={`transition-transform duration-300 ${mServices ? "rotate-45" : ""}`}>+</span>
                  </button>
                )}
              </div>
              {n.href === "/services" && (
                <div className={`grid transition-[grid-template-rows] duration-500 ${mServices ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
                  <ul className="overflow-hidden" inert={!mServices}>
                    {services.map((s) => (
                      <li key={s.slug}>
                        <Link href={`/services/${s.slug}`} className="flex items-center gap-3 py-2.5 text-bone/80">
                          <ServiceIcon name={s.icon} className="h-4 w-4 text-ember" /> {s.title}
                        </Link>
                      </li>
                    ))}
                    <li className="h-3" />
                  </ul>
                </div>
              )}
            </div>
          ))}
        </nav>
        <div className={`mt-10 space-y-4 transition-opacity duration-500 ${open ? "opacity-100 delay-500" : "opacity-0"}`}>
          <div className="grid grid-cols-2 gap-2">
            <Link href="/contact" className="rounded-full bg-bone py-3.5 text-center text-sm font-medium text-ink">Get a quote</Link>
            <a href={waLink()} target="_blank" rel="noopener" className="flex items-center justify-center gap-2 rounded-full bg-[#25D366] py-3.5 text-sm font-medium text-[#062b14]">
              <WhatsAppIcon className="h-4 w-4" /> WhatsApp
            </a>
          </div>
          <a href={`mailto:${site.email}`} className="block text-center text-sm text-mute">{site.email}</a>
        </div>
      </div>
      )}
    </>
  );
}
