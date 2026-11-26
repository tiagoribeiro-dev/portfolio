import { ImageResponse } from "next/og";
import { site } from "@/content";
import { palettes, tileDataUri } from "@/lib/azulejo";

export const alt = site.title;
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const TILE = 126; // 5 rows fill the 630px height exactly
const COLS = 3;
const ROWS = 5;

export default function OpengraphImage() {
  const tile = tileDataUri(palettes.light);
  return new ImageResponse(
    (
      <div style={{ width: "100%", height: "100%", display: "flex", background: "#ffffff" }}>
        <div
          style={{
            flex: 1,
            display: "flex",
            flexDirection: "column",
            justifyContent: "center",
            padding: "0 72px",
            color: "#1a1d23",
          }}
        >
          <div style={{ fontSize: 76, fontWeight: 700, letterSpacing: -2 }}>{site.name}</div>
          <div style={{ marginTop: 20, fontSize: 34 }}>Backend, cloud and applied AI</div>
          <div style={{ marginTop: 8, fontSize: 34, color: "#5b6270" }}>{site.location}</div>
        </div>
        <div style={{ width: TILE * COLS, display: "flex", flexWrap: "wrap" }}>
          {Array.from({ length: COLS * ROWS }, (_, i) => (
            // eslint-disable-next-line @next/next/no-img-element
            <img key={i} src={tile} width={TILE} height={TILE} alt="" />
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
