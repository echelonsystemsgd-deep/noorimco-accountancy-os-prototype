import type { Metadata, Viewport } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-cormorant",
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-plus-jakarta",
  display: "swap",
});

function resolveSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) {
    return new URL(explicit.startsWith("http") ? explicit : `https://${explicit}`);
  }
  const prodHost = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (prodHost) {
    return new URL(`https://${prodHost}`);
  }
  return new URL("https://preview.mercianwealth.com");
}

export const metadata: Metadata = {
  metadataBase: resolveSiteUrl(),
  title: {
    default: "Mercian Wealth | Private Client Architecture",
    template: "%s",
  },
  description:
    "Bespoke UK private client web architecture, interactive financial modellers, and branded client workspaces by Mercian Wealth.",
  applicationName: "Mercian Wealth",
  openGraph: {
    title: "Mercian Wealth | Private Client Architecture",
    description:
      "Bespoke UK private client web architecture, interactive financial modellers, and branded client workspaces.",
    siteName: "Mercian Wealth",
    locale: "en_GB",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mercian Wealth | Private Client Architecture",
    description:
      "Bespoke UK private client web architecture, interactive financial modellers, and branded client workspaces.",
  },
  robots: {
    index: false,
    follow: false,
  },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#07080A",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en-GB"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#07080A] text-zinc-100">{children}</body>
    </html>
  );
}
