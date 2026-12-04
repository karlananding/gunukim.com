import { ImageResponse } from "next/og";

// Link-preview card for LinkedIn, Slack, X, etc. Generated at build time.
export const alt = "Gunu Kim — Operations Generalist & AI Operations Builder";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PROJECTS = ["Statement Lens", "PO Lens", "Paradox Maker", "AI Assistant Chatbot"];

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          background: "#faf9f6",
          padding: "72px 80px",
          color: "#0a0a0a",
        }}
      >
        <div style={{ display: "flex", fontSize: 30, fontWeight: 600 }}>
          gunukim<span style={{ color: "#92400e" }}>.com</span>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 92, fontWeight: 800, letterSpacing: -2 }}>Gunu Kim</div>
          <div style={{ marginTop: 12, fontSize: 38, fontWeight: 600 }}>
            Operations Generalist · AI Operations Builder
          </div>
          <div style={{ marginTop: 20, fontSize: 26, color: "#262626" }}>
            4+ yrs operations leadership · 20% task time cut · ~10% labor cost optimized
          </div>
        </div>
        <div style={{ display: "flex", gap: 14 }}>
          {PROJECTS.map((p) => (
            <div
              key={p}
              style={{
                display: "flex",
                border: "2px solid #d4d4d4",
                background: "#ffffff",
                borderRadius: 999,
                padding: "10px 22px",
                fontSize: 24,
                fontWeight: 600,
              }}
            >
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size },
  );
}
