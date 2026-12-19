"use client";

import { useEffect, useState } from "react";
import { waLink } from "@/lib/lead";
import { WhatsAppIcon } from "./Icon";

/** Floating WhatsApp button with a one-time greeting bubble. */
export default function WhatsAppFloat() {
  const [bubble, setBubble] = useState(false);

  useEffect(() => {
    let shown = false;
    try { shown = sessionStorage.getItem("dp-wa") === "1"; } catch {}
    if (shown) return;
    const t1 = setTimeout(() => setBubble(true), 6000);
    const t2 = setTimeout(() => { setBubble(false); try { sessionStorage.setItem("dp-wa", "1"); } catch {} }, 14000);
    return () => { clearTimeout(t1); clearTimeout(t2); };
  }, []);

  return (
    <div className="fade-in fixed bottom-4 right-4 z-[60] sm:bottom-5 sm:right-5 flex items-end gap-3 md:bottom-7 md:right-7" style={{ animationDelay: "1s" }}>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-hidden={!bubble}
        tabIndex={bubble ? 0 : -1}
        className={`mb-2 hidden max-w-[220px] rounded-2xl rounded-br-sm border border-line bg-ink-2 px-4 py-3 text-sm shadow-2xl transition-all duration-500 sm:block ${bubble ? "translate-x-0 opacity-100" : "pointer-events-none translate-x-3 opacity-0"}`}
      >
        <span className="block font-medium">Hi there 👋</span>
        <span className="text-mute">Have a project in mind? Message me on WhatsApp.</span>
      </a>
      <a
        href={waLink()}
        target="_blank"
        rel="noopener"
        aria-label="Chat with Prince on WhatsApp"
        data-cursor="Chat"
        className="relative grid h-12 w-12 place-items-center rounded-full bg-[#25D366] sm:h-14 sm:w-14 text-white shadow-xl shadow-black/40 transition-transform duration-300 hover:scale-110"
      >
        <span className="absolute inset-0 animate-ping rounded-full bg-[#25D366] opacity-30 [animation-duration:2.4s] motion-reduce:animate-none" aria-hidden />
        <WhatsAppIcon className="relative h-6 w-6 sm:h-7 sm:w-7" />
      </a>
    </div>
  );
}
