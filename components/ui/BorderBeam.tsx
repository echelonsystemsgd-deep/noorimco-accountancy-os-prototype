"use client";

import { cn } from "@/lib/utils";

interface BorderBeamProps {
  className?: string;
  accentHex?: string;
}

export function BorderBeam({
  className,
  accentHex = "#D4AF37",
}: BorderBeamProps) {
  return (
    <div
      aria-hidden="true"
      className={cn(
        "pointer-events-none absolute inset-0 rounded-[inherit] overflow-hidden",
        className
      )}
      style={{
        padding: "1px",
        WebkitMask:
          "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
        WebkitMaskComposite: "xor",
        maskComposite: "exclude",
      }}
    >
      <div
        className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[220%] aspect-square opacity-70 animate-border-beam"
        style={{
          background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 285deg, ${accentHex} 330deg, transparent 360deg)`,
        }}
      />
    </div>
  );
}
