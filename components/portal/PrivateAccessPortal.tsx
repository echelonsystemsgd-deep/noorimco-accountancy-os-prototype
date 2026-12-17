"use client";

import { useState, type FormEvent } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Lock } from "lucide-react";

export function PrivateAccessPortal() {
  const router = useRouter();
  const [code, setCode] = useState("");
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = (event: FormEvent) => {
    event.preventDefault();
    const slug = code
      .trim()
      .toLowerCase()
      .replace(/^\/+/, "")
      .replace(/[^a-z0-9-]/g, "");

    if (!slug) {
      setError("Please enter the private access code from your invitation.");
      return;
    }

    setError(null);
    router.push(`/${slug}`);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-3.5 text-left">
      <label
        htmlFor="private-access-slug"
        className="text-xs font-medium uppercase tracking-[0.16em] text-zinc-400 block"
      >
        Private Preview Access Code
      </label>
      <div className="flex flex-col sm:flex-row gap-2.5">
        <div className="relative flex-1">
          <Lock className="h-4 w-4 text-zinc-500 absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            id="private-access-slug"
            type="text"
            autoComplete="off"
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              if (error) setError(null);
            }}
            placeholder="Enter your firm access code"
            className="w-full min-h-[48px] rounded-xl border border-white/[0.12] bg-[#080A0E] pl-10 pr-4 py-2.5 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[#D4AF37] focus:outline-none"
          />
        </div>
        <button
          type="submit"
          className="min-h-[48px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#D4AF37] px-5 py-2.5 text-sm font-semibold text-[#07080A] transition-opacity hover:opacity-90 shrink-0 cursor-pointer"
        >
          <span>Open Preview</span>
          <ArrowRight className="h-4 w-4" />
        </button>
      </div>
      {error ? <p className="text-xs text-amber-400">{error}</p> : null}
    </form>
  );
}
