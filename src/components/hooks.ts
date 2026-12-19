"use client";

import { useEffect, useState } from "react";

/** Kept for compatibility: content is visible from first paint now (no preloader). */
export function useLoaded() {
  return true;
}

export function useIsTouch() {
  const [touch, setTouch] = useState(true);
  useEffect(() => { setTouch(!window.matchMedia("(hover: hover) and (pointer: fine)").matches); }, []);
  return touch;
}
