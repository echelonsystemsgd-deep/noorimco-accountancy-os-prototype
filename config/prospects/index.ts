import type { ProspectPrototypeConfig } from "@/types/prototype";
import { noorimcoConfig } from "./noorimco";
import { demoMortgageConfig } from "./demo-mortgage";
import { demoWealthConfig } from "./demo-wealth";

export const PROSPECTS: Record<string, ProspectPrototypeConfig> = {
  [noorimcoConfig.slug]: noorimcoConfig,
  [demoMortgageConfig.slug]: demoMortgageConfig,
  [demoWealthConfig.slug]: demoWealthConfig,
};

export const ALL_PROSPECTS: ProspectPrototypeConfig[] = Object.values(PROSPECTS);

export const ALL_PROSPECT_SLUGS: string[] = Object.keys(PROSPECTS);

export function getProspectBySlug(slug: string): ProspectPrototypeConfig | null {
  return PROSPECTS[slug.toLowerCase()] ?? null;
}
