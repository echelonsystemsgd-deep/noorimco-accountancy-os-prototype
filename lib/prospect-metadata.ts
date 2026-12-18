import type { Metadata } from "next";
import type { ProspectPrototypeConfig } from "@/types/prototype";

interface BuildProspectMetadataInput {
  prospect: ProspectPrototypeConfig;
  title: string;
  description: string;
  pathSuffix?: string;
}

/**
 * Generates consistent, fully white-labelled Next.js metadata (title, description,
 * canonical URL, OpenGraph, Twitter Card, and private noindex robots) for every
 * prospect route and subpage.
 */
export function buildProspectMetadata({
  prospect,
  title,
  description,
  pathSuffix = "",
}: BuildProspectMetadataInput): Metadata {
  const normalizedSuffix = pathSuffix
    ? pathSuffix.startsWith("/")
      ? pathSuffix
      : `/${pathSuffix}`
    : "";
  const canonicalPath = `/${prospect.slug}${normalizedSuffix}`;
  const ogImageUrl = `/${prospect.slug}/opengraph-image`;
  const twitterImageUrl = `/${prospect.slug}/twitter-image`;

  return {
    title,
    description,
    applicationName: prospect.firmName,
    alternates: {
      canonical: canonicalPath,
    },
    openGraph: {
      title,
      description,
      siteName: prospect.firmName,
      locale: "en_GB",
      type: "website",
      url: canonicalPath,
      images: [
        {
          url: ogImageUrl,
          width: 1200,
          height: 630,
          type: "image/png",
          alt: `${prospect.firmName} preview card`,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [
        {
          url: twitterImageUrl,
          width: 1200,
          height: 630,
          alt: `${prospect.firmName} preview card`,
        },
      ],
    },
    robots: {
      index: false,
      follow: false,
    },
  };
}
