"use client";

import { useRef } from "react";

/** Element gently follows the mouse (desktop only). Vanilla — no animation library. */
export default function Magnetic({ children, strength = 0.35, className = "" }: { children: React.ReactNode; strength?: number; className?: string }) {
  const ref = useRef<HTMLDivElement>(null);
  return (
    <div
      ref={ref}
      className={`${/\b(hidden|block|inline-block|flex|grid)\b/.test(className) ? "" : "inline-block "}transition-transform duration-500 ease-[cubic-bezier(.16,1,.3,1)] ${className}`}
      onPointerMove={(e) => {
        const el = ref.current;
        if (e.pointerType !== "mouse" || !el) return;
        const r = el.getBoundingClientRect();
        el.style.transform = `translate3d(${(e.clientX - (r.left + r.width / 2)) * strength}px, ${(e.clientY - (r.top + r.height / 2)) * strength}px, 0)`;
      }}
      onPointerLeave={() => { if (ref.current) ref.current.style.transform = ""; }}
    >
      {children}
    </div>
  );
}
