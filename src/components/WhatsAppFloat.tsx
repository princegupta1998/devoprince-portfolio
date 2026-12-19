"use client";

import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "motion/react";
import { waLink } from "@/lib/lead";
import { WhatsAppIcon } from "./Icon";
import { useLoaded } from "./hooks";

/** Floating WhatsApp button with a one-time greeting bubble. */
export default function WhatsAppFloat() {
  const loaded = useLoaded();
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    if (!loaded) return;
    let shown = false;
    try { shown = sessionStorage.getItem("dp-wa") === "1"; } catch {}
    if (shown) return;
    const t1 = setTimeout(() => setBubble(true), 6000);
    const t2 = setTimeout(() => { setBubble(false); try { sessionStorage.setItem("dp-wa", "1"); } catch {} }, 14000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, [loaded]);

  return (
    <motion.div
      initial={{ scale: 0, opacity: 0 }}
      animate={loaded ? { scale: 1, opacity: 1 } : undefined}
      transition={{ type: "spring", stiffness: 260, damping: 18, delay: 1.2 }}
      className="fixed bottom-5 right-5 z-[60] flex items-end gap-3 md:bottom-7 md:right-7"
    >
      <AnimatePresence>
        {bubble && (
          <motion.a
            href={waLink()}
            target="_blank"
            rel="noopener"
            initial={{ opacity: 0, x: 12, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 12, scale: 0.9 }}
            className="mb-2 hidden max-w-[220px] rounded-2xl rounded-br-sm border border-line bg-ink-2 px-4 py-3 text-sm shadow-2xl sm:block"
          >
            <span className="block font-medium">Hi there 👋</span>
            <span className="text-mute">Have a project in mind? Message me on WhatsApp.</span>
          </motion.a>
        )}
      </AnimatePresence>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with Prince on WhatsApp"
        data-cursor="Chat"
        className="relative grid h-14 w-14 place-items-center rounded-full bg-[#25D366] text-white shadow-xl shadow-black/40 transition-transform duration-300 hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s]" aria-hidden />
        <WhatsAppIcon className="relative h-7 w-7" />
      </a>
    </motion.div>
  );
}
