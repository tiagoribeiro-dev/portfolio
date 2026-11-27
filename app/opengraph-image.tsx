import { ImageResponse } from "next/og";
const site = { name: "Tiago Ribeiro", location: "Porto, Portugal" };

export const alt = "Tiago Ribeiro — Software Engineer";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const lines: { cmd: string; out: string; big?: boolean; ok?: boolean }[] = [
  { cmd: "whoami", out: site.name, big: true },
  { cmd: "cat role.txt", out: "Backend, cloud and applied AI" },
  { cmd: "cat location.txt", out: site.location },
  { cmd: "status --hiring", out: "open to internships", ok: true },
];

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#e9edf3",
        }}
      >
        <div
          style={{
            width: 1040,
            display: "flex",
            flexDirection: "column",
            background: "#13171d",
            borderRadius: 16,
            color: "#a3abb8",
            fontFamily: "monospace",
          }}
        >
          <div style={{ padding: "18px 32px", fontSize: 22, borderBottom: "1px solid #2a2f37" }}>
            tiago@porto: ~
          </div>
          <div style={{ display: "flex", flexDirection: "column", padding: "28px 32px 36px", fontSize: 30 }}>
            {lines.map((line) => (
              <div key={line.cmd} style={{ display: "flex", flexDirection: "column", marginBottom: 14 }}>
                <div style={{ display: "flex", color: "#e6e8eb" }}>
                  <span style={{ color: "#7fa3e0", marginRight: 16 }}>$</span>
                  {line.cmd}
                </div>
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    fontSize: line.big ? 64 : 30,
                    fontWeight: line.big ? 700 : 400,
                    color: line.big ? "#ffffff" : "#a3abb8",
                  }}
                >
                  {line.ok && (
                    <span
                      style={{ width: 16, height: 16, borderRadius: 8, background: "#4ade80", marginRight: 14 }}
                    />
                  )}
                  {line.out}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    ),
    { ...size },
  );
}
