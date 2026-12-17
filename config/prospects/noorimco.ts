import type { ProspectPrototypeConfig } from "@/types/prototype";

export const noorimcoConfig: ProspectPrototypeConfig = {
  slug: "noorimco",
  vertical: "accountancy",
  verticalLabel: "UK Accountancy & Tax Practice",
  firmName: "Noorimco Accountancy Solutions",
  shortName: "Noorimco",
  tagline:
    "Professional accounting and tax services for businesses and individuals across the UK. Stay compliant, reduce tax stress, and focus on growing your business.",
  locationShort: "SE13 London",
  officeAddress:
    "Goldcrest House, Unit 6, 32-64 Lee High Road, London, England, SE13 5PT",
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
    eyebrow: "Trusted UK Accountants · 10+ Years Experience · SE13 London",
    headline: "Expert Accountants & Tax Advisers for UK Businesses and Landlords.",
    subheadline:
      "Fixed-fee VAT returns, strategic tax planning, limited company CT600 filings, RTI payroll, and Self Assessment delivered with direct 24/7 adviser access.",
    primaryCta: "Book Free Consultation",
    secondaryCta: "Explore Tax Estimator",
    trustStrip: [
      "Fixed & Transparent Fees",
      "Full HMRC Compliance",
      "Free Initial Consultation",
      "Fast 24/7 Response",
    ],
  },
  serviceCategories: [
    "All",
    "Limited Companies",
    "Personal & Self Assessment",
    "Property & CGT",
  ],
  // Ordered to mirror noorimcoaccountancy.co.uk navigation: VAT, Tax Planning, Limited Companies, Payroll, Self Assessment + Property & CGT
  services: [
    {
      id: "vat",
      category: "Limited Companies",
      title: "Value-Added Tax (VAT) & Bookkeeping",
      badge: "MTD Ready",
      summary:
        "Accurate VAT registration, scheme selection, digital bookkeeping, and timely HMRC Making Tax Digital submissions.",
      intro:
        "Managing VAT can be complex and time-consuming, especially with evolving HMRC regulations. At Noorimco Accountancy Solutions, we handle every aspect of your VAT obligations with accuracy, professionalism, and complete transparency.",
      bullets: [
        "VAT registration and scheme guidance (Flat Rate, Cash, and Standard)",
        "Monthly, quarterly, or annual MTD VAT Box 1 to 9 preparation and filing",
        "Full HMRC support, compliance checks, and correspondence handled",
      ],
      subServices: [
        {
          title: "VAT Registration",
          description:
            "Whether you are launching a new company or crossing the HMRC VAT threshold, we register your business smoothly and choose the most suitable scheme.",
        },
        {
          title: "VAT Calculations & Returns",
          description:
            "We prepare and submit accurate MTD-compliant VAT returns monthly, quarterly, or annually ahead of every HMRC deadline.",
        },
        {
          title: "VAT Scheme Guidance",
          description:
            "From Flat Rate to Cash or Standard Accounting, we identify the scheme that improves cash flow and reduces administrative burden.",
        },
        {
          title: "HMRC Support & Communication",
          description:
            "We manage HMRC queries, updates, and compliance checks on your behalf so you can stay focused on running your business.",
        },
      ],
      benefits: [
        {
          title: "Avoid Penalties & Delays",
          description:
            "Digital links and pre-deadline checks ensure every Box 1 to 9 return is reconciled and submitted on time.",
        },
        {
          title: "Improved Cash Flow Planning",
          description:
            "Clear visibility of upcoming VAT liabilities removes quarterly surprises and protects working capital.",
        },
        {
          title: "Accurate Digital Records",
          description:
            "Clean cloud bookkeeping keeps your ledger audit-ready throughout the financial year.",
        },
      ],
      faqs: [
        {
          question: "Do I need to register my business for VAT?",
          answer:
            "You must register for VAT if your taxable turnover exceeds the current HMRC threshold. Voluntary registration is also available and can help businesses improve commercial credibility and reclaim VAT on allowable expenses.",
        },
        {
          question: "How often do I need to submit VAT returns?",
          answer:
            "Most UK businesses submit VAT returns quarterly, though monthly or annual filing may apply depending on your chosen VAT scheme. We advise on the best fit and handle every submission for you.",
        },
        {
          question: "Can you help if I receive an HMRC VAT query or compliance check?",
          answer:
            "Yes. We review the HMRC notice immediately, reconcile supporting invoices and digital records, and correspond directly with HMRC on your behalf until the query is resolved cleanly.",
        },
      ],
      intakePreset: "Value-Added Tax (VAT) & Bookkeeping",
    },
    {
      id: "tax-planning",
      category: "Personal & Self Assessment",
      title: "Tax Planning & Income Tax",
      badge: "Proactive",
      summary:
        "Year-round UK tax strategy designed to reduce liabilities legally through allowances, reliefs, and structured extraction.",
      intro:
        "Strategic tax planning is essential for individuals and business owners seeking to reduce tax liabilities while staying 100% compliant with UK tax legislation. We align your income, investments, and company structure with your long-term financial goals.",
      bullets: [
        "Personalised tax analysis across PAYE, dividends, rentals, and investments",
        "Income tax planning using legitimate reliefs, allowances, and timing",
        "Tax-efficient wrapper guidance covering pensions, ISAs, and capital gains",
      ],
      subServices: [
        {
          title: "Personalised Tax Analysis",
          description:
            "Detailed assessment of your income streams, investments, allowable deductions, and upcoming liabilities to build a tailored strategy.",
        },
        {
          title: "Income Tax Planning",
          description:
            "Structured income planning utilising personal allowances, dividend bands, marriage allowances, and optimal timing of income recognition.",
        },
        {
          title: "Tax-Efficient Investments & Extraction",
          description:
            "Coordinating pension contributions, ISA allowances, and director remuneration to retain more of what you earn.",
        },
      ],
      benefits: [
        {
          title: "Tax Savings Optimisation",
          description:
            "Proactive planning before the 5 April tax year end captures reliefs that retroactive filing often misses.",
        },
        {
          title: "Full Regulatory Compliance",
          description:
            "Every strategy aligns strictly with current HMRC guidelines and UK statutory law.",
        },
        {
          title: "Goal-Aligned Planning",
          description:
            "Integrates business profitability with your personal wealth and retirement timeline.",
        },
      ],
      faqs: [
        {
          question: "What is strategic tax planning?",
          answer:
            "Tax planning involves organising your business and personal financial affairs ahead of time to minimise tax liabilities legally, using all legitimate allowances, reliefs, and exemptions under UK law.",
        },
        {
          question: "How can tax planning benefit my business?",
          answer:
            "Proactive planning reduces corporation tax and personal extraction drag, improves cash flow forecasting, and ensures you claim every eligible business relief.",
        },
        {
          question: "When should I start tax planning?",
          answer:
            "Tax planning works best year-round rather than just before filing deadlines. We review your position continuously so you are prepared well before every company and personal tax year end.",
        },
      ],
      intakePreset: "Tax Planning & Income Tax",
    },
    {
      id: "limited-companies",
      category: "Limited Companies",
      title: "Limited Companies & CT600",
      badge: "Core Practice",
      summary:
        "Company formation, annual statutory accounts, CT600 corporation tax returns, and proactive marginal relief planning.",
      intro:
        "Operating as a UK limited company offers limited liability protection, corporation tax efficiency, and commercial credibility. We handle everything from Companies House formation through to annual statutory accounts and CT600 submissions.",
      bullets: [
        "Company formation, Companies House registration, and HMRC setup",
        "Annual statutory accounts and CT600 filings across 19% to 25% bands",
        "Director loan account oversight, compliance assistance, and governance",
      ],
      subServices: [
        {
          title: "Company Formation & Setup",
          description:
            "Complete incorporation including name registration, director appointments, Companies House filing, and HMRC corporation tax registration.",
        },
        {
          title: "CT600 & Statutory Accounts",
          description:
            "Full preparation and filing of annual accounts and CT600 returns with proactive planning across small profits and marginal relief bands.",
        },
        {
          title: "Compliance & Corporate Governance",
          description:
            "Confirmation statements, statutory registers, dividend documentation, and director loan account monitoring.",
        },
      ],
      benefits: [
        {
          title: "Limited Liability Protection",
          description:
            "Clear legal separation between company obligations and personal assets.",
        },
        {
          title: "Corporation Tax Efficiency",
          description:
            "Structured salary, dividend, and pension strategies tailored to your profit band.",
        },
        {
          title: "Zero Missed Deadlines",
          description:
            "Full visibility over Companies House and HMRC statutory dates all year.",
        },
      ],
      faqs: [
        {
          question: "What advantages does a UK limited company offer?",
          answer:
            "Key benefits include limited liability protection, corporation tax efficiency, enhanced commercial credibility, clearer separation of personal and business finances, and flexible profit extraction.",
        },
        {
          question: "Can you set up my limited company from scratch?",
          answer:
            "Yes. We handle name availability, Companies House incorporation, share structure, director appointments, and HMRC registration for Corporation Tax, PAYE, and VAT where required.",
        },
        {
          question: "How smoothly can I switch my existing limited company to Noorimco?",
          answer:
            "We handle the entire transition for you, including requesting professional clearance and prior trial balances from your previous accountant and transferring HMRC agent authorisations with zero disruption.",
        },
      ],
      intakePreset: "Limited Companies & CT600",
    },
    {
      id: "payroll",
      category: "Limited Companies",
      title: "Payroll & RTI Solutions",
      summary:
        "Accurate monthly payroll processing, PAYE & NI administration, workplace pensions, and HMRC RTI submissions.",
      intro:
        "Managing payroll demands precision and up-to-date knowledge of UK employment law and auto-enrolment rules. At Noorimco Accountancy Solutions, we run end-to-end payroll cleanly so your team is paid accurately and HMRC submissions are always on time.",
      bullets: [
        "PAYE tax, National Insurance, student loans, and HMRC RTI submissions",
        "Workplace pension auto-enrolment and statutory payments (SSP, SMP, SPP)",
        "Payslips, P45s, and year-end P60 and P11D reporting",
      ],
      subServices: [
        {
          title: "Tax & NI Administration",
          description:
            "Accurate PAYE calculations, employer and employee NI contributions, pension deductions, and mandatory RTI filings to HMRC.",
        },
        {
          title: "Complete Payroll Processing",
          description:
            "Monthly or weekly wage calculations, statutory payments, digital payslip generation, and clear payment summaries.",
        },
        {
          title: "Employee Benefits & Pensions",
          description:
            "Workplace pension auto-enrolment administration, statutory sick/maternity/paternity pay, and year-end P60 and P11D documentation.",
        },
      ],
      benefits: [
        {
          title: "Time Efficiency",
          description:
            "Outsourcing payroll frees directors to focus on operations while we handle calculations and HMRC submissions.",
        },
        {
          title: "Accuracy & Compliance",
          description:
            "Aligned with National Minimum Wage, auto-enrolment, and current UK employment regulations.",
        },
        {
          title: "UK GDPR Data Security",
          description:
            "Encrypted payroll systems with strict access controls and confidential employee record handling.",
        },
      ],
      faqs: [
        {
          question: "What payroll services do you provide?",
          answer:
            "We manage complete payroll including wage calculations, PAYE and NI administration, pension auto-enrolment, statutory payments, HMRC RTI submissions, payslips, and year-end P60 and P11D reporting.",
        },
        {
          question: "How does payroll outsourcing work each month?",
          answer:
            "You simply confirm employee hours or changes, and we process payroll, calculate tax and NI, submit RTI to HMRC, and issue digital payslips and payment summaries.",
        },
        {
          question: "Is my payroll data kept secure?",
          answer:
            "Yes. We use encrypted, UK GDPR-compliant payroll systems with strict access controls and regular backups to keep all employee and director payroll records confidential.",
        },
      ],
      intakePreset: "Payroll & RTI Solutions",
    },
    {
      id: "self-assessment",
      category: "Personal & Self Assessment",
      title: "Self Assessment Tax Returns",
      summary:
        "Accurate SA100 preparation and filing for directors, sole traders, contractors, landlords, and higher earners.",
      intro:
        "Navigating Self Assessment can be stressful when you juggle multiple income sources, expenses, and reliefs. We prepare and submit your SA100 return accurately well ahead of the 31 January deadline while maximising every allowable claim.",
      bullets: [
        "Complete SA100 preparation and electronic HMRC submission",
        "Review of allowable expenses, Gift Aid, pension reliefs, and dividends",
        "Clear payment-on-account forecasting with penalty protection",
      ],
      subServices: [
        {
          title: "Tax Return Preparation",
          description:
            "Thorough review of employment, self-employment, dividend, rental, and capital gains income to optimise your position.",
        },
        {
          title: "Allowable Expenses & Reliefs",
          description:
            "Ensuring every legitimate business cost, pension contribution, and tax relief is accurately claimed under UK rules.",
        },
        {
          title: "Electronic HMRC Filing Support",
          description:
            "Timely online submission ahead of 31 January with full calculation breakdown and HMRC correspondence handled.",
        },
      ],
      benefits: [
        {
          title: "Qualified Tax Expertise",
          description:
            "Up-to-date knowledge of UK income tax bands, allowances, and HMRC reporting rules.",
        },
        {
          title: "Personalised Review",
          description:
            "Tailored attention whether you are a sole trader, company director, landlord, or contractor.",
        },
        {
          title: "Early Clarity on Tax Due",
          description:
            "Filing early gives you months of visibility on balancing payments and payments on account.",
        },
      ],
      faqs: [
        {
          question: "Who needs to complete a UK Self Assessment tax return?",
          answer:
            "Self Assessment is typically required if you are self-employed, a company director with untaxed dividend income, earn rental income above £2,500, have capital gains above the annual exemption, or earn over £100,000.",
        },
        {
          question: "What documents do I need for my Self Assessment?",
          answer:
            "Usually your P60 or P45, dividend vouchers, business income and expense records, bank statements, rental statements, pension contribution records, and Gift Aid or capital gains details.",
        },
        {
          question: "When is the Self Assessment filing deadline?",
          answer:
            "Online returns are due by 31 January following the end of the 5 April tax year (31 October for paper returns). We encourage early preparation to avoid penalties and give you advance cash-flow clarity.",
        },
      ],
      intakePreset: "Self Assessment Tax Returns",
    },
    {
      id: "property-cgt",
      category: "Property & CGT",
      title: "Property & Capital Gains Tax (CGT)",
      badge: "Landlord Focus",
      summary:
        "Specialist tax advice for UK buy-to-let landlords, SPV portfolios, and residential or commercial property disposals.",
      intro:
        "Property taxation carries strict HMRC deadlines and complex rules around Section 24 mortgage interest, allowable improvement costs, and Private Residence Relief. We protect landlords and property investors from avoidable CGT and income tax drag.",
      bullets: [
        "60-day UK residential property CGT calculations and HMRC reporting",
        "Section 24 mortgage interest impact reviews and SPV structuring",
        "Private Residence Relief, letting exemptions, and asset disposal planning",
      ],
      subServices: [
        {
          title: "60-Day Residential Property CGT Returns",
          description:
            "Accurate calculation of disposal gains, allowable improvement costs, and timely submission within HMRC's 60-day reporting window.",
        },
        {
          title: "Section 24 & Property SPV Structuring",
          description:
            "Modelling personal higher-rate ownership against a Limited Company SPV so you make portfolio decisions with real numbers.",
        },
        {
          title: "Exemptions & Relief Optimisation",
          description:
            "Reviewing Private Residence Relief, spousal transfers, and capital loss offsets before exchange of contracts.",
        },
      ],
      benefits: [
        {
          title: "Avoid 60-Day CGT Penalties",
          description:
            "Prompt calculations and HMRC CGT account filing immediately after completion.",
        },
        {
          title: "Protect Rental Cash Flow",
          description:
            "Proactive Section 24 reviews help higher-rate landlords reduce unnecessary tax drag.",
        },
        {
          title: "Full Asset Compliance",
          description:
            "Clean documentation of acquisition, legal, SDLT, and capital enhancement costs.",
        },
      ],
      faqs: [
        {
          question: "How long do I have to report Capital Gains Tax on a UK residential property sale?",
          answer:
            "UK residents selling a taxable UK residential property must report and pay the estimated CGT to HMRC within 60 days of completion. Contact us before exchange so we can prepare the calculation smoothly.",
        },
        {
          question: "Can you advise whether a Property SPV Limited Company makes sense for my rentals?",
          answer:
            "Yes. Under Section 24 rules, higher-rate individual landlords only receive a 20% credit on mortgage interest. We model your exact rental profit, finance costs, and long-term plans so you can compare personal ownership against an SPV with confidence.",
        },
      ],
      intakePreset: "Property & Capital Gains Tax (CGT)",
    },
  ],
  pillars: [
    {
      title: "Expert Tax Support",
      description:
        "Professional guidance for tax returns, compliance, and proactive financial planning without jargon.",
      iconName: "scale",
    },
    {
      title: "Fixed & Transparent Fees",
      description:
        "No hidden charges with clear, upfront pricing structures agreed before work begins.",
      iconName: "file-check",
    },
    {
      title: "Free Consultation",
      description:
        "Speak directly with our team to review your accounting requirements, deadlines, and tax-saving options.",
      iconName: "briefcase",
    },
    {
      title: "Personal Service",
      description:
        "Dedicated London SE13 support tailored to your business and financial goals rather than a call centre.",
      iconName: "user-check",
    },
    {
      title: "Fast 24/7 Response Times",
      description:
        "Quick communication and reliable support Monday to Sunday via phone and WhatsApp whenever you need us.",
      iconName: "clock",
    },
    {
      title: "Full HMRC Compliance",
      description:
        "Helping you stay fully compliant with HMRC standards and avoid unnecessary late-filing penalties.",
      iconName: "shield-check",
    },
  ],
  about: {
    headline:
      "10+ Years of Reliable, Client-Focused Accountancy in London SE13.",
    paragraphs: [
      "Noorimco Accountancy Solutions is dedicated to providing reliable, efficient, and client-focused accounting and financial management services across the UK. From our office at Goldcrest House on Lee High Road in Lewisham SE13, we help individuals, limited company directors, and landlords streamline their finances, stay compliant, and make informed decisions with confidence.",
      "We understand that smart financial management is not just about avoiding HMRC penalties, it is about pursuing opportunities rationally to achieve lasting growth. Every client receives upfront fixed fees, a clear compliance calendar, and direct 24/7 access when commercial decisions cannot wait.",
    ],
    differentiatorBadge: "10+ Years Experience · Goldcrest House, London SE13",
    mission:
      "To deliver accurate, transparent, and timely financial solutions that empower our clients to achieve stability, growth, and long-term success.",
    vision:
      "To become the most trusted and modern accountancy firm, recognised for excellence, innovation, and a commitment to helping clients reach their full financial potential.",
    values: [
      {
        title: "Integrity",
        description: "We operate with complete honesty and transparency in every engagement.",
      },
      {
        title: "Accuracy",
        description: "Precision in every calculation, statutory return, and management report.",
      },
      {
        title: "Client Focus",
        description: "Your commercial and personal goals guide every recommendation we make.",
      },
      {
        title: "Accountability",
        description: "We stand firmly behind our work, deadlines, and professional responsibilities.",
      },
      {
        title: "Efficiency",
        description: "Smart, streamlined cloud workflows that save you time and remove tax stress.",
      },
    ],
    consultationModes: [
      {
        step: "01",
        title: "Free Consultation",
        description:
          "Start your journey toward financial optimisation with a complimentary review tailored to your needs.",
      },
      {
        step: "02",
        title: "Meet Online",
        description:
          "Connect with our advisers virtually from anywhere in the UK to review your accounts and tax strategy.",
      },
      {
        step: "03",
        title: "Visit Our London Office",
        description:
          "Meet face-to-face at Goldcrest House, Lee High Road, London SE13 5PT for personalised local support.",
      },
    ],
    leadership: [
      {
        name: "Mr. Zeeshan Ahmed",
        role: "Finance & Payroll Manager",
        bio: "Oversees payroll operations, bookkeeping, and monthly financial management for small and medium-sized businesses. With strong expertise in HMRC regulations and payroll systems, he ensures timely processing, error-free reports, and smooth financial operations for all clients.",
      },
      {
        name: "Mr. Talha Siddiqui",
        role: "Business & Compliance Consultant",
        bio: "Supports clients with business registration, statutory compliance, and strategic financial planning. His guidance helps businesses stay fully compliant while improving operational efficiency through clear, practical solutions.",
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
      "Under £50,000":
        "Indicative fixed fee guide: from £85/month or £250 for standalone Self Assessment.",
      "£50,000 to £150,000":
        "Indicative fixed fee guide: typically £135 to £210/month including CT600, VAT, and director payroll.",
      "£150,000 to £500,000":
        "Indicative fixed fee guide: typically £225 to £360/month with quarterly MTD VAT and tax planning.",
      "£500,000+":
        "Bespoke fixed-fee retainer agreed after a complimentary 15-minute scope and tax review.",
    },
  },
  faqs: [
    {
      question:
        "How smoothly can I switch to Noorimco from my current accountant?",
      answer:
        "Switching is straightforward and we handle the entire transition for you. Once you approve our engagement letter, we write to your previous accountant for professional clearance, retrieve your prior returns and trial balances, and transfer your HMRC agent authorisations with zero disruption to your filings.",
    },
    {
      question: "How does your fixed-fee pricing work?",
      answer:
        "After a free initial consultation, we provide a written fixed-fee proposal covering your exact filings, such as CT600 accounts, quarterly VAT returns, payroll, or Self Assessment. Your fee stays predictable all year with no surprise charges for quick phone or WhatsApp questions.",
    },
    {
      question:
        "Are my VAT returns fully compliant with HMRC Making Tax Digital (MTD)?",
      answer:
        "Yes. All VAT-registered clients are maintained on MTD-compatible cloud software with digital links intact. We reconcile bank feeds, review VAT treatment on purchases, and present your Box 1 to 9 summary for approval ahead of every statutory deadline.",
    },
    {
      question: "When should I prepare my Self Assessment tax return?",
      answer:
        "Although the statutory online deadline is 31 January following the end of the tax year, we encourage clients to submit figures between April and October. Filing early gives you full clarity on your tax liability months in advance and removes any risk of late-filing penalties.",
    },
    {
      question:
        "Can you advise whether a Property SPV Limited Company makes sense for my rentals?",
      answer:
        "Yes. Under Section 24 rules, higher-rate individual landlords can face significant tax drag on mortgage interest. We model your exact rental profit, finance costs, SDLT, and long-term extraction goals so you can decide between personal ownership and an SPV limited company with real numbers.",
    },
  ],
  auditHighlightNote:
    "Mobile-first architecture mirroring Noorimco's exact SE13 services with interactive UK tax estimator and 60-second pre-qualified WhatsApp intake.",
};
