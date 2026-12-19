"use client";

import { useRef } from "react";
import { m, LazyMotion } from "motion/react";

const loadDrag = () => import("./motionFeatures").then((r) => r.default);

const chips = ["Next.js", "Shopify", "React", "WordPress", "TypeScript", "WooCommerce", "Supabase", "Tailwind", "Elementor", "Cloudflare", "Figma", "Vercel"];

export default function StackPlayground() {
  const box = useRef<HTMLDivElement>(null);
  return (
    <LazyMotion features={loadDrag} strict>
    <div ref={box} className="relative h-[440px] overflow-hidden rounded-[1.75rem] border border-line bg-ink-2 md:h-[520px]" aria-label="Interactive playground: drag the technology chips">
      <div className="grid-bg absolute inset-0 opacity-70" aria-hidden />
      <div className="absolute left-5 top-5 flex items-center gap-2 font-mono text-[11px] uppercase tracking-wider text-mute">
        <span className="h-1.5 w-1.5 rounded-full bg-ember" /> Drag to play
      </div>
      <div className="absolute bottom-5 right-5 font-mono text-[11px] text-dim">npm run build — ✓ fast</div>
      {chips.map((t, i) => {
        const col = i % 3;
        const row = Math.floor(i / 3);
        const tone = i % 4 === 0 ? "border-transparent bg-ember text-ink" : i % 4 === 2 ? "border-transparent bg-bone text-ink" : "border-line bg-ink-3 text-bone";
        return (
          <m.button
            key={t}
            type="button"
            drag
            dragConstraints={box}
            dragElastic={0.25}
            dragTransition={{ bounceStiffness: 300, bounceDamping: 18 }}
            whileDrag={{ scale: 1.12, rotate: 0, zIndex: 10 }}
            whileHover={{ scale: 1.05 }}
            initial={{ opacity: 0, y: -120, rotate: (i % 2 ? 1 : -1) * (6 + (i % 4) * 3) }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ type: "spring", stiffness: 120, damping: 12, delay: i * 0.06 }}
            className={`absolute cursor-grab touch-none select-none rounded-full border px-3.5 py-2 text-sm font-medium active:cursor-grabbing md:px-5 md:py-3 md:text-lg ${tone}`}
            style={{ left: `${6 + col * 30 + (row % 2) * 5}%`, top: `${15 + row * 19}%` }}
            data-cursor="Drag"
          >
            {t}
          </m.button>
        );
      })}
    </div>
    </LazyMotion>
  );
}
