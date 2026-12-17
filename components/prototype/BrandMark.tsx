"use client";

import { useState } from "react";
import type { ProspectPrototypeConfig } from "@/types/prototype";

interface BrandMarkProps {
  prospect: ProspectPrototypeConfig;
  size?: "sm" | "md";
}

export function BrandMark({ prospect, size = "md" }: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);
  const showLogo = Boolean(prospect.logoPath) && !imgError;

  if (showLogo && prospect.logoPath) {
    return (
      <div className="flex items-center gap-3 min-w-0">
        <div
          className={`relative shrink-0 flex items-center justify-center rounded-xl border border-white/[0.08] bg-[#0B0D12] px-2 py-1 ${
            size === "sm" ? "h-10" : "h-11"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={prospect.logoPath}
            alt={`${prospect.firmName} logo`}
            onError={() => setImgError(true)}
            className={`${
              size === "sm" ? "h-7" : "h-8"
            } w-auto max-w-[120px] object-contain`}
          />
        </div>
        <div className="min-w-0 hidden sm:block">
          <p className="text-sm font-semibold text-zinc-100 truncate leading-tight">
            {prospect.firmName}
          </p>
          <p className="text-[11px] text-zinc-400 truncate">
            {prospect.locationShort}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex items-center gap-3 min-w-0">
      <div
        className={`shrink-0 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/12 flex items-center justify-center font-serif font-semibold tracking-wider text-[var(--accent-soft)] ${
          size === "sm" ? "h-9 w-9 text-xs" : "h-10 w-10 text-sm"
        }`}
      >
        {prospect.monogram}
      </div>
      <div className="min-w-0">
        <p className="text-sm font-semibold text-zinc-100 truncate leading-tight">
          {prospect.firmName}
        </p>
        <p className="text-[11px] text-zinc-400 truncate">
          {prospect.locationShort}
        </p>
      </div>
    </div>
  );
}
