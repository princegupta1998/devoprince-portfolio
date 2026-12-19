"use client";

import { motion } from "motion/react";

/** Re-mounts on every navigation: content rises in while a thin ember wipe passes over. */
export default function Template({ children }: { children: React.ReactNode }) {
  return (
    <>
      <motion.div
        aria-hidden
        className="pointer-events-none fixed inset-0 z-[85] origin-top bg-ink-2"
        initial={{ scaleY: 1 }}
        animate={{ scaleY: 0 }}
        transition={{ duration: 0.8, ease: [0.85, 0, 0.15, 1] }}
      >
        <div className="absolute inset-x-0 bottom-0 h-1 bg-ember" />
      </motion.div>
      <motion.div className="tpl" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.9, delay: 0.25, ease: [0.16, 1, 0.3, 1] }}>
        {children}
      </motion.div>
    </>
  );
}
