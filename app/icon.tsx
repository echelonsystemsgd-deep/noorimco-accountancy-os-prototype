import { ImageResponse } from "next/og";

export const size = {
  width: 32,
  height: 32,
};

export const contentType = "image/png";

export default function Icon() {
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
          borderRadius: 7,
          border: "1.5px solid #D4AF37",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            width: 22,
            height: 22,
            borderRadius: 4,
            border: "1px solid rgba(212, 175, 55, 0.45)",
            color: "#F0D88A",
            fontSize: 13,
            fontWeight: 700,
            fontFamily: "Georgia, serif",
            letterSpacing: "0.02em",
          }}
        >
          M
        </div>
      </div>
    ),
    { ...size }
  );
}
