import { ImageResponse } from "next/og";

export const size = {
  width: 180,
  height: 180,
};

export const contentType = "image/png";

export default function AppleIcon() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          background: "#07080A",
          borderRadius: 38,
          border: "6px solid #D4AF37",
        }}
      >
        <div
          style={{
            width: 132,
            height: 132,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            borderRadius: 24,
            border: "2px solid rgba(212, 175, 55, 0.4)",
            background: "rgba(212, 175, 55, 0.06)",
          }}
        >
          <span
            style={{
              color: "#F0D88A",
              fontSize: 64,
              fontWeight: 700,
              fontFamily: "Georgia, serif",
              lineHeight: 1,
            }}
          >
            MW
          </span>
          <span
            style={{
              marginTop: 8,
              color: "#D4AF37",
              fontSize: 11,
              fontWeight: 600,
              letterSpacing: "0.24em",
              textTransform: "uppercase",
            }}
          >
            LONDON
          </span>
        </div>
      </div>
    ),
    { ...size }
  );
}
