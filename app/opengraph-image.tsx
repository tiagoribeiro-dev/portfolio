import { ImageResponse } from "next/og";
import { site } from "@/content";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: "0 96px",
          background: "#ffffff",
          color: "#1a1d23",
          borderLeft: "24px solid #234e9c",
        }}
      >
        <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>
          {site.name}
        </div>
        <div style={{ marginTop: 20, fontSize: 36, color: "#5b6270" }}>
          Software Engineer · Backend & Cloud · Applied AI
        </div>
        <div style={{ marginTop: 12, fontSize: 30, color: "#234e9c" }}>
          Porto, Portugal
        </div>
      </div>
    ),
    { ...size },
  );
}
