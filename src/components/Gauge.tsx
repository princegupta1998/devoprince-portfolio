"use client";

import { useEffect, useRef, useState } from "react";

export default function Gauge() {
  const ref = useRef<HTMLDivElement>(null);
  const [inView, setInView] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setInView(true); io.disconnect(); } }, { rootMargin: "-15% 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);
  const [n, setN] = useState(0);
  const target = 95;
  useEffect(() => {
    if (!inView) return;
    const s = performance.now();
    let raf = 0;
    const step = (t: number) => {
      const p = Math.min(1, (t - s) / 1800);
      setN(Math.round((1 - Math.pow(1 - p, 3)) * target));
      if (p < 1) raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf);
  }, [inView]);
  const r = 88;
  const c = 2 * Math.PI * r;
  const color = n >= 90 ? "#3ddc97" : n >= 50 ? "#ffc24b" : "#ff5a5a";
  return (
    <div ref={ref} className="relative mx-auto aspect-square w-full max-w-[340px]">
      <svg viewBox="0 0 200 200" className="h-full w-full -rotate-90">
        <circle cx="100" cy="100" r={r} fill="none" stroke="rgba(236,232,225,0.08)" strokeWidth="10" />
        <circle cx="100" cy="100" r={r} fill="none" stroke={color} strokeWidth="10" strokeLinecap="round" strokeDasharray={c} strokeDashoffset={c - (c * n) / 100} style={{ transition: "stroke .3s" }} />
      </svg>
      <div className="absolute inset-0 grid place-items-center text-center">
        <div>
          <div className="text-7xl font-semibold tabular-nums tracking-[-0.06em] md:text-8xl" style={{ color }}>{n}</div>
          <div className="mt-1 font-mono text-[11px] uppercase tracking-wider text-mute">Performance target</div>
        </div>
      </div>
      <div
        className={`absolute -right-2 top-6 rounded-full bg-[#3ddc97] px-3 py-1.5 font-mono text-[10px] font-medium uppercase tracking-wider text-ink transition-transform duration-500 ease-[cubic-bezier(.34,1.56,.64,1)] md:-right-6 ${n >= 90 ? "rotate-6 scale-100" : "-rotate-12 scale-0"}`}
      >
        Core Web Vitals ✓
      </div>
    </div>
  );
}

