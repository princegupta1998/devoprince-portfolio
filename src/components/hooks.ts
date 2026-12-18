"use client";

import { useEffect, useState } from "react";

/** true once the preloader has finished (or was skipped) */
export function useLoaded() {
  const [loaded, setLoaded] = useState(false);
  useEffect(() => {
    if (document.documentElement.dataset.loaded === "1") { setLoaded(true); return; }
    const on = () => setLoaded(true);
    window.addEventListener("dp:loaded", on);
    const t = setTimeout(on, 2600); // safety net
    return () => { window.removeEventListener("dp:loaded", on); clearTimeout(t); };
  }, []);
  return loaded;
}

export function useIsTouch() {
  const [touch, setTouch] = useState(true);
  useEffect(() => { setTouch(!window.matchMedia("(hover: hover) and (pointer: fine)").matches); }, []);
  return touch;
}
