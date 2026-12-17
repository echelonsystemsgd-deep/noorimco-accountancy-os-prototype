import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#07080A] text-zinc-100 flex items-center justify-center px-4">
      <div className="max-w-md w-full rounded-3xl border border-white/[0.09] bg-[#0D1015] p-8 text-center space-y-5">
        <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Mercian Wealth · Private Access
        </p>
        <h1 className="font-serif text-3xl font-medium text-zinc-50 text-balance">
          Private Preview Link Not Found.
        </h1>
        <p className="text-sm text-zinc-300 leading-relaxed">
          Please check the bespoke link shared with your practice, or return to
          the access portal to enter your firm code.
        </p>
        <Link
          href="/"
          className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#07080A]"
        >
          <ArrowLeft className="h-4 w-4" />
          <span>Back to Access Portal</span>
        </Link>
      </div>
    </main>
  );
}
