import { ImageResponse } from "next/og";

export const runtime = "edge";
export const alt = "Dhruv Shah — Full-Stack Developer & Creative Technologist";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "64px 72px",
          background: "#0a0a0a",
          color: "#ffffff",
          position: "relative",
          fontFamily: "sans-serif",
        }}
      >
        {/* Subtle purple glow accent */}
        <div
          style={{
            position: "absolute",
            top: "-120px",
            right: "-80px",
            width: "520px",
            height: "520px",
            borderRadius: "9999px",
            background: "radial-gradient(circle, rgba(112,0,255,0.45) 0%, rgba(112,0,255,0) 70%)",
          }}
        />
        <div
          style={{
            position: "absolute",
            bottom: "-140px",
            left: "-100px",
            width: "440px",
            height: "440px",
            borderRadius: "9999px",
            background: "radial-gradient(circle, rgba(168,85,247,0.22) 0%, rgba(168,85,247,0) 70%)",
          }}
        />

        {/* Top bar */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "12px",
              fontSize: "20px",
              letterSpacing: "0.18em",
              color: "rgba(255,255,255,0.7)",
              textTransform: "uppercase",
            }}
          >
            <div
              style={{
                width: "12px",
                height: "12px",
                borderRadius: "9999px",
                background: "#27C93F",
              }}
            />
            Available for Projects
          </div>
          <div
            style={{
              padding: "10px 22px",
              borderRadius: "9999px",
              border: "1px solid rgba(112,0,255,0.6)",
              background: "rgba(112,0,255,0.18)",
              fontSize: "20px",
              color: "#d8b4fe",
            }}
          >
            dhruvdevelop.vercel.app
          </div>
        </div>

        {/* Main headline */}
        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div
            style={{
              fontSize: "88px",
              fontWeight: 900,
              letterSpacing: "-0.04em",
              lineHeight: 1,
            }}
          >
            DHRUV SHAH
          </div>
          <div
            style={{
              fontSize: "34px",
              fontWeight: 500,
              color: "rgba(255,255,255,0.78)",
              letterSpacing: "-0.02em",
            }}
          >
            Full-Stack Developer &amp; Creative Technologist
          </div>
        </div>

        {/* Bottom tech pills */}
        <div style={{ display: "flex", gap: "14px", alignItems: "center" }}>
          {["Next.js", "React", "TypeScript", "Three.js", "AI & Computer Vision"].map((item) => (
            <div
              key={item}
              style={{
                padding: "10px 20px",
                borderRadius: "9999px",
                background: "rgba(255,255,255,0.06)",
                border: "1px solid rgba(255,255,255,0.14)",
                fontSize: "20px",
                color: "rgba(255,255,255,0.85)",
              }}
            >
              {item}
            </div>
          ))}
        </div>
      </div>
    ),
    { ...size }
  );
}
