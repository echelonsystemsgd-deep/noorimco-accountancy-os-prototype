import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BellRing, FileCheck2, ShieldCheck } from "lucide-react";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import { ClientOsPreview } from "@/components/portal/ClientOsPreview";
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
      title: "Client Portal | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `Branded Client Portal | ${prospect.firmName}`,
    description: `Preview the interactive ${prospect.firmName} client workspace for deadlines, document upload, and compliance.`,
    pathSuffix: "/portal",
  });
}

export default async function ProspectPortalPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return (
    <div>
      <ClientOsPreview prospect={prospect} />

      <section className="pb-14 sm:pb-20">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {[
              {
                Icon: BellRing,
                title: "Automated Deadline Chasing",
                body: "Clients receive timely reminders ahead of quarterly VAT, CT600, payroll, and Self Assessment cutoffs so nothing is filed late.",
              },
              {
                Icon: FileCheck2,
                title: "Centralised Document Vault",
                body: "Bank statements, invoices, tenancy agreements, and signed vouchers are stored in one encrypted workspace with live readiness tracking.",
              },
              {
                Icon: ShieldCheck,
                title: "Audit-Ready Compliance Controls",
                body: "Double-entry checks, Director's Loan Account monitoring, and statutory pack approvals keep every filing aligned with HMRC standards.",
              },
            ].map(({ Icon, title, body }) => (
              <div
                key={title}
                className="rounded-2xl border border-white/[0.08] bg-[#0D1015] p-6 space-y-3"
              >
                <div className="h-10 w-10 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 flex items-center justify-center">
                  <Icon className="h-5 w-5 text-[var(--accent)]" />
                </div>
                <h2 className="text-base font-semibold text-zinc-100">
                  {title}
                </h2>
                <p className="text-sm text-zinc-300 leading-relaxed">{body}</p>
              </div>
            ))}
          </div>

          <div className="rounded-3xl border border-[var(--accent)]/30 bg-[#0E1117] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                Ready to Onboard With {prospect.shortName}?
              </h2>
              <p className="mt-1.5 text-sm text-zinc-300">
                Complete our 60-second enquiry to receive fixed-fee guidance and
                your free initial consultation.
              </p>
            </div>
            <Link
              href={`/${prospect.slug}/enquiry`}
              className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#07080A] hover:opacity-90 shrink-0"
            >
              <span>Start 60-Second Enquiry</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
