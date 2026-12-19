"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { services } from "@/lib/site";
import { ServiceIcon } from "./Icon";

/** 9-service grid. `light` renders on a bone background for section rhythm. */
export default function ServiceGrid({ light = false, exclude }: { light?: boolean; exclude?: string }) {
  const list = services.filter((s) => s.slug !== exclude);
  const line = light ? "border-ink/10" : "border-line";
  return (
    <ul className={`grid overflow-hidden rounded-[1.75rem] border sm:grid-cols-2 lg:grid-cols-3 ${line}`}>
      {list.map((s, i) => (
        <motion.li
          key={s.slug}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-5%" }}
          transition={{ duration: 0.9, ease: [0.16, 1, 0.3, 1], delay: (i % 3) * 0.08 }}
          className={`border-b sm:[&:nth-child(odd)]:border-r lg:[&:nth-child(odd)]:border-r-0 lg:[&:not(:nth-child(3n))]:border-r ${line}`}
        >
          <Link
            href={`/services/${s.slug}`}
            data-cursor="Explore"
            className={`group relative flex h-full min-h-[300px] flex-col justify-between overflow-hidden p-7 md:p-9 ${light ? "text-ink" : "text-bone"}`}
          >
            <span aria-hidden className="absolute inset-0 origin-bottom scale-y-0 bg-ember transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] group-hover:scale-y-100" />
            <div className="relative flex items-start justify-between">
              <span className={`grid h-14 w-14 place-items-center rounded-2xl border transition-all duration-500 group-hover:rotate-[-8deg] group-hover:border-ink group-hover:bg-ink group-hover:text-ember ${light ? "border-ink/15" : "border-line text-ember"}`}>
                <ServiceIcon name={s.icon} className="h-6 w-6" />
              </span>
              <span className={`font-mono text-xs transition-colors group-hover:text-ink ${light ? "text-ink/40" : "text-dim"}`}>{String(i + 1).padStart(2, "0")}</span>
            </div>
            <div className="relative mt-12">
              <h3 className="text-2xl font-semibold tracking-[-0.03em] transition-colors group-hover:text-ink md:text-[1.7rem]">{s.title}</h3>
              <p className={`mt-3 text-[15px] leading-relaxed transition-colors group-hover:text-ink/80 ${light ? "text-ink/60" : "text-mute"}`}>{s.short}</p>
              <div className="mt-6 flex items-center justify-between">
                <span className={`rounded-full border px-3 py-1 font-mono text-[10px] uppercase tracking-wider transition-colors group-hover:border-ink/30 group-hover:text-ink ${light ? "border-ink/15 text-ink/50" : "border-line text-mute"}`}>
                  {s.billing === "Monthly" ? "Monthly plan" : s.billing === "Project" ? "Project" : "Project or monthly"}
                </span>
                <span className="text-xl transition-all duration-500 group-hover:rotate-45 group-hover:text-ink">↗</span>
              </div>
            </div>
          </Link>
        </motion.li>
      ))}
    </ul>
  );
}
