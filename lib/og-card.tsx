import { ImageResponse } from "next/og";
import { getProspectBySlug } from "@/config/prospects";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

export function renderProspectOgCard(slug: string) {
  const prospect = getProspectBySlug(slug);

  const accent = prospect?.theme.accentHex ?? "#D4AF37";
  const accentSoft = prospect?.theme.accentSoftHex ?? "#F0D88A";
  const locationLabel = prospect
    ? `${prospect.locationShort.toUpperCase()} · PRIVATE CLIENT SYSTEM`
    : "LONDON · PRIVATE CLIENT ARCHITECTURE";
  const firmName = prospect?.firmName ?? "Mercian Wealth";
  const monogram = prospect?.monogram ?? "MW";
  const tagline =
    prospect?.tagline ??
    "Bespoke UK private client web architecture and interactive workspaces.";
  const serviceTags = prospect
    ? prospect.services.slice(0, 3).map((s) => s.title)
    : ["Tax & Compliance", "Client Workspace", "60-Second Guided Intake"];

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          padding: "56px 64px",
          background:
            "radial-gradient(circle at 82% 16%, rgba(212, 175, 55, 0.16), transparent 46%), #07080A",
          color: "#F4F4F5",
          border: "1px solid rgba(255, 255, 255, 0.08)",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {/* Top Row: Eyebrow + Monogram Crest */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              fontSize: 16,
              fontWeight: 600,
              letterSpacing: "0.22em",
              color: accent,
            }}
          >
            {locationLabel}
          </div>

          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              width: 68,
              height: 68,
              borderRadius: 16,
              border: `2px solid ${accent}`,
              background: "rgba(212, 175, 55, 0.1)",
              color: accentSoft,
              fontSize: 24,
              fontWeight: 700,
              fontFamily: "Georgia, serif",
              letterSpacing: "0.06em",
            }}
          >
            {monogram}
          </div>
        </div>

        {/* Middle Row: Firm Name & Value Proposition */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 960,
          }}
        >
          <div
            style={{
              fontSize: 64,
              fontWeight: 600,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              fontFamily: "Georgia, serif",
              color: "#FAFAFA",
            }}
          >
            {firmName}
          </div>

          <div
            style={{
              fontSize: 24,
              lineHeight: 1.4,
              color: "#D4D4D8",
              maxWidth: 880,
            }}
          >
            {tagline}
          </div>

          {/* Services Strip */}
          <div
            style={{
              display: "flex",
              flexWrap: "wrap",
              gap: 12,
              marginTop: 8,
            }}
          >
            {serviceTags.map((label) => (
              <div
                key={label}
                style={{
                  display: "flex",
                  alignItems: "center",
                  padding: "10px 18px",
                  borderRadius: 12,
                  border: "1px solid rgba(212, 175, 55, 0.35)",
                  background: "rgba(212, 175, 55, 0.08)",
                  color: accentSoft,
                  fontSize: 16,
                  fontWeight: 500,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Subtle Credit & Direct Location */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            borderTop: "1px solid rgba(255, 255, 255, 0.1)",
            paddingTop: 22,
            fontSize: 16,
            color: "#A1A1AA",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ color: accent, fontWeight: 600 }}>
              Interactive Tax Estimator · Branded Client Portal · 60-Second Enquiry
            </span>
          </div>
          <div style={{ display: "flex", color: "#D4D4D8", fontWeight: 500 }}>
            Prepared by Mercian Wealth
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
    }
  );
}
