import type { ProspectPrototypeConfig } from "@/types/prototype";

export const demoMortgageConfig: ProspectPrototypeConfig = {
  slug: "demo-mortgage",
  vertical: "mortgage_finance",
  verticalLabel: "UK Mortgage & Commercial Finance",
  firmName: "Thamesbridge Mortgage & Finance",
  shortName: "Thamesbridge",
  tagline: "Whole-of-market UK residential, buy-to-let, and commercial mortgage advisory.",
  locationShort: "Canary Wharf, London",
  officeAddress: "Level 18, 40 Bank Street, Canary Wharf, London, E14 5NR",
  phoneDisplay: "+44 20 7946 0821",
  phoneHref: "tel:+442079460821",
  whatsappDigits: "442079460821",
  email: "enquiries@thamesbridgefinance.co.uk",
  hours: "Monday to Saturday, 08:00 to 20:00",
  monogram: "TMF",
  theme: {
    accentHex: "#C8A96A",
    accentSoftHex: "#E8D5A8",
    surfaceMode: "obsidian",
  },
  hero: {
    eyebrow: "Whole-of-Market UK Mortgage & Specialist Finance",
    headline: "Bespoke UK Mortgage Structuring for Complex Incomes and Portfolios.",
    subheadline:
      "Fast Decisions in Principle, lender rate-lock monitoring, and direct underwriter access for company directors, landlords, and high-net-worth buyers.",
    primaryCta: "Start 60-Second DIP Enquiry",
    secondaryCta: "Run Repayment Estimator",
    trustStrip: [
      "Whole-of-Market Lender Panel",
      "Director & SPV Specialists",
      "Rate-Drop Re-Locking",
      "Direct Adviser Access",
    ],
  },
  serviceCategories: [
    "All",
    "Residential",
    "Buy-to-Let & SPV",
    "Commercial & Bridging",
  ],
  services: [
    {
      id: "residential-remortgage",
      category: "Residential",
      title: "Residential Purchase & Remortgage",
      badge: "Rate Lock",
      summary:
        "Securing competitive high-street and private bank rates up to six months before your current fixed rate expires.",
      bullets: [
        "Whole-of-market comparison across 90+ UK lenders",
        "Automatic rate monitoring if lenders cut pricing before completion",
        "Complex income packaging for bonus, RSU, and director dividends",
      ],
      intakePreset: "Residential Purchase & Remortgage",
    },
    {
      id: "btl-spv",
      category: "Buy-to-Let & SPV",
      title: "Buy-to-Let & Limited Company SPV",
      badge: "Portfolio Focus",
      summary:
        "Tailored portfolio stress-testing and SPV mortgage placement for UK landlords expanding or refinancing.",
      bullets: [
        "Specialist ICR and stress-rate modelling across SPV lenders",
        "HMO, MUFB, and semi-commercial funding lines",
        "Coordinated refinancing alongside your tax adviser",
      ],
      intakePreset: "Buy-to-Let & Limited Company SPV",
    },
    {
      id: "bridging-commercial",
      category: "Commercial & Bridging",
      title: "Bridging & Commercial Finance",
      summary:
        "Fast short-term capital for auction purchases, refurbishments, and commercial owner-occupier premises.",
      bullets: [
        "Indicative terms issued within 24 hours for time-critical deals",
        "Clear exit strategy structuring onto long-term term debt",
        "Direct relationships with specialist UK merchant lenders",
      ],
      intakePreset: "Bridging & Commercial Finance",
    },
  ],
  pillars: [
    {
      title: "Whole-of-Market Access",
      description:
        "Access both mainstream lenders and bespoke private banks that do not deal directly with the public.",
      iconName: "landmark",
    },
    {
      title: "Complex Income Expertise",
      description:
        "We package retained profits, director dividends, and portfolio schedules in the exact format underwriters approve.",
      iconName: "briefcase",
    },
    {
      title: "Proactive Rate Monitoring",
      description:
        "Once your offer is secured, we keep checking lender rate reductions right up until completion day.",
      iconName: "trending-up",
    },
  ],
  about: {
    headline: "Built for Borrowers Whose Finances Do Not Fit an Automated Bank Calculator.",
    paragraphs: [
      "Thamesbridge Mortgage & Finance advises UK professionals, limited company directors, and portfolio landlords who need precision underwriting rather than generic online comparisons.",
      "From initial borrowing assessment to solicitor coordination, every stage of your application is tracked transparently in one place.",
    ],
    differentiatorBadge: "Canary Wharf, London E14",
  },
  intakeConfig: {
    clientTypes: [
      "Home Mover / First-Time Buyer",
      "Remortgage / Rate Expiry",
      "Buy-to-Let / SPV Landlord",
      "Commercial / Bridging",
    ],
    scaleQuestionLabel: "Approximate Borrowing Amount",
    scaleOptions: [
      "£150,000 to £350,000",
      "£350,000 to £750,000",
      "£750,000 to £1.5M",
      "£1.5M+",
    ],
    feeHintByScale: {
      "£150,000 to £350,000": "Initial borrowing assessment is complimentary; transparent broker fee confirmed before full application.",
      "£350,000 to £750,000": "Complimentary DIP and rate-lock review with direct adviser support through to completion.",
      "£750,000 to £1.5M": "Access to private bank and bespoke high-value underwriting desks.",
      "£1.5M+": "Dedicated senior broker structuring across private banks and specialist lenders.",
    },
  },
  faqs: [
    {
      question: "How early can I lock in a remortgage rate before my current deal ends?",
      answer:
        "Most UK lenders allow us to reserve a new rate up to six months ahead of your current product expiry. If rates drop before your completion date, we can switch you onto the lower deal.",
    },
    {
      question: "Can limited company directors borrow based on net profit rather than dividends?",
      answer:
        "Yes. Several specialist lenders assess salary plus share of net profit before or after corporation tax, which can significantly improve borrowing capacity compared with standard high-street criteria.",
    },
  ],
};
