"use client";

import { useEffect, useRef, useState } from "react";

/** Dot + lagging ring cursor (mouse devices only). rAF loop runs only while moving. */
export default function Cursor() {
  const [enabled, setEnabled] = useState(false);
  const [label, setLabel] = useState<string | null>(null);
  const [hover, setHover] = useState(false);
  const [visible, setVisible] = useState(false);
  const ring = useRef<HTMLDivElement>(null);
  const dot = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fine = window.matchMedia("(hover: hover) and (pointer: fine)").matches;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!fine || reduced) return;
    setEnabled(true);
    document.documentElement.classList.add("has-cursor");

    let tx = -100, ty = -100, rx = -100, ry = -100, raf = 0, running = false;
    const tick = () => {
      rx += (tx - rx) * 0.2;
      ry += (ty - ry) * 0.2;
      if (ring.current) ring.current.style.transform = `translate3d(${rx}px, ${ry}px, 0) translate(-50%, -50%)`;
      if (Math.abs(tx - rx) + Math.abs(ty - ry) > 0.3) raf = requestAnimationFrame(tick);
      else running = false;
    };
    const move = (e: PointerEvent) => {
      tx = e.clientX; ty = e.clientY;
      if (dot.current) dot.current.style.transform = `translate3d(${tx}px, ${ty}px, 0) translate(-50%, -50%)`;
      if (!running) { running = true; raf = requestAnimationFrame(tick); }
      setVisible(true);
      const t = e.target as HTMLElement;
      setLabel(t.closest<HTMLElement>("[data-cursor]")?.dataset.cursor ?? null);
      setHover(!!t.closest("a, button, [role='button'], input, textarea, summary, label"));
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move, { passive: true });
    document.addEventListener("pointerleave", leave);
    return () => {
      cancelAnimationFrame(raf);
      document.documentElement.classList.remove("has-cursor");
      window.removeEventListener("pointermove", move);
      document.removeEventListener("pointerleave", leave);
    };
  }, []);

  if (!enabled) return null;
  const size = label ? 96 : hover ? 56 : 32;

  return (
    <div aria-hidden className="pointer-events-none fixed inset-0 z-[90] transition-opacity duration-300" style={{ opacity: visible ? 1 : 0 }}>
      <div ref={ring} className="absolute left-0 top-0 will-change-transform">
        <div
          className="flex items-center justify-center rounded-full border transition-all duration-300 ease-[cubic-bezier(.16,1,.3,1)]"
          style={{
            width: size,
            height: size,
            background: label ? "rgba(255,107,44,1)" : "transparent",
            borderColor: label ? "rgba(255,107,44,1)" : hover ? "rgba(255,107,44,.9)" : "rgba(236,232,225,.35)",
          }}
        >
          {label && <span className="fade-in font-mono text-[11px] font-medium uppercase tracking-widest text-ink">{label}</span>}
        </div>
      </div>
      <div ref={dot} className="absolute left-0 top-0 h-1.5 w-1.5 rounded-full bg-ember transition-opacity" style={{ opacity: label ? 0 : 1 }} />
    </div>
  );
}
