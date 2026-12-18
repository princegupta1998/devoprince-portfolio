import { ImageResponse } from "next/og";

export const size = { width: 180, height: 180 };
export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center", background: "#0b0a09", color: "#ece8e1", fontSize: 120, fontStyle: "italic", position: "relative" }}>
        p
        <div style={{ position: "absolute", right: 34, bottom: 34, width: 22, height: 22, borderRadius: 999, background: "#ff6b2c" }} />
      </div>
    ),
    size
  );
}
