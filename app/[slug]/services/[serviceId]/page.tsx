import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Check, MessageCircle, Phone } from "lucide-react";
import { ALL_PROSPECTS, getProspectBySlug } from "@/config/prospects";
import { buildWhatsAppHref } from "@/lib/utils";
import { buildProspectMetadata } from "@/lib/prospect-metadata";

function getServiceEditorialImage(serviceId: string, category: string): {
  src: string;
  alt: string;
} {
  const key = `${serviceId} ${category}`.toLowerCase();
  if (key.includes("property") || key.includes("cgt") || key.includes("mortgage")) {
    return {
      src: "/images/london-property-cgt.jpg",
      alt: "South East London residential property portfolio architecture at dusk",
    };
  }
  if (key.includes("limited-companies") || key.includes("corporate")) {
    return {
      src: "/images/london-advisory-hero.jpg",
      alt: "London financial district skyline for UK limited companies and corporate accounts",
    };
  }
  if (key.includes("payroll") || key.includes("self-assessment") || key.includes("personal")) {
    return {
      src: "/images/london-boardroom.jpg",
      alt: "London private client accountancy consultation boardroom",
    };
  }
  return {
    src: "/images/uk-tax-strategy.jpg",
    alt: "UK corporate tax planning and financial compliance desk",
  };
}

export function generateStaticParams() {
  return ALL_PROSPECTS.flatMap((prospect) =>
    prospect.services.map((service) => ({
      slug: prospect.slug,
      serviceId: service.id,
    }))
  );
}

interface ServicePageProps {
  params: Promise<{ slug: string; serviceId: string }>;
}

export async function generateMetadata({
  params,
}: ServicePageProps): Promise<Metadata> {
  const { slug, serviceId } = await params;
  const prospect = getProspectBySlug(slug);
  const service = prospect?.services.find((s) => s.id === serviceId);

  if (!prospect || !service) {
    return {
      title: "Service Details | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `${service.title} | ${prospect.firmName}`,
    description: service.summary,
    pathSuffix: `/services/${service.id}`,
  });
}

export default async function ProspectServiceDetailPage({
  params,
}: ServicePageProps) {
  const { slug, serviceId } = await params;
  const prospect = getProspectBySlug(slug);
  const service = prospect?.services.find((s) => s.id === serviceId);

  if (!prospect || !service) {
    notFound();
  }

  const base = `/${prospect.slug}`;
  const otherServices = prospect.services.filter((s) => s.id !== service.id);
  const quickWhatsAppHref = buildWhatsAppHref(
    prospect.whatsappDigits,
    `Hello ${prospect.firmName}, I would like to enquire about ${service.title}.`
  );

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Breadcrumb + Hero */}
        <div className="space-y-6">
          <Link
            href={`${base}/services`}
            className="inline-flex items-center gap-2 text-xs font-medium text-zinc-400 hover:text-[var(--accent-soft)] transition-colors"
          >
            <ArrowLeft className="h-3.5 w-3.5" />
            <span>Back to All Services</span>
          </Link>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-8 space-y-4">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                  {service.category}
                </span>
                {service.badge ? (
                  <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-soft)]">
                    {service.badge}
                  </span>
                ) : null}
              </div>

              <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.08] text-balance">
                {service.title}
              </h1>

              <p className="text-base sm:text-lg text-zinc-300 leading-relaxed max-w-3xl">
                {service.intro ?? service.summary}
              </p>

              <ul className="space-y-2.5 pt-2">
                {service.bullets.map((bullet) => (
                  <li
                    key={bullet}
                    className="flex items-start gap-2.5 text-sm sm:text-base text-zinc-200 leading-snug"
                  >
                    <Check className="h-4 w-4 text-[var(--accent)] shrink-0 mt-1" />
                    <span>{bullet}</span>
                  </li>
                ))}
              </ul>
            </div>

            <aside className="lg:col-span-4 rounded-3xl border border-white/[0.09] bg-[#0D1015] p-5 sm:p-6 space-y-4">
              {(() => {
                const serviceImage = getServiceEditorialImage(
                  service.id,
                  service.category
                );
                return (
                  <div className="relative overflow-hidden rounded-2xl border border-white/[0.08] aspect-[16/10]">
                    <Image
                      src={serviceImage.src}
                      alt={serviceImage.alt}
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 33vw"
                      className="object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/80 via-transparent to-transparent" />
                  </div>
                );
              })()}
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                Fixed-Fee Quote
              </p>
              <h2 className="font-serif text-2xl font-medium text-zinc-50">
                Discuss {service.title}
              </h2>
              <p className="text-sm text-zinc-300 leading-relaxed">
                Start with a free consultation and receive a clear, fixed-fee
                proposal tailored to your requirements.
              </p>
              <div className="space-y-2.5 pt-1">
                <Link
                  href={`${base}/enquiry?service=${encodeURIComponent(
                    service.intakePreset
                  )}`}
                  className="min-h-[48px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-3 text-sm font-semibold text-[#07080A] hover:opacity-90"
                >
                  <span>Start 60-Second Enquiry</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] px-4 py-2.5 text-sm font-semibold text-[#06120A]"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>WhatsApp Adviser</span>
                </a>
                <a
                  href={prospect.phoneHref}
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#080A0E] px-4 py-2.5 text-sm font-semibold text-zinc-100"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  <span className="tabular-nums">{prospect.phoneDisplay}</span>
                </a>
              </div>
            </aside>
          </div>
        </div>

        {/* Sub-Services Breakdown */}
        {service.subServices?.length ? (
          <div className="space-y-6 border-t border-white/[0.06] pt-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
              What Is Included
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
              {service.subServices.map((sub) => (
                <div
                  key={sub.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0D1015] p-6 space-y-2"
                >
                  <h3 className="text-base font-semibold text-zinc-100">
                    {sub.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {sub.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Service Benefits */}
        {service.benefits?.length ? (
          <div className="space-y-6 border-t border-white/[0.06] pt-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
              Key Client Benefits
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {service.benefits.map((benefit) => (
                <div
                  key={benefit.title}
                  className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 space-y-2"
                >
                  <h3 className="text-base font-semibold text-[var(--accent-soft)]">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {benefit.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Service-Specific FAQs */}
        {service.faqs?.length ? (
          <div className="space-y-6 border-t border-white/[0.06] pt-10">
            <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
              Common Questions on {service.title}
            </h2>
            <div className="space-y-3">
              {service.faqs.map((faq) => (
                <div
                  key={faq.question}
                  className="rounded-2xl border border-white/[0.08] bg-[#0D1015] p-6 space-y-2"
                >
                  <h3 className="text-base font-semibold text-zinc-100">
                    {faq.question}
                  </h3>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {faq.answer}
                  </p>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* Explore Other Services */}
        <div className="space-y-4 border-t border-white/[0.06] pt-10">
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
            Other {prospect.shortName} Services
          </p>
          <div className="flex flex-wrap gap-2.5">
            {otherServices.map((item) => (
              <Link
                key={item.id}
                href={`${base}/services/${item.id}`}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/[0.1] bg-[#0D1015] px-4 py-2 text-sm font-medium text-zinc-200 hover:border-[var(--accent)]/45 hover:text-[var(--accent-soft)] transition-colors"
              >
                <span>{item.title}</span>
                <ArrowRight className="h-3.5 w-3.5 text-[var(--accent)]" />
              </Link>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
