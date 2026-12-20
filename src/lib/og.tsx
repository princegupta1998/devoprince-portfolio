import { ImageResponse } from "next/og";
import { LOGO } from "./logo";

export const ogSize = { width: 1200, height: 630 };

/** Shared OG card renderer for per-page social images. */
export function renderOg({ eyebrow, title, chips = [], accent = "#ff6b2c" }: { eyebrow: string; title: string; chips?: string[]; accent?: string }) {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b0a09", color: "#ece8e1", position: "relative" }}>
        <div style={{ position: "absolute", right: -180, top: -180, width: 680, height: 680, borderRadius: 999, background: `radial-gradient(circle, ${accent}88, ${accent}00 70%)` }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 24, color: "#8c877f", letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: accent }} />
          {eyebrow}
        </div>
        <div style={{ display: "flex", fontSize: title.length > 40 ? 76 : 96, fontWeight: 800, letterSpacing: -3, lineHeight: 1.0, maxWidth: 1000 }}>{title}</div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", gap: 14, fontSize: 24, color: "#8c877f" }}>
            {chips.slice(0, 4).map((t) => (
              <div key={t} style={{ display: "flex", border: "1px solid rgba(236,232,225,0.2)", borderRadius: 999, padding: "8px 20px" }}>{t}</div>
            ))}
          </div>
          <svg viewBox={LOGO.viewBox} width={250} height={45}>
            <path d={LOGO.dev} fill="#ece8e1" />
            <path d={LOGO.prince} fill="#ece8e1" />
            <rect x={LOGO.track.x} y={LOGO.track.y} width={LOGO.track.w} height={LOGO.track.h} rx={LOGO.track.h / 2} fill="#ff6b2c" />
            <rect x={LOGO.knob.x} y={LOGO.knob.y} width={LOGO.knob.size} height={LOGO.knob.size} rx={LOGO.knob.size / 2} fill="#ece8e1" />
          </svg>
        </div>
      </div>
    ),
    ogSize
  );
}
