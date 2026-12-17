import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { FaqsDetailView } from "@/components/prototype/FaqsDetailView";

export function generateStaticParams() {
  return ALL_PROSPECT_SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) return { title: "FAQs | Mercian Wealth" };

  return {
    title: `Frequently Asked Questions | ${prospect.firmName}`,
    description: `Answers on switching accountants, fixed fees, HMRC compliance, and tax planning with ${prospect.firmName}.`,
    robots: { index: false, follow: false },
  };
}

export default async function ProspectFaqsPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return <FaqsDetailView prospect={prospect} />;
}
