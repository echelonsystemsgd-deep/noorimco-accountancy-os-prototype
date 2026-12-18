import { readFile } from "node:fs/promises";
import path from "node:path";
import { ImageResponse } from "next/og";
import { getProspectBySlug } from "@/config/prospects";

export const OG_IMAGE_SIZE = {
  width: 1200,
  height: 630,
};

async function loadPublicLogoDataUri(logoPath?: string): Promise<string | null> {
  if (!logoPath || !logoPath.startsWith("/")) return null;
  try {
    const filePath = path.join(process.cwd(), "public", logoPath.slice(1));
    const buffer = await readFile(filePath);
    const ext = path.extname(filePath).toLowerCase();
    const mime =
      ext === ".png"
        ? "image/png"
        : ext === ".jpg" || ext === ".jpeg"
          ? "image/jpeg"
          : ext === ".webp"
            ? "image/webp"
            : null;
    if (!mime) return null;
    return `data:${mime};base64,${buffer.toString("base64")}`;
  } catch {
    return null;
  }
}

export async function renderProspectOgCard(slug: string) {
  const prospect = getProspectBySlug(slug);

  const accent = prospect?.theme.accentHex ?? "#D4AF37";
  const accentSoft = prospect?.theme.accentSoftHex ?? "#F0D88A";
  const locationLabel = prospect
    ? `${prospect.locationShort.toUpperCase()}  ·  ${prospect.verticalLabel.toUpperCase()}`
    : "LONDON  ·  PRIVATE CLIENT ARCHITECTURE";
  const firmName = prospect?.firmName ?? "Mercian Wealth";
  const monogram = prospect?.monogram ?? "MW";
  const tagline =
    prospect?.tagline ??
    "Bespoke UK private client web architecture and interactive workspaces.";
  const serviceTags = prospect
    ? prospect.services.slice(0, 3).map((s) => s.title)
    : ["Tax & Compliance", "Client Workspace", "60-Second Guided Intake"];

  const logoDataUri = await loadPublicLogoDataUri(prospect?.logoPath);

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
            "radial-gradient(circle at 84% 16%, rgba(212, 175, 55, 0.2), transparent 46%), #07080A",
          color: "#F4F4F5",
          border: "1px solid rgba(255, 255, 255, 0.08)",
        }}
      >
        {/* Top Row: Eyebrow + Brand Crest */}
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
              fontSize: 15,
              fontWeight: 700,
              letterSpacing: "0.18em",
              color: accent,
            }}
          >
            {locationLabel}
          </div>

          {logoDataUri ? (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 82,
                height: 82,
                borderRadius: 18,
                border: `2px solid rgba(212, 175, 55, 0.55)`,
                background: "rgba(13, 16, 22, 0.92)",
                padding: 10,
              }}
            >
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img
                src={logoDataUri}
                alt={`${firmName} crest`}
                width={60}
                height={60}
                style={{ objectFit: "contain" }}
              />
            </div>
          ) : (
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                width: 72,
                height: 72,
                borderRadius: 18,
                border: `2px solid ${accent}`,
                background: "rgba(212, 175, 55, 0.1)",
                color: accentSoft,
                fontSize: 24,
                fontWeight: 700,
                letterSpacing: "0.06em",
              }}
            >
              {monogram}
            </div>
          )}
        </div>

        {/* Middle Row: Firm Name & Value Proposition */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            gap: 20,
            maxWidth: 980,
          }}
        >
          <div
            style={{
              fontSize: 60,
              fontWeight: 700,
              lineHeight: 1.08,
              letterSpacing: "-0.02em",
              color: "#FAFAFA",
            }}
          >
            {firmName}
          </div>

          <div
            style={{
              fontSize: 23,
              lineHeight: 1.45,
              color: "#D4D4D8",
              maxWidth: 900,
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
              marginTop: 6,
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
                  fontWeight: 600,
                }}
              >
                {label}
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Row: Capabilities & Credit */}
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
              UK Tax Estimator  ·  Practice &amp; Client OS  ·  60-Second Enquiry
            </span>
          </div>
          <div style={{ display: "flex", color: "#E4E4E7", fontWeight: 600 }}>
            Prepared by Mercian Wealth
          </div>
        </div>
      </div>
    ),
    {
      ...OG_IMAGE_SIZE,
      headers: {
        "Cache-Control":
          "public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800",
      },
    }
  );
}
