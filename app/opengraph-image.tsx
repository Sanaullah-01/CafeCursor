import { ImageResponse } from "next/og";

export const runtime = "edge";

export const alt = "Blog Platform — full-stack blog";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function Image() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          padding: 64,
          background: "linear-gradient(135deg, #000000 0%, #1a1a1a 50%, #000000 100%)",
          color: "#ffffff",
          fontSize: 72,
          fontWeight: 700,
          letterSpacing: -2,
        }}
      >
        <div
          style={{
            fontSize: 28,
            color: "#06b6d4",
            marginBottom: 16,
            fontWeight: 600,
          }}
        >
          Blog Platform
        </div>
        <div
          style={{
            color: "#a78bfa",
          }}
        >
          Ideas worth shipping
        </div>
        <div
          style={{
            marginTop: 32,
            fontSize: 24,
            color: "#e5e5e5",
            fontWeight: 400,
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          Next.js • PostgreSQL • Auth.js • Cloudinary
        </div>
      </div>
    ),
    { ...size }
  );
}
