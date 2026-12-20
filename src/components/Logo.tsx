import { LOGO } from "@/lib/logo";
import { site } from "@/lib/brand";

/**
 * devoprince wordmark: the "o" is a UI toggle.
 * On = available for new projects (orange), off = fully booked (grey).
 * Switches on once after load; the knob squishes on hover. Pure SVG + CSS, no JS.
 */
export default function Logo({
  className = "",
  on = site.available,
  animate = true,
  tone = "bone",
}: {
  className?: string;
  on?: boolean;
  animate?: boolean;
  tone?: "bone" | "ink" | "ghost";
}) {
  const { track: t, knob: k } = LOGO;
  const fill = tone === "ink" ? "#0b0a09" : tone === "ghost" ? "rgba(236,232,225,0.06)" : "currentColor";
  return (
    <svg
      viewBox={LOGO.viewBox}
      className={`dp-logo ${on ? "is-on" : "is-off"} ${animate ? "dp-anim" : ""} ${className}`}
      style={{ ["--travel" as string]: `${-k.travel}px` }}
      aria-hidden
      focusable="false"
    >
      <g fill={fill}>
        <path d={LOGO.dev} />
        <path d={LOGO.prince} />
      </g>
      {tone !== "ghost" && (
        <g className="dp-toggle">
          <rect className="dp-track" x={t.x} y={t.y} width={t.w} height={t.h} rx={t.h / 2} />
          <rect className="dp-knob" x={k.x} y={k.y} width={k.size} height={k.size} rx={k.size / 2} />
        </g>
      )}
      {tone === "ghost" && <rect x={t.x} y={t.y} width={t.w} height={t.h} rx={t.h / 2} fill={fill} />}
    </svg>
  );
}
