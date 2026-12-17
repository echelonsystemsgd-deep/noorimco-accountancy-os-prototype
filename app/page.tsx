import { ShieldCheck } from "lucide-react";
import { PrivateAccessPortal } from "@/components/portal/PrivateAccessPortal";

export default function MercianPrivatePortalPage() {
  return (
    <main className="min-h-screen bg-[#07080A] text-zinc-100 flex items-center justify-center px-4 py-16">
      <div className="w-full max-w-lg rounded-3xl border border-white/[0.09] bg-[#0D1015] p-7 sm:p-10 shadow-2xl space-y-7 text-center">
        <div className="mx-auto h-12 w-12 rounded-2xl border border-[#D4AF37]/40 bg-[#D4AF37]/10 flex items-center justify-center font-serif text-lg font-semibold text-[#F0D88A]">
          MW
        </div>

        <div className="space-y-3">
          <p className="text-xs font-semibold uppercase tracking-[0.22em] text-[#D4AF37]">
            Mercian Wealth · Private Client Architecture
          </p>
          <h1 className="font-serif text-3xl sm:text-4xl font-medium tracking-tight text-zinc-50 leading-[1.12] text-balance">
            Private Client Preview Portal
          </h1>
          <p className="text-sm sm:text-base text-zinc-300 leading-relaxed">
            Each preview hosted on{" "}
            <span className="text-zinc-100 font-medium">
              preview.mercianwealth.com
            </span>{" "}
            is prepared exclusively for a single UK practice. Please open the
            bespoke link shared with you, or enter your firm access code below.
          </p>
        </div>

        <PrivateAccessPortal />

        <div className="border-t border-white/[0.08] pt-5 flex items-center justify-center gap-2 text-xs text-zinc-400">
          <ShieldCheck className="h-4 w-4 text-[#D4AF37] shrink-0" />
          <span>Confidential · Unlisted Private Environment</span>
        </div>
      </div>
    </main>
  );
}
