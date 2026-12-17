"use client";

import { useState, type CSSProperties } from "react";
import * as Accordion from "@radix-ui/react-accordion";
import * as Dialog from "@radix-ui/react-dialog";
import { motion } from "framer-motion";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Check,
  ChevronDown,
  Clock,
  FileCheck2,
  Landmark,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Phone,
  Scale,
  ShieldCheck,
  TrendingUp,
  UserCheck,
  X,
} from "lucide-react";
import type { PillarIconName, ProspectPrototypeConfig } from "@/types/prototype";
import { buildWhatsAppHref } from "@/lib/utils";
import { SmoothScrollProvider } from "@/components/ui/SmoothScrollProvider";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { BrandMark } from "@/components/prototype/BrandMark";
import { VerticalSimulator } from "@/components/simulators/VerticalSimulator";
import { ClientOsPreview } from "@/components/portal/ClientOsPreview";
import { GuidedIntakeFlow } from "@/components/intake/GuidedIntakeFlow";

const EDITORIAL_EASE: [number, number, number, number] = [0.16, 1, 0.3, 1];

const PRIMARY_NAV_ITEMS = [
  { label: "Services", id: "services" },
  { label: "Tax Estimator", id: "simulator" },
  { label: "Client Portal", id: "client-os" },
  { label: "About", id: "about" },
  { label: "FAQs", id: "faqs" },
] as const;

function PillarIcon({ name }: { name: PillarIconName }) {
  const cls = "h-5 w-5 text-[var(--accent)]";
  switch (name) {
    case "scale":
      return <Scale className={cls} />;
    case "file-check":
      return <FileCheck2 className={cls} />;
    case "briefcase":
      return <Briefcase className={cls} />;
    case "user-check":
      return <UserCheck className={cls} />;
    case "clock":
      return <Clock className={cls} />;
    case "landmark":
      return <Landmark className={cls} />;
    case "building-2":
      return <Building2 className={cls} />;
    case "trending-up":
      return <TrendingUp className={cls} />;
    case "lock":
      return <Lock className={cls} />;
    case "shield-check":
    default:
      return <ShieldCheck className={cls} />;
  }
}

export function ProspectPrototypeView({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [activeCategory, setActiveCategory] = useState<string>(
    prospect.serviceCategories[0] ?? "All"
  );
  const [preselectedService, setPreselectedService] = useState<string | null>(
    null
  );
  const [simulatorSummary, setSimulatorSummary] = useState<string | null>(null);

  const filteredServices =
    activeCategory === "All"
      ? prospect.services
      : prospect.services.filter((s) => s.category === activeCategory);

  const scrollToSection = (id: string) => {
    setMobileMenuOpen(false);
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      }
    }, 60);
  };

  const handleSelectServiceForIntake = (preset: string) => {
    setPreselectedService(preset);
    scrollToSection("intake");
  };

  const handleCarrySimulatorToIntake = (
    summary: string,
    presetService?: string
  ) => {
    setSimulatorSummary(summary);
    if (presetService) setPreselectedService(presetService);
    scrollToSection("intake");
  };

  const quickWhatsAppHref = buildWhatsAppHref(
    prospect.whatsappDigits,
    `Hello ${prospect.firmName}, I would like to arrange a free initial consultation.`
  );

  const themeVars = {
    "--accent": prospect.theme.accentHex,
    "--accent-soft": prospect.theme.accentSoftHex,
  } as CSSProperties;

  return (
    <SmoothScrollProvider>
      <div
        style={themeVars}
        className="min-h-screen bg-[#07080A] text-zinc-100 selection:bg-[var(--accent)]/30 selection:text-zinc-50 overflow-x-clip"
      >
        {/* Subtle Dismissible Concept Bar */}
        {bannerVisible ? (
          <div className="border-b border-white/[0.08] bg-[#0D1016] px-4 py-2 text-xs text-zinc-300">
            <div className="mx-auto max-w-6xl flex items-center justify-between gap-3">
              <p className="leading-snug">
                Private Prototype Concept Prepared for{" "}
                <span className="font-semibold text-[var(--accent-soft)]">
                  {prospect.firmName}
                </span>{" "}
                · Built by Mercian Wealth
              </p>
              <button
                type="button"
                aria-label="Dismiss prototype banner"
                onClick={() => setBannerVisible(false)}
                className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100 shrink-0 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : null}

        {/* Sticky High-Contrast Header */}
        <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07080A]/90 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-[72px] flex items-center justify-between gap-4">
            <a
              href="#top"
              className="min-h-[44px] inline-flex items-center min-w-0 focus-visible:outline-none"
            >
              <BrandMark prospect={prospect} />
            </a>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-7 text-sm text-zinc-300"
            >
              {PRIMARY_NAV_ITEMS.map((link) => (
                <button
                  key={link.id}
                  type="button"
                  onClick={() => scrollToSection(link.id)}
                  className="min-h-[44px] text-sm font-medium text-zinc-300 hover:text-[var(--accent-soft)] transition-colors cursor-pointer whitespace-nowrap"
                >
                  {link.label}
                </button>
              ))}
            </nav>

            <div className="hidden md:flex items-center gap-3 shrink-0">
              <a
                href={prospect.phoneHref}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/[0.1] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-white/[0.2] hover:bg-white/[0.03]"
              >
                <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span className="tabular-nums">{prospect.phoneDisplay}</span>
              </a>
              <button
                type="button"
                onClick={() => scrollToSection("intake")}
                className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
              >
                <span>Free Consultation</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>

            <Dialog.Root
              open={mobileMenuOpen}
              onOpenChange={setMobileMenuOpen}
              modal
            >
              <Dialog.Trigger asChild>
                <button
                  type="button"
                  aria-label="Open navigation menu"
                  className="md:hidden min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border border-white/[0.12] text-zinc-200 hover:bg-white/[0.05] cursor-pointer"
                >
                  <Menu className="h-5 w-5" />
                </button>
              </Dialog.Trigger>

              <Dialog.Portal>
                <Dialog.Overlay
                  data-lenis-prevent
                  className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm"
                />
                <Dialog.Content
                  data-lenis-prevent
                  aria-describedby={undefined}
                  className="fixed inset-y-0 right-0 z-[70] w-[86vw] max-w-[340px] border-l border-white/[0.1] bg-[#07080A] shadow-2xl flex flex-col focus:outline-none"
                >
                  <Dialog.Title className="sr-only">
                    Mobile navigation menu
                  </Dialog.Title>

                  <div className="flex items-center justify-between gap-2 px-4 h-[72px] border-b border-white/[0.08]">
                    <BrandMark prospect={prospect} size="sm" />
                    <Dialog.Close asChild>
                      <button
                        type="button"
                        aria-label="Close navigation menu"
                        className="min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border border-white/[0.12] text-zinc-200 hover:bg-white/[0.06] cursor-pointer"
                      >
                        <X className="h-5 w-5" />
                      </button>
                    </Dialog.Close>
                  </div>

                  <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
                    {PRIMARY_NAV_ITEMS.map((item) => (
                      <button
                        key={item.id}
                        type="button"
                        onClick={() => scrollToSection(item.id)}
                        className="w-full min-h-[50px] flex items-center justify-between rounded-xl border border-white/[0.07] bg-[#0F1218] px-4 text-sm font-medium text-zinc-100 text-left hover:border-white/[0.16] cursor-pointer"
                      >
                        <span>{item.label}</span>
                        <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => scrollToSection("intake")}
                      className="w-full min-h-[50px] flex items-center justify-between rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/12 px-4 text-sm font-semibold text-[var(--accent-soft)] text-left cursor-pointer"
                    >
                      <span>60-Second Tax Enquiry</span>
                      <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
                    </button>
                  </div>

                  <div className="border-t border-white/[0.08] p-4 grid grid-cols-2 gap-2.5 pb-[calc(16px+env(safe-area-inset-bottom))]">
                    <a
                      href={prospect.phoneHref}
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0F1218] text-xs font-semibold text-zinc-100"
                    >
                      <Phone className="h-4 w-4 text-[var(--accent)]" />
                      <span>Call Office</span>
                    </a>
                    <a
                      href={quickWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-xs font-semibold text-[#06120A]"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>WhatsApp</span>
                    </a>
                  </div>
                </Dialog.Content>
              </Dialog.Portal>
            </Dialog.Root>
          </div>
        </header>

        <main
          id="top"
          className="pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-0"
        >
          {/* Editorial Hero */}
          <section className="relative pt-14 pb-16 sm:pt-20 sm:pb-24 lg:pt-24 lg:pb-28">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 top-0 h-[460px] opacity-35"
              style={{
                background:
                  "radial-gradient(ellipse 65% 55% at 50% 0%, rgba(212, 175, 55, 0.16), transparent 72%)",
              }}
            />

            <div className="relative mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
                <div className="lg:col-span-8">
                  <motion.p
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, ease: EDITORIAL_EASE }}
                    className="text-xs font-semibold uppercase tracking-[0.22em] text-[var(--accent)] mb-4"
                  >
                    {prospect.hero.eyebrow}
                  </motion.p>

                  <motion.h1
                    initial={{ opacity: 0, y: 18 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.65,
                      delay: 0.06,
                      ease: EDITORIAL_EASE,
                    }}
                    className="font-serif text-4xl sm:text-5xl lg:text-6xl font-medium tracking-[-0.015em] text-zinc-50 leading-[1.06]"
                  >
                    {prospect.hero.headline}
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.6,
                      delay: 0.14,
                      ease: EDITORIAL_EASE,
                    }}
                    className="mt-6 max-w-2xl text-base sm:text-lg text-zinc-300 leading-relaxed"
                  >
                    {prospect.hero.subheadline}
                  </motion.p>

                  <motion.div
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.55,
                      delay: 0.22,
                      ease: EDITORIAL_EASE,
                    }}
                    className="mt-8 flex flex-col sm:flex-row gap-3.5"
                  >
                    <button
                      type="button"
                      onClick={() => scrollToSection("intake")}
                      className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3.5 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 cursor-pointer"
                    >
                      <span>{prospect.hero.primaryCta}</span>
                      <ArrowRight className="h-4 w-4" />
                    </button>

                    <button
                      type="button"
                      onClick={() => scrollToSection("simulator")}
                      className="min-h-[50px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.14] bg-[#0E1117] px-6 py-3.5 text-sm font-semibold text-zinc-100 hover:border-white/[0.25] hover:bg-white/[0.04] cursor-pointer"
                    >
                      <span>{prospect.hero.secondaryCta}</span>
                    </button>
                  </motion.div>
                </div>

                {/* Direct Practice Contact Card */}
                <motion.aside
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.65,
                    delay: 0.18,
                    ease: EDITORIAL_EASE,
                  }}
                  className="lg:col-span-4 rounded-3xl border border-white/[0.09] bg-[#0E1117] p-6 space-y-5 shadow-2xl"
                >
                  <div className="border-b border-white/[0.07] pb-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                      Direct Practice Desk
                    </p>
                    <p className="mt-1.5 text-base font-semibold text-zinc-100">
                      {prospect.firmName}
                    </p>
                  </div>

                  <div className="space-y-3.5 text-sm">
                    <div className="flex items-start gap-3">
                      <MapPin className="h-4 w-4 text-[var(--accent)] shrink-0 mt-0.5" />
                      <span className="text-zinc-300 leading-snug">
                        {prospect.officeAddress}
                      </span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Clock className="h-4 w-4 text-[var(--accent)] shrink-0" />
                      <span className="text-zinc-300">{prospect.hours}</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <Mail className="h-4 w-4 text-[var(--accent)] shrink-0" />
                      <a
                        href={`mailto:${prospect.email}`}
                        className="text-zinc-200 hover:text-[var(--accent-soft)] break-all"
                      >
                        {prospect.email}
                      </a>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 gap-2.5 pt-1">
                    <a
                      href={prospect.phoneHref}
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#080A0E] px-4 py-2.5 text-sm font-semibold text-zinc-100 hover:border-white/[0.24]"
                    >
                      <Phone className="h-4 w-4 text-[var(--accent)]" />
                      <span className="tabular-nums">
                        {prospect.phoneDisplay}
                      </span>
                    </a>
                    <a
                      href={quickWhatsAppHref}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-4 py-2.5 text-sm font-semibold text-emerald-300 hover:bg-emerald-500/15"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </motion.aside>
              </div>

              {/* Clean Trust Strip */}
              <div className="mt-12 sm:mt-16 grid grid-cols-2 lg:grid-cols-4 gap-x-4 gap-y-3 border-t border-white/[0.08] pt-8">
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

          {/* Services Asymmetric Bento Grid */}
          <section
            id="services"
            className="scroll-mt-24 py-16 sm:py-24 border-t border-white/[0.06]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="space-y-6 mb-10">
                <div className="max-w-2xl">
                  <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                    Practice Areas
                  </p>
                  <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
                    Specialist Services Built Around Clear Fixed Fees.
                  </h2>
                </div>

                {/* Filter Tabs */}
                <div
                  role="tablist"
                  aria-label="Filter services by category"
                  className="flex flex-wrap gap-2"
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
                            layoutId="service-filter-pill"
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

              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
                {filteredServices.map((service, index) => (
                  <SpotlightCard
                    key={service.id}
                    className={
                      index === 0 && filteredServices.length >= 4
                        ? "lg:col-span-2"
                        : ""
                    }
                  >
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

                        <h3 className="font-serif text-2xl font-medium text-zinc-50 leading-snug text-balance">
                          {service.title}
                        </h3>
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

                      <div className="pt-4 border-t border-white/[0.06]">
                        <button
                          type="button"
                          onClick={() =>
                            handleSelectServiceForIntake(service.intakePreset)
                          }
                          className="min-h-[44px] inline-flex items-center gap-2 text-sm font-semibold text-[var(--accent-soft)] hover:text-[var(--accent)] transition-colors cursor-pointer"
                        >
                          <span>Enquire About This Service</span>
                          <ArrowRight className="h-4 w-4" />
                        </button>
                      </div>
                    </div>
                  </SpotlightCard>
                ))}
              </div>
            </div>
          </section>

          {/* Interactive Multi-Vertical Financial / Tax Simulator */}
          <VerticalSimulator
            prospect={prospect}
            onCarryToIntake={handleCarrySimulatorToIntake}
          />

          {/* Interactive Branded Client OS Portal Preview */}
          <ClientOsPreview prospect={prospect} />

          {/* Trust Pillars */}
          <section
            id="pillars"
            className="scroll-mt-24 py-16 sm:py-24 border-t border-white/[0.06]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10 sm:mb-12">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                  Practice Standards
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
                  Why Clients Stay With {prospect.shortName} Year After Year.
                </h2>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                {prospect.pillars.map((pillar) => (
                  <div
                    key={pillar.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#0E1116] p-6 space-y-3"
                  >
                    <div className="h-10 w-10 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 flex items-center justify-center">
                      <PillarIcon name={pillar.iconName} />
                    </div>
                    <h3 className="text-base font-semibold text-zinc-100">
                      {pillar.title}
                    </h3>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>

          {/* About Practice Section */}
          <section
            id="about"
            className="scroll-mt-24 py-16 sm:py-24 border-t border-white/[0.06]"
          >
            <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
              <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-6 sm:p-10 lg:p-12 space-y-10">
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
                  <div className="lg:col-span-7 space-y-5">
                    <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                      About {prospect.firmName}
                    </p>
                    <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-50 leading-[1.12] text-balance">
                      {prospect.about.headline}
                    </h2>
                    <div className="space-y-4 text-base text-zinc-300 leading-relaxed">
                      {prospect.about.paragraphs.map((paragraph) => (
                        <p key={paragraph}>{paragraph}</p>
                      ))}
                    </div>
                  </div>

                  <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-6 space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-wider text-[var(--accent-soft)]">
                      {prospect.about.differentiatorBadge}
                    </p>
                    <dl className="space-y-3.5 text-sm">
                      <div>
                        <dt className="text-xs text-zinc-400">Office Address</dt>
                        <dd className="mt-1 text-zinc-100 leading-relaxed">
                          {prospect.officeAddress}
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-zinc-400">
                          Direct Telephone & WhatsApp
                        </dt>
                        <dd className="mt-1">
                          <a
                            href={prospect.phoneHref}
                            className="text-zinc-100 hover:text-[var(--accent-soft)] tabular-nums font-medium"
                          >
                            {prospect.phoneDisplay}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-zinc-400">Email Enquiries</dt>
                        <dd className="mt-1">
                          <a
                            href={`mailto:${prospect.email}`}
                            className="text-zinc-100 hover:text-[var(--accent-soft)] break-all font-medium"
                          >
                            {prospect.email}
                          </a>
                        </dd>
                      </div>
                      <div>
                        <dt className="text-xs text-zinc-400">Availability</dt>
                        <dd className="mt-1 text-zinc-100">{prospect.hours}</dd>
                      </div>
                    </dl>
                  </div>
                </div>

                {prospect.about.leadership?.length ? (
                  <div className="border-t border-white/[0.08] pt-8 space-y-4">
                    <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                      Senior Practice Team
                    </p>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {prospect.about.leadership.map((leader) => (
                        <div
                          key={leader.name}
                          className="rounded-2xl border border-white/[0.08] bg-[#080A0E] p-5 space-y-2"
                        >
                          <div className="flex flex-wrap items-baseline justify-between gap-2">
                            <h3 className="font-serif text-xl font-medium text-zinc-50">
                              {leader.name}
                            </h3>
                            <span className="text-xs font-medium text-[var(--accent-soft)]">
                              {leader.role}
                            </span>
                          </div>
                          <p className="text-sm text-zinc-300 leading-relaxed">
                            {leader.bio}
                          </p>
                        </div>
                      ))}
                    </div>
                  </div>
                ) : null}
              </div>
            </div>
          </section>

          {/* 60-Second Guided Intake Flow */}
          <GuidedIntakeFlow
            prospect={prospect}
            preselectedService={preselectedService}
            simulatorSummary={simulatorSummary}
          />

          {/* Accessible FAQ Accordion */}
          <section
            id="faqs"
            className="scroll-mt-24 py-16 sm:py-24 border-t border-white/[0.06]"
          >
            <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">
              <div className="max-w-2xl mb-10">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-3">
                  Frequently Asked Questions
                </p>
                <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-50 leading-[1.12] text-balance">
                  Straight Answers Before You Switch or Instruct Us.
                </h2>
              </div>

              <Accordion.Root
                type="single"
                collapsible
                defaultValue="faq-0"
                className="space-y-3"
              >
                {prospect.faqs.map((faq, idx) => (
                  <Accordion.Item
                    key={faq.question}
                    value={`faq-${idx}`}
                    className="rounded-2xl border border-white/[0.08] bg-[#0D1015] overflow-hidden"
                  >
                    <Accordion.Header>
                      <Accordion.Trigger className="group w-full min-h-[56px] flex items-center justify-between gap-4 px-5 sm:px-6 py-4 text-left text-sm sm:text-base font-medium text-zinc-100 hover:text-[var(--accent-soft)] transition-colors cursor-pointer">
                        <span>{faq.question}</span>
                        <ChevronDown className="h-4 w-4 text-zinc-400 shrink-0 transition-transform duration-200 group-data-[state=open]:rotate-180 group-data-[state=open]:text-[var(--accent)]" />
                      </Accordion.Trigger>
                    </Accordion.Header>
                    <Accordion.Content className="px-5 sm:px-6 pb-5 text-sm text-zinc-300 leading-relaxed">
                      {faq.answer}
                    </Accordion.Content>
                  </Accordion.Item>
                ))}
              </Accordion.Root>
            </div>
          </section>
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-white/[0.08] bg-[#050608] py-12 pb-[calc(104px+env(safe-area-inset-bottom))] md:pb-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-8 border-b border-white/[0.07]">
              <div className="md:col-span-5 space-y-3">
                <BrandMark prospect={prospect} size="sm" />
                <p className="text-sm text-zinc-300 leading-relaxed max-w-sm">
                  {prospect.tagline}
                </p>
              </div>

              <div className="md:col-span-4 space-y-2 text-sm text-zinc-300">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  London Office
                </p>
                <p className="leading-relaxed">{prospect.officeAddress}</p>
                <p className="text-zinc-400">{prospect.hours}</p>
              </div>

              <div className="md:col-span-3 space-y-2 text-sm">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  Direct Contact
                </p>
                <p>
                  <a
                    href={prospect.phoneHref}
                    className="text-zinc-200 hover:text-[var(--accent-soft)] tabular-nums"
                  >
                    {prospect.phoneDisplay}
                  </a>
                </p>
                <p>
                  <a
                    href={`mailto:${prospect.email}`}
                    className="text-zinc-200 hover:text-[var(--accent-soft)] break-all"
                  >
                    {prospect.email}
                  </a>
                </p>
                <p>
                  <a
                    href={quickWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300"
                  >
                    WhatsApp Direct Desk
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs text-zinc-400">
              <p>
                © 2026 {prospect.firmName}. All rights reserved.
              </p>
              <p>Prepared by Mercian Wealth</p>
            </div>
          </div>
        </footer>

        {/* Mobile Sticky Action Dock */}
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.1] bg-[#07080A]/95 backdrop-blur-md px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-3 gap-2">
            <a
              href={prospect.phoneHref}
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101319] text-xs font-semibold text-zinc-100"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Call</span>
            </a>
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] text-xs font-semibold text-[#06120A]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("intake")}
              className="min-h-[46px] inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--accent)] text-xs font-semibold text-[#07080A] cursor-pointer"
            >
              <span>Free Quote</span>
            </button>
          </div>
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
