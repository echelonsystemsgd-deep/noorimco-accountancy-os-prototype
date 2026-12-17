import type { ProspectPrototypeConfig } from "@/types/prototype";

export const demoWealthConfig: ProspectPrototypeConfig = {
  slug: "demo-wealth",
  vertical: "wealth_ifa",
  verticalLabel: "Independent Financial & Wealth Advisory",
  firmName: "Alder & Crown Wealth Management",
  shortName: "Alder & Crown",
  tagline: "Independent UK retirement, tax-wrapper, and intergenerational wealth planning.",
  locationShort: "Mayfair, London",
  officeAddress: "24 Hanover Square, Mayfair, London, W1S 1JD",
  phoneDisplay: "+44 20 7946 0490",
  phoneHref: "tel:+442079460490",
  whatsappDigits: "442079460490",
  email: "advisory@aldercrownwealth.co.uk",
  hours: "Monday to Friday, 08:30 to 18:30",
  monogram: "ACW",
  theme: {
    accentHex: "#C5A059",
    accentSoftHex: "#E6D2A2",
    surfaceMode: "obsidian",
  },
  hero: {
    eyebrow: "Independent UK Wealth & Retirement Planning",
    headline: "Disciplined UK Wealth Strategy for Business Owners and Families.",
    subheadline:
      "Tax-efficient pension contributions, ISA allowance optimisation, and inheritance tax planning built around clear lifetime cashflow modelling.",
    primaryCta: "Request Private Consultation",
    secondaryCta: "Model Pension Tax Relief",
    trustStrip: [
      "Whole-of-Market Independent Advice",
      "Annual Allowance Management",
      "Estate & IHT Structuring",
      "Transparent Fee Schedule",
    ],
  },
  serviceCategories: [
    "All",
    "Pensions & Retirement",
    "Investment & Tax Wrappers",
    "Estate & IHT",
  ],
  services: [
    {
      id: "pension-planning",
      category: "Pensions & Retirement",
      title: "SIPP, Company Contributions & Retirement Modelling",
      badge: "Tax Efficient",
      summary:
        "Maximise employer and personal pension contributions using current annual allowances and three-year carry forward.",
      bullets: [
        "Direct limited company pension funding for corporation tax relief",
        "Carry-forward allowance audits and drawdown sequencing",
        "Lifetime cashflow stress-testing across inflation scenarios",
      ],
      intakePreset: "SIPP, Company Contributions & Retirement Modelling",
    },
    {
      id: "isa-investment",
      category: "Investment & Tax Wrappers",
      title: "ISA, GIA & Portfolio Management",
      summary:
        "Evidence-based multi-asset portfolios constructed to minimise ongoing drag and capital gains friction.",
      bullets: [
        "Annual £20,000 ISA and Bed & ISA wrapper utilisation",
        "Low-cost institutional fund allocation with disciplined rebalancing",
        "Clear quarterly reporting and annual suitability reviews",
      ],
      intakePreset: "ISA, GIA & Portfolio Management",
    },
    {
      id: "estate-iht",
      category: "Estate & IHT",
      title: "Inheritance Tax & Estate Planning",
      summary:
        "Structured intergenerational wealth transfer preserving family capital across nil-rate bands and trusts.",
      bullets: [
        "Nil-Rate Band and Residence Nil-Rate Band forecasting",
        "Gifting strategies, trust structures, and protection reviews",
        "Coordinated advice alongside your solicitor and accountant",
      ],
      intakePreset: "Inheritance Tax & Estate Planning",
    },
  ],
  pillars: [
    {
      title: "Truly Independent",
      description:
        "Unrestricted research across the whole UK market with zero tie-ins to proprietary investment products.",
      iconName: "shield-check",
    },
    {
      title: "Tax-First Structuring",
      description:
        "Every portfolio decision is coordinated with UK income tax, dividend, CGT, and pension wrapper rules.",
      iconName: "scale",
    },
    {
      title: "Annual Review Discipline",
      description:
        "Scheduled annual suitability reviews keep your allowances maximised ahead of every 5 April tax year end.",
      iconName: "clock",
    },
  ],
  about: {
    headline: "Quiet, Rigorous Stewardship for Multi-Generational UK Wealth.",
    paragraphs: [
      "Alder & Crown Wealth Management partners with company founders, senior executives, and families across London and the Home Counties to align investments, pensions, and estate plans under one coherent strategy.",
      "Every engagement begins with an unhurried fact-find and transparent fee schedule before any recommendation is made.",
    ],
    differentiatorBadge: "Hanover Square, Mayfair W1S",
  },
  intakeConfig: {
    clientTypes: [
      "Business Owner / Company Director",
      "Approaching Retirement",
      "Family Estate / IHT Planning",
      "Consolidating Pensions & ISAs",
    ],
    scaleQuestionLabel: "Approximate Investable Assets or Pension Value",
    scaleOptions: [
      "£100,000 to £250,000",
      "£250,000 to £750,000",
      "£750,000 to £2M",
      "£2M+",
    ],
    feeHintByScale: {
      "£100,000 to £250,000": "Complimentary initial discovery meeting; clear fixed or percentage fee disclosed upfront.",
      "£250,000 to £750,000": "Full lifetime cashflow review and annual allowance audit included in onboarding.",
      "£750,000 to £2M": "Dedicated senior adviser with coordinated tax and estate planning.",
      "£2M+": "Bespoke family office advisory and institutional fee tiers.",
    },
  },
  faqs: [
    {
      question: "How does pension tax relief work for higher-rate UK taxpayers?",
      answer:
        "Personal contributions receive 20% basic-rate relief automatically at source, and higher or additional-rate taxpayers can reclaim a further 20% or 25% via Self Assessment. Company directors can also make direct employer contributions to reduce corporation tax.",
    },
    {
      question: "What happens during the initial consultation?",
      answer:
        "We review your current pensions, ISAs, cash reserves, and long-term goals with no obligation. You leave with a clear picture of any unused allowances and whether ongoing advice adds measurable value.",
    },
  ],
};
