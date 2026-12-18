"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Check } from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { SpotlightCard } from "@/components/ui/SpotlightCard";

export function ServicesDetailView({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const [activeCategory, setActiveCategory] = useState<string>(
    prospect.serviceCategories[0] ?? "All"
  );

  const filteredServices =
    activeCategory === "All"
      ? prospect.services
      : prospect.services.filter((s) => s.category === activeCategory);

  const base = `/${prospect.slug}`;

  const activeCategoryLower = activeCategory.toLowerCase();
  const activeVisual =
    activeCategoryLower.includes("property") ||
    activeCategoryLower.includes("cgt") ||
    activeCategoryLower.includes("mortgage") ||
    activeCategoryLower.includes("buy-to-let")
      ? {
          src: "/images/london-property-cgt.jpg",
          alt: "London residential property portfolio architecture at dusk",
          caption: "Property, SPV & Capital Gains Structuring",
        }
      : activeCategoryLower.includes("personal") ||
          activeCategoryLower.includes("self") ||
          activeCategoryLower.includes("retirement")
        ? {
            src: "/images/london-boardroom.jpg",
            alt: "London private client consultation boardroom",
            caption: "Personal Tax & Private Client Advisory",
          }
        : activeCategoryLower.includes("limited") ||
            activeCategoryLower.includes("corporate")
          ? {
              src: "/images/london-advisory-hero.jpg",
              alt: "London financial district skyline at dusk",
              caption: "Limited Companies, CT600 & MTD VAT",
            }
          : {
              src: "/images/uk-tax-strategy.jpg",
              alt: "UK tax strategy and corporate advisory workspace",
              caption: `${prospect.verticalLabel} · Fixed-Fee Scope`,
            };

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="space-y-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-8 items-center">
            <div className="lg:col-span-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2.5">
                Practice Areas · {prospect.firmName}
              </p>
              <h1 className="font-serif text-3xl sm:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.08] text-balance">
                Specialist Services Built Around Clear Fixed Fees.
              </h1>
              <p className="mt-4 text-base text-zinc-300 leading-relaxed">
                Every service below is scoped upfront with fixed, transparent
                pricing, HMRC compliance checks, and direct access to your
                dedicated {prospect.locationShort} adviser.
              </p>
            </div>

            <div className="lg:col-span-5 relative overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0D1016] aspect-[16/10]">
              <Image
                src={activeVisual.src}
                alt={activeVisual.alt}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 42vw"
                className="object-cover transition-opacity duration-300"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/85 via-transparent to-transparent" />
              <div className="absolute inset-x-0 bottom-0 p-4">
                <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
                  {activeVisual.caption}
                </p>
              </div>
            </div>
          </div>

          {/* Filter Tabs */}
          <div
            role="tablist"
            aria-label="Filter services by category"
            className="flex flex-wrap gap-2 pt-1"
          >
            {prospect.serviceCategories.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  type="button"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`relative min-h-[44px] rounded-xl px-4 py-2 text-xs sm:text-sm font-medium transition-colors cursor-pointer whitespace-nowrap ${
                    active
                      ? "text-[var(--accent-soft)]"
                      : "text-zinc-300 hover:text-zinc-100 border border-white/[0.09] bg-[#0D1015]"
                  }`}
                >
                  {active ? (
                    <motion.span
                      layoutId="services-page-filter-pill"
                      transition={{
                        type: "spring",
                        stiffness: 380,
                        damping: 32,
                      }}
                      className="absolute inset-0 rounded-xl border border-[var(--accent)]/45 bg-[var(--accent)]/15"
                    />
                  ) : null}
                  <span className="relative z-10">{category}</span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced 3x2 / 2-col Grid */}
        <div
          className={`grid grid-cols-1 md:grid-cols-2 ${
            filteredServices.length === 2 ? "lg:grid-cols-2" : "lg:grid-cols-3"
          } gap-5`}
        >
          {filteredServices.map((service) => (
            <SpotlightCard key={service.id}>
              <div className="p-6 sm:p-7 h-full flex flex-col justify-between gap-6">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                      {service.category}
                    </span>
                    {service.badge ? (
                      <span className="rounded-full border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[11px] font-medium text-[var(--accent-soft)]">
                        {service.badge}
                      </span>
                    ) : null}
                  </div>

                  <h2 className="font-serif text-2xl font-medium text-zinc-50 leading-snug text-balance">
                    {service.title}
                  </h2>
                  <p className="mt-3 text-sm text-zinc-300 leading-relaxed">
                    {service.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5">
                    {service.bullets.map((bullet) => (
                      <li
                        key={bullet}
                        className="flex items-start gap-2.5 text-sm text-zinc-300 leading-snug"
                      >
                        <Check className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="pt-4 border-t border-white/[0.06] flex flex-wrap items-center justify-between gap-3">
                  <Link
                    href={`${base}/services/${service.id}`}
                    className="min-h-[44px] inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors"
                  >
                    <span>View Full Details</span>
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                  <Link
                    href={`${base}/enquiry?service=${encodeURIComponent(
                      service.intakePreset
                    )}`}
                    className="min-h-[40px] inline-flex items-center rounded-lg border border-white/[0.12] bg-[#080A0E] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:border-[var(--accent)]/45 hover:text-[var(--accent-soft)] transition-colors"
                  >
                    Enquire
                  </Link>
                </div>
              </div>
            </SpotlightCard>
          ))}
        </div>

        {/* Smooth Switching Workflow */}
        <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-6 sm:p-8 lg:p-10 space-y-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2">
                Seamless Onboarding
              </p>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50 text-balance">
                Switching to {prospect.shortName} Takes Three Simple Steps.
              </h2>
            </div>
            <Link
              href={`${base}/enquiry`}
              className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 shrink-0"
            >
              <span>Request Fixed-Fee Proposal</span>
              <ArrowRight className="h-4 w-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {[
              {
                step: "Step 1",
                title: "Free Initial Review",
                body: "Share your structure and upcoming deadlines in our 60-second brief to receive a written fixed-fee proposal.",
              },
              {
                step: "Step 2",
                title: "We Handle Clearance",
                body: "We write to your previous adviser for professional clearance, prior returns, and HMRC agent transfer.",
              },
              {
                step: "Step 3",
                title: "Proactive Year-Round Support",
                body: "Your compliance calendar, MTD feeds, and direct 24/7 adviser access go live with zero missed filings.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-white/[0.07] bg-[#080A0E] p-5 space-y-2"
              >
                <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent)]">
                  {item.step}
                </p>
                <h3 className="text-base font-semibold text-zinc-100">
                  {item.title}
                </h3>
                <p className="text-sm text-zinc-300 leading-relaxed">
                  {item.body}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
