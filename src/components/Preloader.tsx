"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";

const words = ["Design", "Develop", "Optimise", "Deploy", "Devoprince"];

export default function Preloader() {
  const [show, setShow] = useState(true);
  const [count, setCount] = useState(0);
  const [word, setWord] = useState(0);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let seen = false;
    try { seen = sessionStorage.getItem("dp-loaded") === "1"; } catch {}
    if (reduced || seen) { setShow(false); document.documentElement.dataset.loaded = "1"; return; }

    document.documentElement.style.overflow = "hidden";
    const start = performance.now();
    const duration = 1700;
    let raf = 0;
    const tick = (t: number) => {
      const p = Math.min(1, (t - start) / duration);
      const eased = 1 - Math.pow(1 - p, 3);
      setCount(Math.round(eased * 100));
      setWord(Math.min(words.length - 1, Math.floor(p * words.length)));
      if (p < 1) raf = requestAnimationFrame(tick);
      else setTimeout(() => {
        setShow(false);
        document.documentElement.style.overflow = "";
        document.documentElement.dataset.loaded = "1";
        window.dispatchEvent(new Event("dp:loaded"));
        try { sessionStorage.setItem("dp-loaded", "1"); } catch {}
      }, 250);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          aria-hidden
          className="preloader fixed inset-0 z-[95] flex flex-col justify-between bg-ink-2 p-6 md:p-10"
          exit={{ clipPath: "inset(0 0 100% 0)" }}
          initial={{ clipPath: "inset(0 0 0% 0)" }}
          transition={{ duration: 0.9, ease: [0.85, 0, 0.15, 1] }}
        >
          <div className="flex justify-between eyebrow">
            <span>Prince Gupta</span>
            <span>Portfolio ©{new Date().getFullYear()}</span>
          </div>
          <div className="overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={word}
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                exit={{ y: "-100%" }}
                transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
                className="serif-i text-5xl md:text-7xl"
              >
                {words[word]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex items-end justify-between">
            <div className="h-px w-1/2 bg-line">
              <div className="h-px bg-ember" style={{ width: `${count}%` }} />
            </div>
            <span className="font-sans text-[22vw] font-semibold leading-[0.8] tracking-[-0.06em] tabular-nums md:text-[14vw]">
              {count}
            </span>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
