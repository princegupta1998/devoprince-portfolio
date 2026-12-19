"use client";

import { useState } from "react";
import { FadeUp } from "./Reveal";

/** Accordion. Answers stay in the HTML (good for SEO); height animates with CSS grid rows. */
export default function Faq({ items, idPrefix = "faq" }: { items: { q: string; a: string }[]; idPrefix?: string }) {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="border-t border-line">
      {items.map((f, i) => {
        const on = open === i;
        return (
          <FadeUp key={f.q} delay={i * 0.04} y={20} className="border-b border-line">
            <h3>
              <button
                id={`${idPrefix}-q-${i}`}
                aria-expanded={on}
                aria-controls={`${idPrefix}-a-${i}`}
                onClick={() => setOpen(on ? null : i)}
                className="group flex w-full items-center justify-between gap-6 py-6 text-left md:py-7"
              >
                <span className={`text-lg font-medium tracking-tight transition-colors md:text-2xl ${on ? "text-bone" : "text-bone/75 group-hover:text-bone"}`}>{f.q}</span>
                <span className={`relative grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-colors duration-500 ${on ? "border-ember bg-ember text-ink" : "border-line"}`} aria-hidden>
                  <span className="absolute h-px w-3.5 bg-current" />
                  <span className={`absolute h-3.5 w-px bg-current transition-transform duration-500 ${on ? "rotate-90 opacity-0" : ""}`} />
                </span>
              </button>
            </h3>
            <div
              id={`${idPrefix}-a-${i}`}
              role="region"
              aria-labelledby={`${idPrefix}-q-${i}`}
              className={`grid transition-[grid-template-rows,opacity] duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${on ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"}`}
            >
              <div className="overflow-hidden">
                <p className="max-w-2xl pb-7 leading-relaxed text-mute">{f.a}</p>
              </div>
            </div>
          </FadeUp>
        );
      })}
    </div>
  );
}
