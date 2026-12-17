import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { ProspectPrototypeView } from "@/components/prototype/ProspectPrototypeView";

export function generateStaticParams() {
  return ALL_PROSPECT_SLUGS.map((slug) => ({ slug }));
}

interface ProspectPageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({
  params,
}: ProspectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);

  if (!prospect) {
    return {
      title: "Prototype Not Found | Mercian Wealth",
    };
  }

  return {
    title: `${prospect.firmName} | ${prospect.verticalLabel}`,
    description: prospect.tagline,
    robots: {
      index: false,
      follow: false,
    },
  };
}

export default async function ProspectPrototypePage({
  params,
}: ProspectPageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);

  if (!prospect) {
    notFound();
  }

  return <ProspectPrototypeView prospect={prospect} />;
}
