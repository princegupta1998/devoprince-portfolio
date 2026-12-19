/**
 * Infinite marquee — pure CSS transform animation (runs on the GPU compositor,
 * zero JavaScript per frame). Server component.
 */
export default function Marquee({ items, base = -2, className = "" }: { items: string[]; base?: number; className?: string }) {
  const row = [...items, ...items];
  const duration = Math.round(80 / Math.abs(base || 2));
  return (
    <div className={`marquee-mask overflow-hidden ${className}`} aria-hidden>
      <div
        className="flex w-max animate-marquee whitespace-nowrap motion-reduce:animate-none"
        style={{ "--marquee-duration": `${duration}s`, animationDirection: base > 0 ? "reverse" : "normal" } as React.CSSProperties}
      >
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
      </div>
    </div>
  );
}
