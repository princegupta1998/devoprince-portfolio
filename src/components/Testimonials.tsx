"use client";

import { testimonials } from "@/lib/site";
import { FadeUp, SectionLabel } from "./Reveal";

/** Renders only when real testimonials exist in site.ts */
export default function Testimonials() {
  if (!testimonials.length) return null;
  return (
    <section aria-labelledby="t-title" className="py-28 md:py-40">
      <div className="container-x">
        <SectionLabel index="★" label="Client words" />
        <h2 id="t-title" className="sr-only">What clients say</h2>
        <ul className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {testimonials.map((t, i) => (
            <FadeUp as="li" key={t.name} delay={i * 0.06} className="flex flex-col justify-between rounded-[1.75rem] border border-line bg-ink-2 p-8">
              <blockquote className="text-lg leading-relaxed">
                <span className="serif-i text-4xl text-ember">“</span>
                {t.quote}
              </blockquote>
              <p className="mt-8 text-sm"><span className="font-medium">{t.name}</span><span className="text-mute"> · {t.role}</span></p>
            </FadeUp>
          ))}
        </ul>
      </div>
    </section>
  );
}
