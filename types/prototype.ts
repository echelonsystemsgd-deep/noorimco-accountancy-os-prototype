export type WealthVertical =
  | "accountancy"
  | "mortgage_finance"
  | "wealth_ifa"
  | "property_estate"
  | "probate_legal_insurance";

export type PillarIconName =
  | "shield-check"
  | "scale"
  | "clock"
  | "user-check"
  | "file-check"
  | "landmark"
  | "building-2"
  | "trending-up"
  | "briefcase"
  | "lock";

export interface ProspectService {
  id: string;
  category: string;
  title: string;
  badge?: string;
  summary: string;
  intro?: string;
  bullets: string[];
  subServices?: Array<{ title: string; description: string }>;
  benefits?: Array<{ title: string; description: string }>;
  faqs?: Array<{ question: string; answer: string }>;
  intakePreset: string;
}

export interface ProspectPillar {
  title: string;
  description: string;
  iconName: PillarIconName;
}

export interface ProspectFaq {
  question: string;
  answer: string;
}

export interface ProspectPrototypeConfig {
  slug: string;
  vertical: WealthVertical;
  verticalLabel: string;
  firmName: string;
  shortName: string;
  tagline: string;
  locationShort: string;
  officeAddress: string;
  phoneDisplay: string;
  phoneHref: string;
  whatsappDigits: string;
  email: string;
  hours: string;
  logoPath?: string;
  monogram: string;
  theme: {
    accentHex: string;
    accentSoftHex: string;
    surfaceMode?: "obsidian" | "editorial_light";
  };
  hero: {
    eyebrow: string;
    headline: string;
    subheadline: string;
    primaryCta: string;
    secondaryCta: string;
    trustStrip: string[];
  };
  serviceCategories: string[];
  services: ProspectService[];
  pillars: ProspectPillar[];
  about: {
    headline: string;
    paragraphs: string[];
    differentiatorBadge: string;
    mission?: string;
    vision?: string;
    values?: Array<{ title: string; description: string }>;
    consultationModes?: Array<{ step: string; title: string; description: string }>;
    leadership?: Array<{
      name: string;
      role: string;
      bio: string;
    }>;
  };
  intakeConfig: {
    clientTypes: string[];
    scaleQuestionLabel: string;
    scaleOptions: string[];
    feeHintByScale: Record<string, string>;
  };
  faqs: ProspectFaq[];
  auditHighlightNote?: string;
}
