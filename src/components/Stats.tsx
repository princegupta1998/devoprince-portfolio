"use client";

import { useEffect, useRef, useState } from "react";
import { stats } from "@/lib/brand";
import { FadeUp } from "./Reveal";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(value);
  useEffect(() => {
    const el = ref.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const step = (t: number) => {
        const p = Math.min(1, (t - start) / 1600);
        setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
        if (p < 1) raf = requestAnimationFrame(step);
      };
      setN(0);
      raf = requestAnimationFrame(step);
    }, { rootMargin: "-10% 0px" });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [value]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
      <span className="text-ember">{suffix}</span>
    </span>
  );
}

export default function Stats() {
  return (
    <dl className="grid grid-cols-2 gap-y-12 md:grid-cols-4">
      {stats.map((s, i) => (
        <FadeUp key={s.label} delay={i * 0.08} className="border-l border-line pl-5 md:pl-8">
          <dt className="sr-only">{s.label}</dt>
          <dd className="text-5xl font-semibold tracking-[-0.05em] md:text-7xl">
            <Counter value={s.value} suffix={s.suffix} />
          </dd>
          <dd className="mt-3 max-w-[16ch] text-sm text-mute">{s.label}</dd>
        </FadeUp>
      ))}
    </dl>
  );
}
