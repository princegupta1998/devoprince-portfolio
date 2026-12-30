"use client";

import { useEffect, useRef, useState } from "react";
import { usePathname } from "next/navigation";
import { canonicalHost, clearCookies, pageView, startAnalytics } from "@/lib/analytics";

const key = "dp-ga-choice";
type Choice = "yes" | "no" | null;

export default function AnalyticsConsent({ id, paths }: { id: string; paths: string }) {
  const pathname = usePathname();
  const allowed = paths.split(" ").includes(pathname);
  const viewed = useRef<string | null>(null);
  const [eligible, setEligible] = useState(false);
  const [choice, setChoice] = useState<Choice>(null);
  const [open, setOpen] = useState(false);
  const stop = useRef<(() => void) | undefined>(undefined);
  const control = useRef<HTMLButtonElement>(null);
  const panel = useRef<HTMLElement>(null);

  useEffect(() => {
    if (!canonicalHost()) return;
    setEligible(true);
    function restore() {
      let value: Choice = null;
      try {
        const stored = localStorage.getItem(key);
        if (stored === "yes" || stored === "no") value = stored;
      } catch { /* No persistence when browser storage is blocked. */ }
      if (value !== "yes") {
        stop.current?.();
        if (value === "no" || stop.current) clearCookies(id);
      }
      setChoice(value);
      setOpen(value === null);
    }
    function sync(event: StorageEvent) {
      if (event.key === key || event.key === null) restore();
    }
    restore();
    window.addEventListener("storage", sync);
    window.addEventListener("pageshow", restore);
    return () => {
      window.removeEventListener("storage", sync);
      window.removeEventListener("pageshow", restore);
    };
  }, [id]);

  useEffect(() => {
    if (choice !== "yes" || !allowed) return;
    const dispose = startAnalytics(id, paths.split(" "));
    stop.current = dispose;
    return () => { dispose(); stop.current = undefined; };
  }, [choice, id, paths, allowed]);

  useEffect(() => {
    // Navigation belongs to the page, not the disposable consent frame.
    if (viewed.current !== pathname) viewed.current = null;
    if (choice === "yes" && allowed && viewed.current === null) {
      pageView();
      viewed.current = pathname;
    }
  }, [choice, pathname, allowed]);

  function choose(value: "yes" | "no") {
    if (value === "no") {
      stop.current?.();
      clearCookies(id);
    }
    try { localStorage.setItem(key, value); } catch { /* This page only. */ }
    setChoice(value);
    setOpen(false);
    control.current?.focus({ preventScroll: true });
  }

  if (!eligible) return null;
  const button = "min-h-11 flex-1 rounded-full border border-ember px-3 text-sm font-semibold text-bone hover:bg-ember hover:text-ink focus-visible:outline-2";
  return <>
    <button ref={control} type="button" aria-expanded={open} aria-controls="analytics-choice"
      className="min-h-11 underline underline-offset-4 hover:text-ember"
      onClick={() => {
        setOpen(!open);
        if (!open) requestAnimationFrame(() => panel.current?.focus({ preventScroll: true }));
      }}>Privacy preferences</button>
    {open && <section id="analytics-choice" aria-labelledby="analytics-heading" tabIndex={-1} ref={panel}
      className="fixed bottom-3 left-3 right-3 z-[80] max-h-[80dvh] max-w-sm overflow-auto rounded-2xl border border-line bg-ink-2 p-5 text-left font-sans text-sm normal-case leading-relaxed tracking-normal text-bone shadow-xl sm:right-auto">
      <h2 id="analytics-heading" className="font-semibold text-ember">Optional Google Analytics</h2>
      <p className="my-3">With your permission, Google Analytics uses cookies to measure page visits, campaign categories, contact clicks and successful enquiries. We exclude form details and link destinations. Change your choice anytime in Privacy preferences in the footer.</p>
      <div className="flex gap-3">
        <button type="button" className={button} onClick={() => choose("no")}>{choice === "yes" ? "Withdraw" : "Decline"}</button>
        <button type="button" className={button} onClick={() => choose("yes")}>Accept</button>
      </div>
    </section>}
  </>;
}
