import { RiseText } from "./Reveal";
import Breadcrumbs from "./Breadcrumbs";

/**
 * Hero for inner pages. Server component; entrances are CSS-only so the
 * heading and lead paint on the first frame (fast LCP).
 *  - `h1`     keyword-rich page heading (what Google reads as the topic)
 *  - `title`  big display line (+ optional italic `accent`)
 * When `h1` is omitted, the display title itself is the H1.
 */
export default function PageHero({
  eyebrow, h1, title, accent, lead, crumbs, children, aside,
}: {
  eyebrow?: string;
  h1?: string;
  title: string;
  accent?: string;
  lead?: string;
  crumbs: { name: string; href?: string }[];
  children?: React.ReactNode;
  aside?: React.ReactNode;
}) {
  const Display = h1 ? "p" : "h1";
  return (
    <section className="relative overflow-hidden pb-16 pt-32 md:pb-24 md:pt-44">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="grid-bg absolute inset-0" />
        <div className="absolute -right-[15%] -top-[30%] h-[60vmax] w-[60vmax] md:animate-blob rounded-full bg-[radial-gradient(circle,rgba(255,107,44,0.2),transparent_60%)]" />
      </div>
      <div className="container-x relative">
        <Breadcrumbs items={crumbs} />
        <div className={aside ? "grid gap-12 lg:grid-cols-[1.4fr_1fr] lg:items-end" : ""}>
          <div>
            {h1 ? (
              <h1 className="fade-up mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute md:text-xs">
                <span className="h-px w-8 shrink-0 bg-ember" /> {h1}
              </h1>
            ) : (
              eyebrow && (
                <p className="fade-up mb-6 flex items-center gap-3 font-mono text-[11px] uppercase tracking-[0.16em] text-mute">
                  <span className="h-px w-8 bg-ember" /> {eyebrow}
                </p>
              )
            )}
            <Display className="max-w-5xl text-[2.9rem] font-semibold leading-[0.95] tracking-[-0.05em] sm:text-6xl md:text-7xl lg:text-[5.6rem]">
              <span className="sr-only">{accent ? `${title} ${accent}` : title}</span>
              <span aria-hidden>
                <RiseText text={title} />
                {accent && (
                  <>
                    {" "}
                    <RiseText text={accent} className="serif-i font-normal text-ember" delay={0.12} />
                  </>
                )}
              </span>
            </Display>
            {lead && (
              <p className="fade-up mt-8 max-w-2xl text-lg leading-relaxed text-bone/75 md:text-xl" style={{ animationDelay: "0.2s" }}>
                {lead}
              </p>
            )}
            {children && (
              <div className="fade-up mt-10 flex flex-wrap gap-3" style={{ animationDelay: "0.3s" }}>
                {children}
              </div>
            )}
          </div>
          {aside && (
            <div className="fade-up" style={{ animationDelay: "0.35s" }}>
              {aside}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
