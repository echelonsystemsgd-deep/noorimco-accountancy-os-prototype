import type { MetadataRoute } from "next";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "Mercian Wealth | Private Client Architecture",
    short_name: "Mercian Wealth",
    description:
      "Bespoke UK private client web architecture, interactive financial modellers, and branded client workspaces.",
    start_url: "/",
    display: "standalone",
    background_color: "#07080A",
    theme_color: "#07080A",
    lang: "en-GB",
  };
}
