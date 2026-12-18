import { Suspense } from "react";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { EnquiryPageClient } from "@/components/prototype/EnquiryPageClient";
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
      title: "60-Second Enquiry | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `60-Second Free Consultation Enquiry | ${prospect.firmName}`,
    description: `Request fixed-fee guidance and a free consultation with ${prospect.firmName}.`,
    pathSuffix: "/enquiry",
  });
}

export default async function ProspectEnquiryPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return (
    <Suspense
      fallback={
        <div className="py-20 text-center text-sm text-zinc-400">
          Loading enquiry form...
        </div>
      }
    >
      <EnquiryPageClient prospect={prospect} />
    </Suspense>
  );
}
