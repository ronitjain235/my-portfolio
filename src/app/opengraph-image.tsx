import { ImageResponse } from "next/og";

export const alt = "Ronit Jain — Full Stack Developer";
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
          justifyContent: "space-between",
          padding: 72,
          background:
            "radial-gradient(circle at 85% 20%, #ffd9a8 0%, #f1e2cf 35%, #fff4e6 65%)",
          color: "#2b1d14",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 20 }}>
          <svg width="72" height="72" viewBox="0 0 64 64" fill="none">
            <g stroke="#c4561a" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round">
              <path d="M17 46V18h11a8 8 0 0 1 0 16H17" />
              <path d="M27 34l9.5 12" />
              <path d="M46 18v19a9 9 0 0 1-18 0" />
              <path d="M40 18h12" />
            </g>
          </svg>
          <div style={{ fontSize: 26, letterSpacing: 6, color: "#6b5546" }}>RONIT JAIN</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>BUILDING DIGITAL</div>
          <div style={{ fontSize: 84, fontWeight: 700, lineHeight: 1, letterSpacing: -3 }}>EXPERIENCES THROUGH CODE.</div>
          <div style={{ marginTop: 28, fontSize: 30, color: "#6b5546" }}>Full Stack Developer · Indore, India</div>
        </div>
      </div>
    ),
    size,
  );
}
