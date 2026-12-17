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
    >
      <div
        className="absolute -inset-[1px] rounded-[inherit] opacity-60 animate-border-beam"
        style={{
          background: `conic-gradient(from 0deg at 50% 50%, transparent 0deg, transparent 275deg, ${accentHex} 325deg, transparent 360deg)`,
          WebkitMask:
            "linear-gradient(#fff 0 0) content-box, linear-gradient(#fff 0 0)",
          WebkitMaskComposite: "xor",
          maskComposite: "exclude",
          padding: "1px",
        }}
      />
    </div>
  );
}
