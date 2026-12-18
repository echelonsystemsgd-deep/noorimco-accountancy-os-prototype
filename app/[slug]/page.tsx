import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import type { ProspectPrototypeConfig, WealthVertical } from "@/types/prototype";
import { ProspectLandingSummary } from "@/components/prototype/ProspectLandingSummary";
import { buildProspectMetadata } from "@/lib/prospect-metadata";

export function generateStaticParams() {
  return ALL_PROSPECT_SLUGS.map((slug) => ({ slug }));
}

interface ProspectPageProps {
  params: Promise<{ slug: string }>;
}

const SCHEMA_TYPE_BY_VERTICAL: Record<WealthVertical, string> = {
  accountancy: "AccountingService",
  mortgage_finance: "FinancialService",
  wealth_ifa: "FinancialService",
  property_estate: "RealEstateAgent",
  probate_legal_insurance: "LegalService",
};

const TITLE_SUFFIX_BY_VERTICAL: Record<WealthVertical, string> = {
  accountancy: "UK Accountants & Tax",
  mortgage_finance: "UK Mortgage Advisers",
  wealth_ifa: "UK Wealth Advisers",
  property_estate: "UK Property Specialists",
  probate_legal_insurance: "UK Probate Specialists",
};

function buildProspectJsonLd(prospect: ProspectPrototypeConfig) {
  return {
    "@context": "https://schema.org",
    "@type": SCHEMA_TYPE_BY_VERTICAL[prospect.vertical],
    name: prospect.firmName,
    description: prospect.tagline,
    telephone: prospect.phoneDisplay,
    email: prospect.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: prospect.officeAddress,
      addressCountry: "GB",
    },
    areaServed: {
      "@type": "Country",
      name: "United Kingdom",
    },
    openingHours: prospect.hours,
  };
}

export async function generateMetadata({
  params,
}: ProspectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);

  if (!prospect) {
    return {
      title: "Private Client Preview | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  const conciseDescription =
    prospect.tagline.length > 160
      ? `${prospect.tagline.slice(0, 157).replace(/\s+\S*$/, "").trimEnd()}...`
      : prospect.tagline;

  return buildProspectMetadata({
    prospect,
    title: `${prospect.firmName} | ${TITLE_SUFFIX_BY_VERTICAL[prospect.vertical]}`,
    description: conciseDescription,
  });
}

export default async function ProspectPrototypePage({
  params,
}: ProspectPageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);

  if (!prospect) {
    notFound();
  }

  const jsonLd = buildProspectJsonLd(prospect);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      <ProspectLandingSummary prospect={prospect} />
    </>
  );
}
