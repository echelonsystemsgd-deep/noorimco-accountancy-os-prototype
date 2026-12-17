import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatGBP(value: number, maximumFractionDigits = 0): string {
  return new Intl.NumberFormat("en-GB", {
    style: "currency",
    currency: "GBP",
    maximumFractionDigits,
    minimumFractionDigits: 0,
  }).format(Math.round(value));
}

export function buildWhatsAppHref(digits: string, message: string): string {
  const cleanDigits = digits.replace(/[^\d]/g, "");
  return `https://wa.me/${cleanDigits}?text=${encodeURIComponent(message)}`;
}
