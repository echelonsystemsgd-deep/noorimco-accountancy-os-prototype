import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { FaqsDetailView } from "@/components/prototype/FaqsDetailView";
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
      title: "FAQs | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `Frequently Asked Questions | ${prospect.firmName}`,
    description: `Answers on switching accountants, fixed fees, HMRC compliance, and tax planning with ${prospect.firmName}.`,
    pathSuffix: "/faqs",
  });
}

export default async function ProspectFaqsPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return <FaqsDetailView prospect={prospect} />;
}
