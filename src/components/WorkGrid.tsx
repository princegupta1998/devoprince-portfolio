"use client";

import { useMemo, useState } from "react";
import { workCategories, type WorkCategory } from "@/lib/brand";
import WorkCard, { type WorkItem } from "./WorkCard";

type Filter = "All" | "E-commerce" | WorkCategory;
const filters: Filter[] = ["All", ...workCategories.slice(0, 2), "E-commerce", ...workCategories.slice(2)] as Filter[];

const match = (f: Filter, c: WorkCategory) =>
  f === "All" ? true : f === "E-commerce" ? c === "WooCommerce" || c === "Shopify" : c === f;

/** Filterable portfolio grid. Items animate in with CSS on every filter change (no animation library). */
export default function WorkGrid({ items, initial = "All", limit }: { items: WorkItem[]; initial?: Filter; limit?: number }) {
  const [filter, setFilter] = useState<Filter>(initial);
  const [showAll, setShowAll] = useState(!limit);
  const list = useMemo(() => items.filter((i) => match(filter, i.category)), [items, filter]);
  const visible = showAll || !limit ? list : list.slice(0, limit);

  return (
    <div>
      <div role="tablist" aria-label="Filter work by category" className="flex flex-wrap gap-2">
        {filters.map((f) => {
          const count = items.filter((i) => match(f, i.category)).length;
          const on = filter === f;
          return (
            <button
              key={f}
              role="tab"
              aria-selected={on}
              aria-controls="work-grid"
              onClick={() => setFilter(f)}
              className={`rounded-full border px-4 py-2 font-mono text-[11px] uppercase tracking-wider transition-all duration-300 ${on ? "border-bone bg-bone text-ink" : "border-line text-mute hover:border-bone/40 hover:text-bone"}`}
            >
              {f} <sup className="ml-0.5">{count}</sup>
            </button>
          );
        })}
      </div>

      <ul id="work-grid" key={filter} className="mt-10 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
        {visible.map((item, i) => (
          <li key={item.key} className="fade-up" style={{ animationDelay: `${Math.min(i, 8) * 0.05}s` }}>
            <WorkCard item={item} />
          </li>
        ))}
      </ul>

      {limit && list.length > limit && (
        <div className="mt-14 flex justify-center">
          <button onClick={() => setShowAll((v) => !v)} aria-expanded={showAll} className="group inline-flex items-center gap-3 rounded-full border border-line px-6 py-3 text-sm transition-colors hover:border-bone/40">
            {showAll ? "Show fewer" : `Show all ${list.length} projects`}
            <span className={`transition-transform duration-500 ${showAll ? "rotate-180" : ""}`}>↓</span>
          </button>
        </div>
      )}
    </div>
  );
}
