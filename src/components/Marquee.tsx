"use client";

import { useRef } from "react";
import { motion, useAnimationFrame, useMotionValue, useScroll, useSpring, useTransform, useVelocity, useReducedMotion } from "motion/react";

const wrap = (min: number, max: number, v: number) => {
  const r = max - min;
  return ((((v - min) % r) + r) % r) + min;
};

/** Infinite marquee that speeds up / reverses with scroll velocity. */
export default function Marquee({ items, base = -2, className = "" }: { items: string[]; base?: number; className?: string }) {
  const reduce = useReducedMotion();
  const x = useMotionValue(0);
  const { scrollY } = useScroll();
  const vel = useSpring(useVelocity(scrollY), { damping: 50, stiffness: 400 });
  const factor = useTransform(vel, [-1000, 0, 1000], [-4, 0, 4], { clamp: false });
  const skew = useTransform(vel, [-2000, 0, 2000], [6, 0, -6]);
  const dir = useRef(1);
  const pos = useTransform(x, (v) => `${wrap(-50, 0, v)}%`);

  useAnimationFrame((_, delta) => {
    if (reduce) return;
    let move = dir.current * base * (delta / 1000);
    const f = factor.get();
    if (f < 0) dir.current = -1;
    else if (f > 0) dir.current = 1;
    move += dir.current * move * Math.abs(f);
    x.set(x.get() + move);
  });

  const row = [...items, ...items];
  return (
    <div className={`marquee-mask overflow-hidden ${className}`} aria-hidden>
      <motion.div className="flex w-max whitespace-nowrap" style={{ x: pos, skewX: skew }}>
        {[0, 1].map((k) => (
          <div key={k} className="flex shrink-0">
            {row.map((t, i) => (
              <span key={`${k}-${i}`} className="flex items-center">
                <span className={i % 2 ? "serif-i text-bone/90" : "font-semibold tracking-[-0.04em]"}>{t}</span>
                <span className="mx-[0.5em] inline-block h-[0.22em] w-[0.22em] rounded-full bg-ember align-middle" />
              </span>
            ))}
          </div>
        ))}
      </motion.div>
    </div>
  );
}
