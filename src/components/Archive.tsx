"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, useMotionValue, useSpring, LayoutGroup } from "motion/react";
import { clientSites } from "@/lib/site";
import { RevealText, SectionLabel, FadeUp } from "./Reveal";

const filters = ["All", "WordPress", "Shopify", "WooCommerce", "Figma → Web"] as const;
type Filter = (typeof filters)[number];

const typeColor: Record<string, string> = {
  WordPress: "#4FB3FF",
  Shopify: "#3DDC97",
  WooCommerce: "#9B8CFF",
  "Figma → Web": "#FF6B2C",
};

const host = (u: string) => u.replace(/^https?:\/\/(www\.)?/, "").replace(/\/$/, "");

export default function Archive() {
  const [filter, setFilter] = useState<Filter>("All");
  const [expanded, setExpanded] = useState(false);
  const [active, setActive] = useState<number | null>(null);

  const list = useMemo(() => (filter === "All" ? clientSites : clientSites.filter((s) => s.type === filter)), [filter]);
  const LIMIT = 10;

  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 220, damping: 24 });
  const sy = useSpring(y, { stiffness: 220, damping: 24 });

  const current = active !== null ? list[active] : null;

  return (
    <section id="clients" aria-labelledby="clients-title" className="relative py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="03" label="Client work" />
        <div className="flex flex-wrap items-end justify-between gap-8">
          <h2 id="clients-title" className="max-w-4xl text-5xl font-semibold leading-[0.95] tracking-[-0.05em] md:text-8xl">
            <RevealText text="100+ sites" className="block" />
            <span className="block">
              <RevealText text="shipped" className="serif-i font-normal text-ember" delay={0.1} />{" "}
              <RevealText text="worldwide" delay={0.15} />
            </span>
          </h2>
          <FadeUp className="max-w-sm text-mute">
            A selection of production websites and storefronts delivered for brands in India, Canada, the UAE, Portugal and South Africa.
          </FadeUp>
        </div>

        <LayoutGroup>
          <FadeUp className="mt-12 flex flex-wrap gap-2" y={20}>
            <div role="tablist" aria-label="Filter client work" className="flex flex-wrap gap-2">
              {filters.map((f) => {
                const count = f === "All" ? clientSites.length : clientSites.filter((s) => s.type === f).length;
                const on = filter === f;
                return (
                  <button
                    key={f}
                    role="tab"
                    aria-selected={on}
                    onClick={() => { setFilter(f); setActive(null); }}
                    className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${on ? "border-transparent text-ink" : "border-line text-mute hover:text-bone"}`}
                  >
                    {on && <motion.span layoutId="filter-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
                    <span className="relative">{f} <sup className="ml-0.5">{count}</sup></span>
                  </button>
                );
              })}
            </div>
          </FadeUp>

          <div
            className="relative mt-10"
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              x.set(e.clientX - r.left);
              y.set(e.clientY - r.top);
            }}
            onPointerLeave={() => setActive(null)}
          >
            <div className="hidden grid-cols-[3rem_1fr_1fr_10rem_2rem] gap-4 border-b border-line pb-3 font-mono text-[10px] uppercase tracking-wider text-dim md:grid">
              <span>No.</span><span>Client</span><span>Scope</span><span>Platform</span><span />
            </div>
            <motion.ul layout className="relative">
              <AnimatePresence initial={false} mode="popLayout">
                {list.map((s, i) => (
                  <motion.li
                    layout
                    key={s.name}
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className={!expanded && i >= LIMIT ? "hidden" : ""}
                  >
                    <a
                      href={s.url}
                      target="_blank"
                      rel="noopener"
                      onPointerEnter={() => setActive(i)}
                      onFocus={() => setActive(i)}
                      data-cursor="Open"
                      className="group relative grid grid-cols-[2.25rem_1fr_auto] items-center gap-4 overflow-hidden border-b border-line py-5 md:grid-cols-[3rem_1fr_1fr_10rem_2rem] md:py-6"
                    >
                      <span className="absolute inset-0 origin-bottom scale-y-0 bg-ink-2 transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
                      <span className="relative font-mono text-xs text-dim">{String(i + 1).padStart(2, "0")}</span>
                      <span className="relative text-xl font-medium tracking-tight transition-transform duration-500 group-hover:translate-x-2 md:text-3xl">
                        {s.name}
                        <span className="mt-1 block font-mono text-[11px] font-normal text-mute md:hidden">{s.type} · {s.scope}</span>
                      </span>
                      <span className="relative hidden text-mute md:block">
                        {s.scope}
                        {s.region && <span className="text-dim"> · {s.region}</span>}
                      </span>
                      <span className="relative hidden items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute md:flex">
                        <span className="h-1.5 w-1.5 rounded-full" style={{ background: typeColor[s.type] }} />
                        {s.type}
                      </span>
                      <span className="relative text-mute transition-all duration-500 group-hover:rotate-45 group-hover:text-ember">↗</span>
                    </a>
                  </motion.li>
                ))}
              </AnimatePresence>
            </motion.ul>

            {/* floating preview (desktop) */}
            <motion.div
              aria-hidden
              className="pointer-events-none absolute left-0 top-0 z-20 hidden h-56 w-80 lg:block"
              style={{ x: sx, y: sy, translateX: "-50%", translateY: "-115%" }}
              animate={{ opacity: current ? 1 : 0, scale: current ? 1 : 0.6, rotate: current ? -3 : 0 }}
              transition={{ type: "spring", stiffness: 260, damping: 24 }}
            >
              <AnimatePresence mode="popLayout">
                {current && (
                  <motion.div
                    key={current.name}
                    initial={{ clipPath: "inset(100% 0 0 0)" }}
                    animate={{ clipPath: "inset(0% 0 0 0)" }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-0 flex flex-col justify-between overflow-hidden rounded-2xl border border-white/10 p-5 shadow-2xl"
                    style={{ background: `radial-gradient(120% 100% at 100% 0%, ${typeColor[current.type]}66, #141311 60%)` }}
                  >
                    <div className="flex justify-between font-mono text-[10px] uppercase tracking-wider text-bone/70">
                      <span>{current.type}</span>
                      <span>{current.region ?? "Global"}</span>
                    </div>
                    <div>
                      <div className="serif-i text-6xl leading-none">{current.name.charAt(0)}</div>
                      <div className="mt-2 truncate font-mono text-xs text-bone/80">{host(current.url)}</div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          </div>
        </LayoutGroup>

        {list.length > LIMIT && (
          <div className="mt-10 flex justify-center">
            <button
              onClick={() => setExpanded((v) => !v)}
              aria-expanded={expanded}
              className="group inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-bone/40"
            >
              {expanded ? "Show fewer" : `Show all ${list.length} projects`}
              <span className={`transition-transform duration-500 ${expanded ? "rotate-180" : ""}`}>↓</span>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
