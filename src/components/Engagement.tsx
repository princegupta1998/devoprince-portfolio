"use client";

import { engagement } from "@/lib/site";
import { FadeUp } from "./Reveal";
import Btn from "./Btn";

export default function Engagement() {
  return (
    <ul className="grid gap-4 lg:grid-cols-3">
      {engagement.map((e, i) => (
        <FadeUp as="li" key={e.title} delay={i * 0.08}>
          <div className={`group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border p-8 transition-transform duration-700 ease-[cubic-bezier(.16,1,.3,1)] hover:-translate-y-2 md:p-10 ${e.featured ? "border-transparent bg-bone text-ink" : "border-line bg-ink-2"}`}>
            {e.featured && <span className="absolute right-6 top-6 rounded-full bg-ember px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ink">Recommended</span>}
            <span className={`font-mono text-xs ${e.featured ? "text-ink/50" : "text-ember"}`}>0{i + 1}</span>
            <h3 className="mt-8 text-3xl font-semibold tracking-[-0.035em]">{e.title}</h3>
            <p className={`mt-3 leading-relaxed ${e.featured ? "text-ink/65" : "text-mute"}`}>{e.body}</p>
            <ul className="mt-8 space-y-2.5 border-t pt-6" style={{ borderColor: e.featured ? "rgba(11,10,9,.12)" : "var(--color-line)" }}>
              {e.points.map((p) => (
                <li key={p} className="flex items-center gap-3 text-[15px]">
                  <span className={`grid h-5 w-5 place-items-center rounded-full text-[10px] ${e.featured ? "bg-ink text-bone" : "bg-ember/15 text-ember"}`}>✓</span>
                  {p}
                </li>
              ))}
            </ul>
            <div className="mt-auto pt-10">
              <Btn href="/contact" variant={e.featured ? "dark" : "ghost"}>Discuss this <span className="transition-transform duration-500 group-hover:rotate-45">↗</span></Btn>
            </div>
          </div>
        </FadeUp>
      ))}
    </ul>
  );
}
