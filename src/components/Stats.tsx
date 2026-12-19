"use client";

import { useEffect, useRef, useState } from "react";
import { useInView } from "motion/react";
import { stats } from "@/lib/site";
import { FadeUp } from "./Reveal";

function Counter({ value, suffix }: { value: number; suffix: string }) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-10% 0px" });
  const [n, setN] = useState(value);
  useEffect(() => {
    if (!inView) return;
    const start = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 1600);
      setN(Math.round((1 - Math.pow(1 - p, 4)) * value));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    setN(0);
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView, value]);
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
