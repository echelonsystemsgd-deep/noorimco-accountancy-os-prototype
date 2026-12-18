import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { ServicesDetailView } from "@/components/prototype/ServicesDetailView";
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
      title: "Services | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `Services & Fixed Fees | ${prospect.firmName}`,
    description: `Explore fixed-fee services from ${prospect.firmName} in ${prospect.locationShort}.`,
    pathSuffix: "/services",
  });
}

export default async function ProspectServicesPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return <ServicesDetailView prospect={prospect} />;
}
