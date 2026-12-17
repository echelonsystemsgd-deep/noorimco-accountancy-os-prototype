"use client";

import { useState } from "react";
import type { ProspectPrototypeConfig } from "@/types/prototype";

interface BrandMarkProps {
  prospect: ProspectPrototypeConfig;
  size?: "sm" | "md";
  compact?: boolean;
}

export function BrandMark({
  prospect,
  size = "md",
  compact = false,
}: BrandMarkProps) {
  const [imgError, setImgError] = useState(false);
  const showLogo = Boolean(prospect.logoPath) && !imgError;

  return (
    <div className="flex items-center gap-2.5 sm:gap-3 min-w-0">
      {showLogo && prospect.logoPath ? (
        <div
          className={`relative shrink-0 flex items-center justify-center rounded-xl border border-white/[0.1] bg-[#0B0D12] p-1 ${
            size === "sm" ? "h-9 w-9" : "h-10 w-10"
          }`}
        >
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={prospect.logoPath}
            alt={`${prospect.firmName} crest`}
            onError={() => setImgError(true)}
            className="h-full w-full object-contain"
          />
        </div>
      ) : (
        <div
          className={`shrink-0 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/12 flex items-center justify-center font-serif font-semibold tracking-wider text-[var(--accent-soft)] ${
            size === "sm" ? "h-9 w-9 text-xs" : "h-10 w-10 text-sm"
          }`}
        >
          {prospect.monogram}
        </div>
      )}
      <div className="min-w-0">
        <p className="text-sm font-semibold text-zinc-100 truncate leading-tight">
          {compact ? prospect.shortName : prospect.firmName}
        </p>
        <p className="text-[11px] text-zinc-400 truncate">
          {prospect.locationShort}
        </p>
      </div>
    </div>
  );
}
