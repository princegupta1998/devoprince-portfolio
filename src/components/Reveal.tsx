/**
 * Scroll reveals without JavaScript animation libraries.
 * Elements carry `data-reveal`; a single IntersectionObserver (<Revealer/>) adds `.in`.
 * Pure CSS transitions do the rest — these components render as static HTML (no hydration).
 */
type Tag = "div" | "li" | "article" | "p" | "span" | "h1" | "h2" | "h3" | "section";

export function FadeUp({
  children, delay = 0, className = "", y = 40, as = "div",
}: { children: React.ReactNode; delay?: number; className?: string; y?: number; as?: Tag }) {
  const T = as as React.ElementType;
  return (
    <T data-reveal="up" className={className} style={{ "--d": `${delay}s`, "--y": `${y}px` } as React.CSSProperties}>
      {children}
    </T>
  );
}

/** Word-by-word mask reveal. Real text stays in an sr-only span for SEO & screen readers. */
export function RevealText({
  text, as = "span", className = "", delay = 0, stagger = 0.04,
}: { text: string; as?: Tag; className?: string; delay?: number; stagger?: number; once?: boolean }) {
  const T = as as React.ElementType;
  const words = text.split(" ");
  return (
    <T data-reveal="words" className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden>
        {words.map((w, i) => (
          <span key={i} className="inline-flex overflow-hidden pb-[0.08em] align-bottom">
            <span className="rw inline-block" style={{ "--d": `${delay + i * stagger}s` } as React.CSSProperties}>
              {w}
              {i < words.length - 1 ? "\u00A0" : ""}
            </span>
          </span>
        ))}
      </span>
    </T>
  );
}

/** Above-the-fold variant: plays on first paint (no observer), LCP-safe. */
export function RiseText({ text, className = "", delay = 0, step = 0.05 }: { text: string; className?: string; delay?: number; step?: number }) {
  const words = text.split(" ");
  return (
    <span className={className}>
      {words.map((w, i) => (
        <span key={i} className="inline-flex overflow-hidden pb-[0.08em] align-bottom">
          <span className="rise-word inline-block" style={{ animationDelay: `${delay + i * step}s` }}>
            {w}
            {i < words.length - 1 ? "\u00A0" : ""}
          </span>
        </span>
      ))}
    </span>
  );
}

export function SectionLabel({ index, label, light = false }: { index: string; label: string; light?: boolean }) {
  return (
    <FadeUp y={16} className="mb-10 flex items-center gap-4 md:mb-16">
      <span className="font-mono text-xs text-ember">({index})</span>
      <span className={`h-px w-10 ${light ? "bg-ink/15" : "bg-line"}`} />
      <span className={light ? "font-mono text-[0.72rem] uppercase tracking-[0.14em] text-ink/60" : "eyebrow"}>{label}</span>
    </FadeUp>
  );
}
