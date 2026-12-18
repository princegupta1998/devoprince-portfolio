import { ImageResponse } from "next/og";
import { site } from "@/lib/site";

export const alt = `${site.name} — ${site.role}`;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OgImage() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", justifyContent: "space-between", padding: 72, background: "#0b0a09", color: "#ece8e1", position: "relative" }}>
        <div style={{ position: "absolute", right: -160, top: -160, width: 640, height: 640, borderRadius: 999, background: "radial-gradient(circle, rgba(255,107,44,0.55), rgba(255,107,44,0) 70%)" }} />
        <div style={{ display: "flex", alignItems: "center", gap: 14, fontSize: 26, color: "#8c877f", letterSpacing: 4, textTransform: "uppercase" }}>
          <div style={{ width: 14, height: 14, borderRadius: 999, background: "#3ddc97" }} />
          devoprince.com
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 150, fontWeight: 800, letterSpacing: -6, lineHeight: 0.9 }}>PRINCE GUPTA</div>
          <div style={{ fontSize: 44, marginTop: 28, color: "#ece8e1" }}>Frontend &amp; Full Stack Developer</div>
        </div>
        <div style={{ display: "flex", gap: 18, fontSize: 26, color: "#8c877f" }}>
          {["React", "Next.js", "TypeScript", "Supabase", "Tailwind CSS"].map((t) => (
            <div key={t} style={{ display: "flex", border: "1px solid rgba(236,232,225,0.2)", borderRadius: 999, padding: "10px 22px" }}>{t}</div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
