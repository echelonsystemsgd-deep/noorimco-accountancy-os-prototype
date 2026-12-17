"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import { cn } from "@/lib/utils";

interface RangeSliderProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  helperText?: string;
  onChange: (value: number) => void;
  className?: string;
}

export function RangeSlider({
  id,
  label,
  value,
  min,
  max,
  step,
  displayValue,
  helperText,
  onChange,
  className,
}: RangeSliderProps) {
  return (
    <div className={cn("space-y-3", className)}>
      <div className="flex items-baseline justify-between gap-4">
        <label
          htmlFor={id}
          className="text-sm font-medium text-zinc-200 leading-snug"
        >
          {label}
        </label>
        <span className="text-base font-semibold text-[var(--accent)] tabular-nums shrink-0">
          {displayValue}
        </span>
      </div>

      <SliderPrimitive.Root
        id={id}
        min={min}
        max={max}
        step={step}
        value={[value]}
        onValueChange={(vals) => {
          if (typeof vals[0] === "number") onChange(vals[0]);
        }}
        className="relative flex w-full touch-none select-none items-center py-2.5"
      >
        <SliderPrimitive.Track className="relative h-1.5 w-full grow overflow-hidden rounded-full bg-zinc-800">
          <SliderPrimitive.Range className="absolute h-full bg-[var(--accent)]" />
        </SliderPrimitive.Track>
        <SliderPrimitive.Thumb
          aria-label={label}
          className="block h-5 w-5 rounded-full border-2 border-[var(--accent)] bg-[#0B0D11] shadow-[0_0_0_4px_rgba(212,175,55,0.14)] transition-transform focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] hover:scale-110 cursor-pointer"
        />
      </SliderPrimitive.Root>

      {helperText ? (
        <p className="text-xs text-zinc-400 leading-relaxed">{helperText}</p>
      ) : null}
    </div>
  );
}
