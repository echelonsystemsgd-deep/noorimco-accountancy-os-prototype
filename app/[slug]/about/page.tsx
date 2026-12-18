import Image from "next/image";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  Briefcase,
  Building2,
  Clock,
  FileCheck2,
  Landmark,
  Lock,
  Scale,
  ShieldCheck,
  TrendingUp,
  UserCheck,
} from "lucide-react";
import { ALL_PROSPECT_SLUGS, getProspectBySlug } from "@/config/prospects";
import type { PillarIconName } from "@/types/prototype";
import { buildProspectMetadata } from "@/lib/prospect-metadata";

export function generateStaticParams() {
  return ALL_PROSPECT_SLUGS.map((slug) => ({ slug }));
}

interface PageProps {
  params: Promise<{ slug: string }>;
}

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

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) {
    return {
      title: "About | Mercian Wealth",
      robots: { index: false, follow: false },
    };
  }

  return buildProspectMetadata({
    prospect,
    title: `About & Practice Team | ${prospect.firmName}`,
    description: `${prospect.about.differentiatorBadge}. Meet the team behind ${prospect.firmName}.`,
    pathSuffix: "/about",
  });
}

export default async function ProspectAboutPage({ params }: PageProps) {
  const { slug } = await params;
  const prospect = getProspectBySlug(slug);
  if (!prospect) notFound();

  return (
    <section className="py-10 sm:py-14 lg:py-16">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 space-y-12">
        {/* Practice Story & Office Details */}
        <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-6 sm:p-10 lg:p-12 space-y-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start">
            <div className="lg:col-span-7 space-y-5">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                About {prospect.firmName}
              </p>
              <h1 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
                {prospect.about.headline}
              </h1>
              <div className="space-y-4 text-base text-zinc-300 leading-relaxed">
                {prospect.about.paragraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#080A0E] p-5 sm:p-6 space-y-5">
              <div className="relative overflow-hidden rounded-xl border border-white/[0.08] aspect-[16/10]">
                <Image
                  src="/images/london-boardroom.jpg"
                  alt={`${prospect.firmName} London consultation boardroom`}
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#07080A]/80 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent-soft)]">
                  {prospect.locationShort} Advisory Office
                </span>
              </div>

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

          {prospect.about.mission || prospect.about.vision ? (
            <div className="border-t border-white/[0.08] pt-8 grid grid-cols-1 md:grid-cols-2 gap-4">
              {prospect.about.mission ? (
                <div className="rounded-2xl border border-white/[0.08] bg-[#080A0E] p-5 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Our Mission
                  </p>
                  <p className="text-sm text-zinc-200 leading-relaxed">
                    {prospect.about.mission}
                  </p>
                </div>
              ) : null}
              {prospect.about.vision ? (
                <div className="rounded-2xl border border-white/[0.08] bg-[#080A0E] p-5 space-y-2">
                  <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                    Our Vision
                  </p>
                  <p className="text-sm text-zinc-200 leading-relaxed">
                    {prospect.about.vision}
                  </p>
                </div>
              ) : null}
            </div>
          ) : null}

          {prospect.about.values?.length ? (
            <div className="border-t border-white/[0.08] pt-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                Our Core Values
              </p>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
                {prospect.about.values.map((val) => (
                  <div
                    key={val.title}
                    className="rounded-2xl border border-white/[0.08] bg-[#080A0E] p-4 space-y-1.5"
                  >
                    <h2 className="text-sm font-semibold text-[var(--accent-soft)]">
                      {val.title}
                    </h2>
                    <p className="text-xs text-zinc-300 leading-relaxed">
                      {val.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

          {prospect.about.consultationModes?.length ? (
            <div className="border-t border-white/[0.08] pt-8 space-y-4">
              <p className="text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
                How We Work With You
              </p>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {prospect.about.consultationModes.map((mode) => (
                  <div
                    key={mode.step}
                    className="rounded-2xl border border-white/[0.08] bg-[#080A0E] p-5 space-y-2"
                  >
                    <span className="text-xs font-semibold text-[var(--accent)] tabular-nums">
                      {mode.step}
                    </span>
                    <h2 className="font-serif text-xl font-medium text-zinc-50">
                      {mode.title}
                    </h2>
                    <p className="text-sm text-zinc-300 leading-relaxed">
                      {mode.description}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ) : null}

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
                      <h2 className="font-serif text-xl font-medium text-zinc-50">
                        {leader.name}
                      </h2>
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

        {/* 6 Practice Standards */}
        <div className="space-y-6">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2.5">
              Practice Standards
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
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

        <div className="rounded-3xl border border-white/[0.09] bg-[#0D1015] p-6 sm:p-8 flex flex-col sm:flex-row sm:items-center justify-between gap-5">
          <div>
            <h2 className="font-serif text-2xl font-medium text-zinc-50">
              Speak Directly With Our {prospect.locationShort} Team
            </h2>
            <p className="mt-1 text-sm text-zinc-300">
              Start a 60-second enquiry to book your free initial consultation.
            </p>
          </div>
          <Link
            href={`/${prospect.slug}/enquiry`}
            className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-6 py-3 text-sm font-semibold text-[#07080A] hover:opacity-90 shrink-0"
          >
            <span>Book Free Consultation</span>
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}
