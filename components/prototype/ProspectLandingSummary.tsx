import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Briefcase,
  Calculator,
  Check,
  Clock,
  HelpCircle,
  Lock,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Users,
} from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { buildWhatsAppHref } from "@/lib/utils";

export function ProspectLandingSummary({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const base = `/${prospect.slug}`;
  const quickWhatsAppHref = buildWhatsAppHref(
    prospect.whatsappDigits,
    `Hello ${prospect.firmName}, I would like to arrange a free initial consultation.`
  );

  const summarySections = [
    {
      eyebrow: "Practice Areas",
      title: "Services & Fixed Fees",
      description: `Explore all ${prospect.services.length} specialist services across ${prospect.serviceCategories
        .filter((c) => c !== "All")
        .join(", ")} with clear upfront scope.`,
      highlights: prospect.services.slice(0, 3).map((s) => s.title),
      ctaLabel: "Explore All Services",
      href: `${base}/services`,
      Icon: Briefcase,
    },
    {
      eyebrow: "Interactive Modeller",
      title: "UK Tax & Financial Estimator",
      description:
        prospect.vertical === "accountancy"
          ? "Compare Section 24 Property SPV vs personal ownership tax and estimate CT600 corporation tax before your call."
          : "Run real UK financial scenarios with live figures and carry your results straight into a consultation brief.",
      highlights:
        prospect.vertical === "accountancy"
          ? [
              "Section 24 Property SPV Relief (ITTOIA 2005 vs CTA 2010)",
              "Limited Company CT600 & Director Take-Home",
              "One-click scenario handoff to enquiry",
            ]
          : [
              "Live UK threshold calculations",
              "Instant visual scenario breakdown",
              "One-click handoff into consultation brief",
            ],
      ctaLabel: "Launch Tax Estimator",
      href: `${base}/estimator`,
      Icon: Calculator,
    },
    {
      eyebrow: "Standalone SaaS Preview",
      title: "Practice & Client OS Dashboard",
      description: `Step into the full dual-view ${prospect.shortName} workspace featuring both the Partner Command Centre and the Client Portal.`,
      highlights: [
        "Practice Admin: compliance matrix & 1-click WhatsApp chasing",
        "Client View: digital HMRC e-signature & encrypted document vault",
        "Website lead pipeline & Section 455 DLA guard",
      ],
      ctaLabel: "Launch Practice & Client OS",
      href: `${base}/portal`,
      Icon: Lock,
    },
    {
      eyebrow: "Our Practice",
      title: `About ${prospect.shortName} & Team`,
      description: `${prospect.about.differentiatorBadge}. Meet the advisers behind our fixed-fee, 24/7 client-first approach.`,
      highlights: [
        prospect.pillars[0]?.title ?? "Expert Tax Support",
        prospect.pillars[1]?.title ?? "Fixed & Transparent Fees",
        prospect.pillars[4]?.title ?? "Fast 24/7 Response Times",
      ],
      ctaLabel: "Meet the Practice",
      href: `${base}/about`,
      Icon: Users,
    },
    {
      eyebrow: "Straight Answers",
      title: "Switching & UK Tax FAQs",
      description:
        "Clear answers on switching accountants smoothly, fixed-fee pricing, MTD VAT compliance, and SPV structuring.",
      highlights: prospect.faqs.slice(0, 2).map((f) => f.question),
      ctaLabel: "Read All FAQs",
      href: `${base}/faqs`,
      Icon: HelpCircle,
    },
  ];

  return (
    <>
      {/* Hero Summary (100% immediate first-paint opacity) */}
      <section className="relative overflow-hidden pt-8 pb-12 sm:pt-14 sm:pb-16 lg:pt-16 lg:pb-20">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
        >
          <Image
            src="/images/london-advisory-hero.jpg"
            alt=""
            fill
            priority
            sizes="100vw"
            className="object-cover object-center opacity-25"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-[#07080A]/75 via-[#07080A]/82 to-[#07080A]" />
          <div
            className="absolute inset-x-0 top-0 h-[420px] opacity-40"
            style={{
              background:
                "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212, 175, 55, 0.16), transparent 72%)",
            }}
          />
        </div>

        <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <div className="lg:col-span-7 xl:col-span-8">
              <p className="text-[11px] sm:text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3.5">
                {prospect.hero.eyebrow}
              </p>

              <h1 className="font-serif text-[34px] sm:text-5xl lg:text-[56px] font-medium tracking-[-0.015em] text-zinc-50 leading-[1.06] text-balance">
                {prospect.hero.headline}
              </h1>

              <p className="mt-4 sm:mt-5 max-w-2xl text-[15px] sm:text-lg text-zinc-300 leading-relaxed">
                {prospect.hero.subheadline}
              </p>

              <div className="mt-6 sm:mt-7 flex flex-col sm:flex-row gap-3">
                <Link
                  href={`${base}/enquiry`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90"
                >
                  <span>{prospect.hero.primaryCta}</span>
                  <ArrowRight className="h-4 w-4" />
                </Link>

                <Link
                  href={`${base}/estimator`}
                  className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.15] bg-[#0E1117] px-6 py-3 text-sm font-semibold text-zinc-100 hover:border-white/[0.28] hover:bg-white/[0.04]"
                >
                  <span>{prospect.hero.secondaryCta}</span>
                </Link>
              </div>
            </div>

            {/* Direct Practice Desk */}
            <aside className="lg:col-span-5 xl:col-span-4 rounded-3xl border border-white/[0.1] bg-[#0E1117] p-5 sm:p-6 space-y-4 shadow-2xl">
              <div className="border-b border-white/[0.08] pb-3.5">
                <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Direct Practice Desk
                </p>
                <p className="mt-1 text-base font-semibold text-zinc-50">
                  {prospect.firmName}
                </p>
              </div>

              <div className="space-y-3 text-sm">
                <div className="flex items-start gap-3">
                  <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                  <span className="text-zinc-200 leading-snug">
                    {prospect.officeAddress}
                  </span>
                </div>
                <div className="flex items-center gap-3">
                  <Clock className="h-4 w-4 text-[var(--accent)] shrink-0" />
                  <span className="text-zinc-200">{prospect.hours}</span>
                </div>
                <div className="flex items-center gap-3">
                  <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                  <a
                    href={`mailto:${prospect.email}`}
                    className="text-zinc-100 hover:text-[var(--accent-soft)] break-all"
                  >
                    {prospect.email}
                  </a>
                </div>
              </div>

              <div className="grid grid-cols-1 gap-2.5 pt-1">
                <a
                  href={prospect.phoneHref}
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#080A0E] px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:border-white/[0.26]"
                >
                  <Phone className="h-4 w-4 text-[var(--accent)]" />
                  <span className="tabular-nums">{prospect.phoneDisplay}</span>
                </a>
                <a
                  href={quickWhatsAppHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/35 bg-emerald-500/12 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/18"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Message on WhatsApp</span>
                </a>
              </div>
            </aside>
          </div>

          {/* Trust Strip */}
          <div className="mt-10 sm:mt-12 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3 border-t border-white/[0.08] pt-6">
            {prospect.hero.trustStrip.map((item) => (
              <div
                key={item}
                className="flex items-start gap-2.5 text-xs sm:text-sm text-zinc-200 leading-snug"
              >
                <Check className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                <span>{item}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Executive Summary of Main Pages */}
      <section className="py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-8 sm:mb-10">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2.5">
              Practice Overview
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
              Everything You Need to Review {prospect.shortName} in Detail.
            </h2>
            <p className="mt-3.5 text-base text-zinc-300 leading-relaxed">
              Select any area below to explore full service specifications, run
              live UK tax calculations, or step inside the Practice &amp; Client OS.
            </p>
          </div>

          {/* Curated Editorial Photography Strip (aligned per vertical & practice copy) */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
            {(prospect.vertical === "mortgage_finance"
              ? [
                  {
                    src: "/images/london-property-cgt.jpg",
                    alt: "London residential and buy-to-let properties at dusk",
                    eyebrow: "Residential & BTL Mortgages",
                    caption:
                      "Whole-of-market rates for home movers, SPVs & landlords",
                    href: `${base}/services`,
                  },
                  {
                    src: "/images/uk-tax-strategy.jpg",
                    alt: "UK borrowing capacity and repayment modelling workspace",
                    eyebrow: "Borrowing & Repayment Modeller",
                    caption:
                      "Compare lender multiples and monthly repayments live",
                    href: `${base}/estimator`,
                  },
                  {
                    src: "/images/london-boardroom.jpg",
                    alt: "Private London mortgage advisory consultation room",
                    eyebrow: `${prospect.locationShort} Advisers`,
                    caption:
                      "Direct broker consultations in person, by phone, or video",
                    href: `${base}/about`,
                  },
                ]
              : prospect.vertical === "wealth_ifa"
                ? [
                    {
                      src: "/images/uk-tax-strategy.jpg",
                      alt: "Private client wealth and retirement planning workspace",
                      eyebrow: "Independent Wealth Planning",
                      caption:
                        "Pensions, ISA wrappers, portfolio management & IHT",
                      href: `${base}/services`,
                    },
                    {
                      src: "/images/london-advisory-hero.jpg",
                      alt: "London financial district skyline at dusk",
                      eyebrow: "Allowance & Tax Modeller",
                      caption:
                        "Model UK pension carry-forward and ISA efficiency live",
                      href: `${base}/estimator`,
                    },
                    {
                      src: "/images/london-boardroom.jpg",
                      alt: "London private client wealth advisory boardroom",
                      eyebrow: `${prospect.locationShort} Practice`,
                      caption:
                        "Whole-of-market independent advice with transparent fees",
                      href: `${base}/about`,
                    },
                  ]
                : [
                    {
                      src: "/images/uk-tax-strategy.jpg",
                      alt: "UK accounting, VAT, and corporate tax planning desk",
                      eyebrow: "Services & Fixed Fees",
                      caption:
                        "VAT, Tax Planning, Limited Companies, Payroll & Self Assessment",
                      href: `${base}/services`,
                    },
                    {
                      src: "/images/london-property-cgt.jpg",
                      alt: "South East London residential townhouses for UK landlords and SPVs",
                      eyebrow: "Property & UK Tax Estimator",
                      caption:
                        "Compare Section 24 SPV relief & Limited Company CT600 live",
                      href: `${base}/estimator`,
                    },
                    {
                      src: "/images/london-boardroom.jpg",
                      alt: "Modern London private client accountancy consultation boardroom",
                      eyebrow: `${prospect.locationShort} Advisory Office`,
                      caption:
                        "In-person, telephone & video consultations with 24/7 support",
                      href: `${base}/about`,
                    },
                  ]
            ).map((card) => (
              <Link
                key={card.href}
                href={card.href}
                className="group relative overflow-hidden rounded-2xl border border-white/[0.09] bg-[#0D1016] aspect-[16/10] block"
              >
                <Image
                  src={card.src}
                  alt={card.alt}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080A] via-[#07080A]/50 to-transparent" />
                <div className="absolute inset-x-0 bottom-0 p-4 sm:p-5">
                  <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    {card.eyebrow}
                  </p>
                  <p className="mt-1 text-sm font-medium text-zinc-100 leading-snug">
                    {card.caption}
                  </p>
                </div>
              </Link>
            ))}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
            {summarySections.map((section) => {
              const Icon = section.Icon;
              return (
                <div
                  key={section.href}
                  className="rounded-2xl border border-white/[0.08] bg-[#0E1117] p-6 flex flex-col justify-between gap-6 transition-colors hover:border-white/[0.18]"
                >
                  <div className="space-y-4">
                    <div className="flex items-center justify-between gap-3">
                      <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                        {section.eyebrow}
                      </span>
                      <div className="h-9 w-9 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 flex items-center justify-center shrink-0">
                        <Icon className="h-4 w-4 text-[var(--accent)]" />
                      </div>
                    </div>

                    <div>
                      <h3 className="font-serif text-2xl font-medium text-zinc-50 leading-snug text-balance">
                        {section.title}
                      </h3>
                      <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                        {section.description}
                      </p>
                    </div>

                    <ul className="space-y-2 pt-1">
                      {section.highlights.map((item) => (
                        <li
                          key={item}
                          className="flex items-start gap-2 text-xs sm:text-sm text-zinc-300 leading-snug"
                        >
                          <Check className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="pt-4 border-t border-white/[0.07]">
                    <Link
                      href={section.href}
                      className="min-h-[44px] w-full inline-flex items-center justify-between rounded-xl border border-white/[0.12] bg-[#080A0E] px-4 py-2.5 text-sm font-semibold text-[var(--accent-soft)] hover:border-[var(--accent)]/45 hover:bg-[var(--accent)]/10 transition-colors"
                    >
                      <span>{section.ctaLabel}</span>
                      <ArrowRight className="h-4 w-4 shrink-0" />
                    </Link>
                  </div>
                </div>
              );
            })}

            {/* 6th Balanced Card: Direct 60-Second Guided Enquiry */}
            <div className="rounded-2xl border border-[var(--accent)]/35 bg-[#101319] p-6 flex flex-col justify-between gap-6">
              <div className="space-y-4">
                <span className="text-[11px] font-semibold uppercase tracking-[0.18em] text-[var(--accent)] block">
                  Free Initial Consultation
                </span>
                <div>
                  <h3 className="font-serif text-2xl font-medium text-zinc-50 leading-snug text-balance">
                    60-Second Guided Enquiry
                  </h3>
                  <p className="mt-2.5 text-sm text-zinc-300 leading-relaxed">
                    Answer three quick questions to receive transparent
                    indicative fee guidance and a pre-filled WhatsApp or
                    callback brief.
                  </p>
                </div>
                <ul className="space-y-2 pt-1">
                  {[
                    "Indicative fixed-fee guidance by turnover band",
                    "Zero obligation free initial consultation",
                    "One-tap WhatsApp or direct SE13 phone handoff",
                  ].map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-xs sm:text-sm text-zinc-200 leading-snug"
                    >
                      <Check className="h-3.5 w-3.5 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="pt-4 border-t border-white/[0.08]">
                <Link
                  href={`${base}/enquiry`}
                  className="min-h-[46px] w-full inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90"
                >
                  <span>Start 60-Second Enquiry</span>
                  <ArrowRight className="h-4 w-4 shrink-0" />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
