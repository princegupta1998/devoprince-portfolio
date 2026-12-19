"use client";

import { useMemo, useState } from "react";
import { motion, AnimatePresence, LayoutGroup } from "motion/react";
import { workCategories, type WorkCategory } from "@/lib/site";
import WorkCard, { type WorkItem } from "./WorkCard";

type Filter = "All" | "E-commerce" | WorkCategory;
const filters: Filter[] = ["All", ...workCategories.slice(0, 2), "E-commerce", ...workCategories.slice(2)] as Filter[];

const match = (f: Filter, c: WorkCategory) =>
  f === "All" ? true : f === "E-commerce" ? c === "WooCommerce" || c === "Shopify" : c === f;

export default function WorkGrid({ items, initial = "All", limit }: { items: WorkItem[]; initial?: Filter; limit?: number }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [showAll, setShowAll] = useState(!limit);
  const list = useMemo(() => items.filter((i) => match(filter, i.category)), [items, filter]);
  const visible = showAll || !limit ? list : list.slice(0, limit);

  return (
    <LayoutGroup>
      <div role="tablist" aria-label="Filter work by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = items.filter((i) => match(f, i.category)).length;
          const on = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              onClick={() => setFilter(f)}
              className={`relative rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-colors ${on ? "border-transparent text-ink" : "border-line text-mute hover:text-bone"}`}
            >
              {on && <motion.span layoutId="work-pill" className="absolute inset-0 rounded-full bg-bone" transition={{ type: "spring", stiffness: 400, damping: 34 }} />}
              <span className="relative">{f} <sup className="ml-0.5">{count}</sup></span>
            </button>
          );
        })}
      </div>

      <motion.ul layout className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        <AnimatePresence mode="popLayout" initial={false}>
          {visible.map((item, i) => (
            <motion.li
              layout
              key={item.key}
              initial={{ opacity: 0, y: 30, scale: 0.97 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: Math.min(i, 8) * 0.03 }}
            >
              <WorkCard item={item} />
            </motion.li>
          ))}
        </AnimatePresence>
      </motion.ul>

      {limit && list.length > limit && (
        <div className="mt-14 flex justify-center">
          <button onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className="group inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-bone/40">
            {showAll ? "Show fewer" : `Show all ${list.length} projects`}
            <span className={`transition-transform duration-500 ${showAll ? "rotate-180" : ""}`}>↓</span>
          </button>
        </div>
      )}
    </LayoutGroup>
  );
}
