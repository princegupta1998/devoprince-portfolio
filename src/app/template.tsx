"use client";

import { useEffect, useState } from "react";

declare global {
  interface Window { __dpNavigated?: boolean }
}

/**
 * Re-mounts on client-side navigation. The first page load renders exactly like the
 * server HTML (no overlay → fast LCP, no hydration mismatch); later navigations get a
 * CSS wipe + content rise.
 *
 * The "has navigated" flag is only set after commit (useEffect), never during render,
 * so React can safely retry hydration on slow connections.
 */
export default function Template({ children }: { children: React.ReactNode }) {
  const [animate] = useState(() => typeof window !== "undefined" && window.__dpNavigated === true);
  useEffect(() => { window.__dpNavigated = true; }, []);

  if (!animate) return <>{children}</>;
  return (
    <>
      <div aria-hidden className="page-curtain pointer-events-none fixed inset-0 z-[85] origin-top bg-ink-2">
        <div className="absolute inset-x-0 bottom-0 h-1 bg-ember" />
      </div>
      <div className="page-enter">{children}</div>
    </>
  );
}
