import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { PracticeOsApp } from "@/components/portal/PracticeOsApp";
import { buildProspectMetadata } from "@/lib/prospect-metadata";

export function generateStaticParams() {
  return ALL_PROSPECT_SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) {
    return {
      title: "Practice & Client OS | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `Practice & Client OS | ${prospect.firmName}`,
    description: `Interactive Practice Command Centre and Client Workspace for ${prospect.firmName} (${prospect.locationShort}).`,
    pathSuffix: "/portal",
  });
}

export default async function ProspectPortalPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return <PracticeOsApp prospect={prospect} />;
}
