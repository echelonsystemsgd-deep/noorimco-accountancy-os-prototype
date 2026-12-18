import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { EstimatorPageClient } from "@/components/prototype/EstimatorPageClient";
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
      title: "UK Financial Estimator | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `Interactive UK Tax Estimator | ${prospect.firmName}`,
    description: `Model your UK tax and financial position with ${prospect.firmName}.`,
    pathSuffix: "/estimator",
  });
}

export default async function ProspectEstimatorPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return (
    <div>
      <EstimatorPageClient prospect={prospect} />

      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="rounded-3xl border border-white/[0.08] bg-[#0D1015] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Next Step
              </p>
              <h2 className="mt-1 font-serif text-2xl font-medium text-zinc-50">
                Want to See How Ongoing Deadlines Are Tracked?
              </h2>
              <p className="mt-1 text-sm text-zinc-300">
                Explore the branded {prospect.shortName} Client Portal preview.
              </p>
            </div>
            <Link
              href={`/${prospect.slug}/portal`}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-5 py-2.5 text-sm font-semibold text-[var(--accent-soft)] hover:bg-[var(--accent)]/20 shrink-0"
            >
              <span>Review Client Portal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
