import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Aj Technology — SaaS & IoT products that put your business on autopilot";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

const PRODUCTS = ["Aj Pilot", "Aj Smart Biz", "Aj Farm Pilot", "AJ Email Editor", "Customer Nurturing"];

export default function OgImage() {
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
          backgroundColor: "#060814",
          backgroundImage:
            "radial-gradient(circle at 15% 10%, #3b2a99 0%, transparent 45%), radial-gradient(circle at 90% 30%, #00687a 0%, transparent 45%)",
          color: "#e8ecf5",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
          <svg width="72" height="72" viewBox="0 0 64 64">
            <defs>
              <linearGradient id="bg" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
                <stop offset="0" stopColor="#7C4DFF" />
                <stop offset="0.55" stopColor="#3B64F6" />
                <stop offset="1" stopColor="#06B6D4" />
              </linearGradient>
            </defs>
            <rect width="64" height="64" rx="16" fill="url(#bg)" />
            <path d="M11.5 47 L24 17 L36.5 47 H38 a9.5 9.5 0 0 0 9.5 -9.5 V27" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M17.5 37.5 H30.5" fill="none" stroke="#fff" strokeWidth="5.5" strokeLinecap="round" />
            <circle cx="47.5" cy="16.5" r="6.5" fill="#fff" fillOpacity="0.3" />
            <circle cx="47.5" cy="16.5" r="3.6" fill="#fff" />
          </svg>
          <div style={{ fontSize: 34, fontWeight: 700 }}>Aj Technology</div>
        </div>
        <div style={{ display: "flex", flexDirection: "column" }}>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2 }}>Software that puts your</div>
          <div style={{ fontSize: 68, fontWeight: 800, lineHeight: 1.05, letterSpacing: -2, color: "#00e5ff" }}>business on autopilot.</div>
        </div>
        <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
          {PRODUCTS.map((p) => (
            <div key={p} style={{ display: "flex", padding: "10px 18px", borderRadius: 999, border: "1px solid rgba(255,255,255,0.18)", fontSize: 22, color: "#c7cde0" }}>
              {p}
            </div>
          ))}
        </div>
      </div>
    ),
    size
  );
}
