import type { ProspectPrototypeConfig } from "@/types/prototype";

export const noorimcoConfig: ProspectPrototypeConfig = {
  slug: "noorimco",
  vertical: "accountancy",
  verticalLabel: "UK Accountancy & Tax Practice",
  firmName: "Noorimco Accountancy Solutions",
  shortName: "Noorimco",
  tagline: "Proactive UK tax, statutory compliance, and advisory for London businesses and landlords.",
  locationShort: "SE13 London",
  officeAddress: "Goldcrest House, Unit 6, 32-64 Lee High Road, London, England, SE13 5PT",
  phoneDisplay: "+44 7777 964848",
  phoneHref: "tel:+447777964848",
  whatsappDigits: "447777964848",
  email: "Info@noorimcoaccountancy.co.uk",
  hours: "24/7 Support (Monday to Sunday)",
  logoPath: "/logos/noorimco-crest.png",
  monogram: "NAS",
  theme: {
    accentHex: "#D4AF37",
    accentSoftHex: "#F0D88A",
    surfaceMode: "obsidian",
  },
  hero: {
    eyebrow: "London SE13 Chartered Tax & Accountancy Practice",
    headline: "Precision UK Tax & Accountancy for Directors and Landlords.",
    subheadline:
      "Fixed-fee statutory accounts, CT600 returns, MTD VAT submissions, and Section 24 property structuring delivered with direct 24/7 adviser access.",
    primaryCta: "Start 60-Second Tax Enquiry",
    secondaryCta: "Explore Tax Estimator",
    trustStrip: [
      "Fixed & Transparent Fees",
      "Full HMRC Compliance",
      "Free Initial Consultation",
      "24/7 Direct Response",
    ],
  },
  serviceCategories: [
    "All",
    "Limited Companies",
    "Personal & Self Assessment",
    "Property & CGT",
  ],
  services: [
    {
      id: "vat-bookkeeping",
      category: "Limited Companies",
      title: "Value-Added Tax (VAT) & Bookkeeping",
      badge: "MTD Ready",
      summary:
        "Accurate digital bookkeeping and Making Tax Digital VAT returns reconciled cleanly ahead of every HMRC deadline.",
      bullets: [
        "Quarterly and monthly MTD VAT Box 1 to 9 preparation and filing",
        "VAT scheme guidance covering Flat Rate, Cash, and Standard schemes",
        "Clean cloud ledger maintenance with automated receipt capture",
      ],
      intakePreset: "Value-Added Tax (VAT) & Bookkeeping",
    },
    {
      id: "corporation-tax",
      category: "Limited Companies",
      title: "Corporation Tax (CT600) & Limited Companies",
      badge: "Core Practice",
      summary:
        "Year-end statutory accounts, CT600 filings, and proactive marginal relief planning tailored to UK limited companies.",
      bullets: [
        "Annual CT600 returns and Companies House statutory accounts",
        "Proactive tax-liability planning across 19% to 25% profit bands",
        "Director loan account oversight and allowable expense reviews",
      ],
      intakePreset: "Corporation Tax (CT600) & Limited Companies",
    },
    {
      id: "self-assessment",
      category: "Personal & Self Assessment",
      title: "Self Assessment Tax Returns",
      summary:
        "Stress-free personal tax preparation for company directors, sole traders, contractors, and higher-rate earners.",
      bullets: [
        "Complete SA100 preparation filed well before the 31 January deadline",
        "Thorough review of allowable expenses, Gift Aid, and pension reliefs",
        "Clear payment-on-account forecasting with penalty protection",
      ],
      intakePreset: "Self Assessment Tax Returns",
    },
    {
      id: "income-tax",
      category: "Personal & Self Assessment",
      title: "Income Tax Planning",
      summary:
        "Structured personal tax calculations designed to protect take-home income while remaining fully compliant with HMRC.",
      bullets: [
        "Accurate multi-source income calculations across PAYE, dividends, and rentals",
        "Identification of legitimate deductions and marriage or personal allowances",
        "Timely submissions and HMRC correspondence handled on your behalf",
      ],
      intakePreset: "Income Tax Planning",
    },
    {
      id: "property-cgt",
      category: "Property & CGT",
      title: "Property & Capital Gains Tax (CGT)",
      badge: "Landlord Focus",
      summary:
        "Specialist tax advice for UK buy-to-let landlords, SPV portfolios, and residential or commercial property disposals.",
      bullets: [
        "60-day UK residential property CGT calculations and HMRC reporting",
        "Section 24 mortgage interest impact reviews and SPV structuring",
        "Private Residence Relief, letting exemptions, and allowable improvement costs",
      ],
      intakePreset: "Property & Capital Gains Tax (CGT)",
    },
    {
      id: "payroll-advisory",
      category: "Limited Companies",
      title: "Payroll & Ongoing Tax Advisory",
      summary:
        "Reliable monthly RTI payroll processing paired with year-round director remuneration and strategic tax support.",
      bullets: [
        "Monthly RTI payroll submissions, payslips, and P60/P45 documentation",
        "Tax-efficient director salary and dividend remuneration planning",
        "Direct 24/7 adviser access whenever commercial decisions arise",
      ],
      intakePreset: "Payroll & Ongoing Tax Advisory",
    },
  ],
  pillars: [
    {
      title: "Expert Tax Support",
      description:
        "Practical UK tax knowledge across limited companies, property SPVs, and personal Self Assessment without jargon.",
      iconName: "scale",
    },
    {
      title: "Fixed & Transparent Fees",
      description:
        "Agreed upfront pricing with clear scope before work starts, so you never face unexpected hourly billing.",
      iconName: "file-check",
    },
    {
      title: "Free Consultation",
      description:
        "Start with a complimentary review of your current tax position, upcoming deadlines, and immediate savings opportunities.",
      iconName: "briefcase",
    },
    {
      title: "Personal Service",
      description:
        "Work directly with dedicated London SE13 advisers who know your business structure rather than a rotating call centre.",
      iconName: "user-check",
    },
    {
      title: "Fast 24/7 Response Times",
      description:
        "Round-the-clock support seven days a week via phone and WhatsApp when urgent HMRC or cashflow questions come up.",
      iconName: "clock",
    },
    {
      title: "Full HMRC Compliance",
      description:
        "Every VAT return, CT600, RTI payroll submission, and Self Assessment is checked against current HMRC standards.",
      iconName: "shield-check",
    },
  ],
  about: {
    headline: "Built in Lewisham SE13 for Business Owners Who Expect Straight Answers.",
    paragraphs: [
      "With over 10 years of experience, Noorimco Accountancy Solutions works closely with UK company directors, growing SMEs, contractors, and property landlords who want more than once-a-year form filling. From our office at Goldcrest House on Lee High Road, we combine rigorous HMRC compliance with proactive year-round tax planning.",
      "Guided by integrity, accuracy, accountability, and efficiency, every client receives a clear compliance calendar, upfront fixed fees, and direct 24/7 access when decisions cannot wait for office hours. Whether you are incorporating a property SPV, catching up on VAT returns, or switching from an unresponsive firm, our onboarding process is handled cleanly from start to finish.",
    ],
    differentiatorBadge: "10+ Years Experience · Goldcrest House, London SE13",
    leadership: [
      {
        name: "Mr. Z Ahmed",
        role: "Finance & Payroll Manager",
        bio: "Oversees payroll operations, bookkeeping, and monthly financial management for UK SMEs with deep expertise in HMRC regulations and RTI payroll systems.",
      },
      {
        name: "Mr. T Siddiqui",
        role: "Business & Compliance Consultant",
        bio: "Advises clients on company registration, statutory compliance, and practical financial planning tailored to operational efficiency and long-term growth.",
      },
    ],
  },
  intakeConfig: {
    clientTypes: [
      "Limited Company Director",
      "Property Landlord / SPV",
      "Sole Trader / Contractor",
      "High-Income Individual",
      "New Business Startup",
    ],
    scaleQuestionLabel: "Approximate Annual Turnover or Rental Income",
    scaleOptions: [
      "Under £50,000",
      "£50,000 to £150,000",
      "£150,000 to £500,000",
      "£500,000+",
    ],
    feeHintByScale: {
      "Under £50,000": "Indicative fixed fee guide: from £85/month or £250 for standalone Self Assessment.",
      "£50,000 to £150,000": "Indicative fixed fee guide: typically £135 to £210/month including CT600, VAT, and director payroll.",
      "£150,000 to £500,000": "Indicative fixed fee guide: typically £225 to £360/month with quarterly MTD VAT and tax planning.",
      "£500,000+": "Bespoke fixed-fee retainer agreed after a complimentary 15-minute scope and tax review.",
    },
  },
  faqs: [
    {
      question: "How smoothly can I switch to Noorimco from my current accountant?",
      answer:
        "Switching is straightforward and we handle the entire transition for you. Once you approve our engagement letter, we write to your previous accountant for professional clearance, retrieve your prior returns and trial balances, and transfer your HMRC agent authorisations with zero disruption to your filings.",
    },
    {
      question: "How does your fixed-fee pricing work?",
      answer:
        "After a free initial consultation, we provide a written fixed-fee proposal covering your exact filings, such as CT600 accounts, quarterly VAT returns, payroll, or Self Assessment. Your fee stays predictable all year with no surprise charges for quick phone or WhatsApp questions.",
    },
    {
      question: "Are my VAT returns fully compliant with HMRC Making Tax Digital (MTD)?",
      answer:
        "Yes. All VAT-registered clients are maintained on MTD-compatible cloud software with digital links intact. We reconcile bank feeds, review VAT treatment on purchases, and present your Box 1 to 9 summary for approval ahead of every statutory deadline.",
    },
    {
      question: "When should I prepare my Self Assessment tax return?",
      answer:
        "Although the statutory online deadline is 31 January following the end of the tax year, we encourage clients to submit figures between April and October. Filing early gives you full clarity on your tax liability months in advance and removes any risk of late-filing penalties.",
    },
    {
      question: "Can you advise whether a Property SPV Limited Company makes sense for my rentals?",
      answer:
        "Yes. Under Section 24 rules, higher-rate individual landlords can face significant tax drag on mortgage interest. We model your exact rental profit, finance costs, SDLT, and long-term extraction goals so you can decide between personal ownership and an SPV limited company with real numbers.",
    },
  ],
  auditHighlightNote:
    "Mobile-first architecture with interactive UK tax estimator, branded Client OS portal preview, and 60-second pre-qualified WhatsApp intake.",
};
