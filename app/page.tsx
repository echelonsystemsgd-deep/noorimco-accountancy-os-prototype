import Link from "next/link";
import { ArrowUpRight, Layers, Terminal } from "lucide-react";
import { ALL_PROSPECTS } from "@/config/prospects";

export default function MercianPrototypeIndexPage() {
  return (
    <main className="min-h-screen bg-[#07080A] text-zinc-100 px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="mx-auto max-w-6xl space-y-12">
        <header className="max-w-3xl space-y-4">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
            Mercian Wealth · Private Client Architecture
          </p>
          <h1 className="font-serif text-4xl sm:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.08] text-balance">
            Universal UK Wealth Prototype Registry
          </h1>
          <p className="text-base text-zinc-300 leading-relaxed">
            One multi-vertical production engine powering bespoke, mobile-first
            websites, UK financial estimators, and interactive Client OS
            previews across Accountancy, Mortgage Finance, Wealth IFA, Property
            Estates, and Probate Legal practices.
          </p>
        </header>

        <section aria-label="Configured client prototypes" className="space-y-4">
          <div className="flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.18em] text-zinc-400">
            <Layers className="h-4 w-4 text-[#D4AF37]" />
            <span>Configured Live Routes ({ALL_PROSPECTS.length})</span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
            {ALL_PROSPECTS.map((prospect) => (
              <Link
                key={prospect.slug}
                href={`/${prospect.slug}`}
                className="group rounded-2xl border border-white/[0.09] bg-[#0E1117] p-6 flex flex-col justify-between gap-6 transition-colors hover:border-[#D4AF37]/50"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full border border-[#D4AF37]/35 bg-[#D4AF37]/10 px-2.5 py-0.5 text-[11px] font-medium text-[#F0D88A]">
                      /{prospect.slug}
                    </span>
                    <span className="text-[11px] uppercase tracking-wider text-zinc-400">
                      {prospect.vertical}
                    </span>
                  </div>
                  <h2 className="font-serif text-2xl font-medium text-zinc-50 group-hover:text-[#F0D88A] transition-colors">
                    {prospect.firmName}
                  </h2>
                  <p className="text-sm text-zinc-300 leading-relaxed">
                    {prospect.tagline}
                  </p>
                </div>

                <div className="flex items-center justify-between border-t border-white/[0.07] pt-4 text-xs text-zinc-300">
                  <span>{prospect.locationShort}</span>
                  <span className="inline-flex items-center gap-1 font-semibold text-[#D4AF37]">
                    <span>Launch Preview</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </div>
              </Link>
            ))}
          </div>
        </section>

        <section className="rounded-3xl border border-white/[0.08] bg-[#0C0F14] p-6 sm:p-8 space-y-4">
          <div className="flex items-center gap-2.5 text-sm font-semibold text-zinc-100">
            <Terminal className="h-4 w-4 text-[#D4AF37]" />
            <span>How to Add a New Prospect in 5 Minutes</span>
          </div>
          <ol className="grid grid-cols-1 md:grid-cols-4 gap-4 text-sm text-zinc-300">
            <li className="rounded-xl border border-white/[0.06] bg-[#080A0E] p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">1. Duplicate</p>
              <p className="text-xs leading-relaxed">
                Copy <code className="text-zinc-100">config/prospects/noorimco.ts</code>{" "}
                to <code className="text-zinc-100">config/prospects/&lt;slug&gt;.ts</code>.
              </p>
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-[#080A0E] p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">2. Brand Asset</p>
              <p className="text-xs leading-relaxed">
                Drop their crest into{" "}
                <code className="text-zinc-100">public/logos/&lt;slug&gt;.png</code>{" "}
                and set <code className="text-zinc-100">vertical</code>.
              </p>
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-[#080A0E] p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">3. Register</p>
              <p className="text-xs leading-relaxed">
                Add the config to{" "}
                <code className="text-zinc-100">config/prospects/index.ts</code>.
              </p>
            </li>
            <li className="rounded-xl border border-white/[0.06] bg-[#080A0E] p-4 space-y-1.5">
              <p className="text-xs font-semibold text-[#D4AF37]">4. Publish</p>
              <p className="text-xs leading-relaxed">
                Push to the main branch to publish{" "}
                <code className="text-zinc-100">/&lt;slug&gt;</code> with its
                branded preview card automatically.
              </p>
            </li>
          </ol>
        </section>
      </div>
    </main>
  );
}
