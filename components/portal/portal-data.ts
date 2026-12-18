import type { ProspectPrototypeConfig, WealthVertical } from "@/types/prototype";

export interface PracticeClientRow {
  id: string;
  companyName: string;
  contactName: string;
  entityType: "Limited Company" | "Property SPV" | "Sole Trader" | "Partnership";
  nextObligation: string;
  dueDate: string;
  retainerMonthly: number;
  readinessPct: number;
  status: "Action Needed" | "VAT Due" | "CT600 Due" | "Ready to File" | "Filed";
  lastChased: string;
  assignedLead: string;
}

export interface ApprovalQueueItem {
  id: string;
  clientName: string;
  filingType: string;
  period: string;
  taxLiability: string;
  preparedBy: string;
  dueDate: string;
  status: "Ready for Partner Review" | "Submitted to HMRC";
  reference?: string;
}

export interface WebsiteLeadItem {
  id: string;
  name: string;
  company: string;
  source: "UK Tax Estimator" | "60-Second Enquiry" | "WhatsApp Desk";
  serviceInterest: string;
  estAnnualFee: string;
  submittedAt: string;
  status: "New Lead" | "Contacted" | "Converted";
}

export interface AutomationRuleItem {
  id: string;
  title: string;
  channel: "WhatsApp + Email" | "Email" | "Portal + WhatsApp";
  trigger: string;
  active: boolean;
  runsThisMonth: number;
}

export interface ClientFilingItem {
  id: string;
  title: string;
  period: string;
  dueDate: string;
  amount: string;
  detail: string;
  status: "Awaiting Client E-Sign" | "Approved & Queued" | "Filed with HMRC";
}

export interface ClientVaultDocument {
  id: string;
  name: string;
  category: "Bank Feeds" | "VAT Receipts" | "Payroll" | "Property SPV" | "Statutory";
  uploadedAt: string;
  size: string;
  verified: boolean;
}

export interface AdviserMessage {
  id: string;
  sender: "adviser" | "client";
  authorName: string;
  role: string;
  body: string;
  timestamp: string;
}

export interface PortalDataset {
  practiceTitle: string;
  clientCompany: string;
  clientDirector: string;
  clientReference: string;
  leadAdviserName: string;
  leadAdviserRole: string;
  secondAdviserName: string;
  kpis: {
    activeClients: number;
    monthlyRetainers: string;
    filingsDue30d: number;
    automatedChasers: number;
  };
  monthlyRevenueBars: { month: string; amountK: number; filings: number }[];
  clients: PracticeClientRow[];
  approvals: ApprovalQueueItem[];
  leads: WebsiteLeadItem[];
  automations: AutomationRuleItem[];
  clientOverview: {
    nextPaymentAmount: string;
    nextPaymentLabel: string;
    nextPaymentDate: string;
    taxSavedYtd: string;
    dlaBalance: string;
    dlaStatus: string;
    salaryYtd: number;
    dividendYtd: number;
    corpTaxProvision: string;
  };
  clientFilings: ClientFilingItem[];
  clientDocs: ClientVaultDocument[];
  messages: AdviserMessage[];
}

export function buildPortalDataset(prospect: ProspectPrototypeConfig): PortalDataset {
  const lead = prospect.about.leadership?.[0]?.name ?? "Senior Partner";
  const leadRole = prospect.about.leadership?.[0]?.role ?? "Lead Adviser";
  const second = prospect.about.leadership?.[1]?.name ?? "Practice Manager";

  const byVertical: Record<WealthVertical, PortalDataset> = {
    accountancy: {
      practiceTitle: `${prospect.shortName} Practice OS`,
      clientCompany: "Sterling Property Holdings Ltd",
      clientDirector: "A. Rahman (Director)",
      clientReference: "NAS-2048-SPV",
      leadAdviserName: lead,
      leadAdviserRole: leadRole,
      secondAdviserName: second,
      kpis: {
        activeClients: 184,
        monthlyRetainers: "£38,450",
        filingsDue30d: 27,
        automatedChasers: 41,
      },
      monthlyRevenueBars: [
        { month: "Jul", amountK: 31, filings: 42 },
        { month: "Aug", amountK: 33, filings: 46 },
        { month: "Sep", amountK: 34, filings: 51 },
        { month: "Oct", amountK: 36, filings: 58 },
        { month: "Nov", amountK: 37, filings: 63 },
        { month: "Dec", amountK: 38.5, filings: 69 },
      ],
      clients: [
        {
          id: "c-1",
          companyName: "Sterling Property Holdings Ltd",
          contactName: "A. Rahman",
          entityType: "Property SPV",
          nextObligation: "Q4 MTD VAT Return",
          dueDate: "07 Feb 2027",
          retainerMonthly: 325,
          readinessPct: 85,
          status: "VAT Due",
          lastChased: "2 days ago",
          assignedLead: lead,
        },
        {
          id: "c-2",
          companyName: "Kensington Digital Consulting Ltd",
          contactName: "D. Patel",
          entityType: "Limited Company",
          nextObligation: "CT600 & Statutory Accounts",
          dueDate: "31 Mar 2027",
          retainerMonthly: 295,
          readinessPct: 100,
          status: "Ready to File",
          lastChased: "Not required",
          assignedLead: second,
        },
        {
          id: "c-3",
          companyName: "Thames Valley Logistics Ltd",
          contactName: "M. Hassan",
          entityType: "Limited Company",
          nextObligation: "Q4 VAT + RTI Payroll",
          dueDate: "07 Feb 2027",
          retainerMonthly: 450,
          readinessPct: 45,
          status: "Action Needed",
          lastChased: "4 days ago",
          assignedLead: lead,
        },
        {
          id: "c-4",
          companyName: "Greenwich Buy-to-Let Portfolio",
          contactName: "S. Chowdhury",
          entityType: "Sole Trader",
          nextObligation: "SA100 Self Assessment",
          dueDate: "31 Jan 2027",
          retainerMonthly: 165,
          readinessPct: 60,
          status: "Action Needed",
          lastChased: "Yesterday",
          assignedLead: second,
        },
        {
          id: "c-5",
          companyName: "Aldgate Medical Locums Ltd",
          contactName: "Dr. F. Malik",
          entityType: "Limited Company",
          nextObligation: "CT600 Marginal Relief Pack",
          dueDate: "28 Feb 2027",
          retainerMonthly: 260,
          readinessPct: 92,
          status: "CT600 Due",
          lastChased: "5 days ago",
          assignedLead: lead,
        },
        {
          id: "c-6",
          companyName: "Bayswater Hospitality Group Ltd",
          contactName: "K. Hussain",
          entityType: "Partnership",
          nextObligation: "Monthly RTI Payroll (14 Staff)",
          dueDate: "28 Dec 2026",
          retainerMonthly: 520,
          readinessPct: 100,
          status: "Filed",
          lastChased: "Completed",
          assignedLead: second,
        },
      ],
      approvals: [
        {
          id: "a-1",
          clientName: "Kensington Digital Consulting Ltd",
          filingType: "Corporation Tax CT600 & FRS 105 Accounts",
          period: "FY Ended 30 Jun 2026",
          taxLiability: "£18,420",
          preparedBy: second,
          dueDate: "31 Mar 2027",
          status: "Ready for Partner Review",
        },
        {
          id: "a-2",
          clientName: "Sterling Property Holdings Ltd",
          filingType: "Quarterly MTD VAT Return (Box 1 to 9)",
          period: "Q4 Oct to Dec 2026",
          taxLiability: "£4,860",
          preparedBy: second,
          dueDate: "07 Feb 2027",
          status: "Ready for Partner Review",
        },
        {
          id: "a-3",
          clientName: "Aldgate Medical Locums Ltd",
          filingType: "Director SA100 & Dividend Schedule",
          period: "2025/26 Tax Year",
          taxLiability: "£6,210",
          preparedBy: lead,
          dueDate: "31 Jan 2027",
          status: "Submitted to HMRC",
          reference: "HMRC-IR-904821",
        },
      ],
      leads: [
        {
          id: "l-1",
          name: "Tariq Mahmood",
          company: "Lewisham Developments SPV Ltd",
          source: "UK Tax Estimator",
          serviceInterest: "Limited Companies & Property SPV",
          estAnnualFee: "£3,900/yr",
          submittedAt: "18 mins ago",
          status: "New Lead",
        },
        {
          id: "l-2",
          name: "Priya Nair",
          company: "Canary Wharf IT Advisory Ltd",
          source: "60-Second Enquiry",
          serviceInterest: "Tax Planning & Director Payroll",
          estAnnualFee: "£2,850/yr",
          submittedAt: "2 hours ago",
          status: "New Lead",
        },
        {
          id: "l-3",
          name: "James Gallagher",
          company: "South East Electrical Contractors",
          source: "WhatsApp Desk",
          serviceInterest: "VAT, CIS & Bookkeeping",
          estAnnualFee: "£4,200/yr",
          submittedAt: "Yesterday",
          status: "Contacted",
        },
      ],
      automations: [
        {
          id: "r-1",
          title: "Quarterly MTD VAT Document Chaser (30 / 14 / 7 Days)",
          channel: "WhatsApp + Email",
          trigger: "Fires automatically when VAT readiness is below 100%",
          active: true,
          runsThisMonth: 19,
        },
        {
          id: "r-2",
          title: "CT600 Year-End Pack & Bank Statement Request",
          channel: "Portal + WhatsApp",
          trigger: "Fires 15 days after company financial year-end",
          active: true,
          runsThisMonth: 11,
        },
        {
          id: "r-3",
          title: "Section 455 Director's Loan Account Guard Alert",
          channel: "Email",
          trigger: "Flags overdrawn DLA balances 60 days before 9-month cutoff",
          active: true,
          runsThisMonth: 4,
        },
        {
          id: "r-4",
          title: "Self Assessment 31 January Early-Bird Reminder",
          channel: "WhatsApp + Email",
          trigger: "Scheduled monthly from October to January",
          active: true,
          runsThisMonth: 28,
        },
      ],
      clientOverview: {
        nextPaymentAmount: "£4,860",
        nextPaymentLabel: "Q4 MTD VAT Return",
        nextPaymentDate: "07 Feb 2027",
        taxSavedYtd: "£8,420",
        dlaBalance: "+£4,150 (In Credit)",
        dlaStatus: "Compliant · Zero Section 455 Exposure",
        salaryYtd: 12570,
        dividendYtd: 37700,
        corpTaxProvision: "£22,600",
      },
      clientFilings: [
        {
          id: "cf-1",
          title: "Quarterly MTD VAT Return (Box 1 to 9)",
          period: "01 Oct 2026 to 31 Dec 2026",
          dueDate: "07 Feb 2027",
          amount: "£4,860 payable",
          detail: "Digital links verified via Open Banking. Ready for director e-signature.",
          status: "Awaiting Client E-Sign",
        },
        {
          id: "cf-2",
          title: "Corporation Tax CT600 & Statutory Accounts",
          period: "Year Ended 30 Jun 2026",
          dueDate: "31 Mar 2027",
          amount: "£22,600 estimated",
          detail: "FRS 105 micro-entity accounts and marginal relief schedule prepared.",
          status: "Awaiting Client E-Sign",
        },
        {
          id: "cf-3",
          title: "Director Self Assessment SA100",
          period: "2025/26 Tax Year",
          dueDate: "31 Jan 2027",
          amount: "£3,140",
          detail: "Filed electronically with HMRC. Receipt logged in document vault.",
          status: "Filed with HMRC",
        },
      ],
      clientDocs: [
        {
          id: "d-1",
          name: "Barclays Business Open Banking Sync (Q4).csv",
          category: "Bank Feeds",
          uploadedAt: "14 Dec 2026",
          size: "412 KB",
          verified: true,
        },
        {
          id: "d-2",
          name: "Q4 Supplier Invoices & VAT Receipts Bundle.pdf",
          category: "VAT Receipts",
          uploadedAt: "15 Dec 2026",
          size: "2.4 MB",
          verified: true,
        },
        {
          id: "d-3",
          name: "Greenwich SPV AST Tenancy & Mortgage Statements.pdf",
          category: "Property SPV",
          uploadedAt: "10 Dec 2026",
          size: "1.8 MB",
          verified: true,
        },
        {
          id: "d-4",
          name: "Signed Board Minutes & Interim Dividend Voucher.pdf",
          category: "Statutory",
          uploadedAt: "Pending upload",
          size: "Awaiting file",
          verified: false,
        },
      ],
      messages: [
        {
          id: "m-1",
          sender: "adviser",
          authorName: lead,
          role: leadRole,
          body: "Good morning. Your Q4 VAT reconciliation is complete and Box 1 to 9 figures are ready for your e-signature in the Approvals tab. Let me know if you want to review the allowable property refurbishment expenses before submission.",
          timestamp: "Today, 09:15",
        },
        {
          id: "m-2",
          sender: "client",
          authorName: "A. Rahman",
          role: "Director",
          body: "Thanks Zeeshan. I will review the VAT return shortly and upload the signed interim dividend voucher today.",
          timestamp: "Today, 09:42",
        },
      ],
    },
    mortgage_finance: {
      practiceTitle: `${prospect.shortName} Broker OS`,
      clientCompany: "Kensington Residential Remortgage",
      clientDirector: "R. Sterling (Applicant)",
      clientReference: "BRK-4012-DIP",
      leadAdviserName: lead,
      leadAdviserRole: leadRole,
      secondAdviserName: second,
      kpis: {
        activeClients: 96,
        monthlyRetainers: "£44,200",
        filingsDue30d: 18,
        automatedChasers: 29,
      },
      monthlyRevenueBars: [
        { month: "Jul", amountK: 34, filings: 14 },
        { month: "Aug", amountK: 36, filings: 16 },
        { month: "Sep", amountK: 39, filings: 19 },
        { month: "Oct", amountK: 41, filings: 21 },
        { month: "Nov", amountK: 42.5, filings: 23 },
        { month: "Dec", amountK: 44.2, filings: 25 },
      ],
      clients: [
        {
          id: "mc-1",
          companyName: "R. Sterling (5-Yr Fixed Remortgage)",
          contactName: "R. Sterling",
          entityType: "Limited Company",
          nextObligation: "Lender Valuation & SA302 Pack",
          dueDate: "24 Dec 2026",
          retainerMonthly: 995,
          readinessPct: 80,
          status: "VAT Due",
          lastChased: "1 day ago",
          assignedLead: lead,
        },
        {
          id: "mc-2",
          companyName: "Oakwood BTL Portfolio SPV Ltd",
          contactName: "H. Davies",
          entityType: "Property SPV",
          nextObligation: "Formal Mortgage Offer Sign-Off",
          dueDate: "15 Jan 2027",
          retainerMonthly: 1495,
          readinessPct: 100,
          status: "Ready to File",
          lastChased: "Completed",
          assignedLead: second,
        },
      ],
      approvals: [
        {
          id: "ma-1",
          clientName: "Oakwood BTL Portfolio SPV Ltd",
          filingType: "5-Year Fixed Rate Switch (4.49% Panel Lender)",
          period: "£620,000 Facility",
          taxLiability: "£2,410/mo",
          preparedBy: lead,
          dueDate: "15 Jan 2027",
          status: "Ready for Partner Review",
        },
      ],
      leads: [
        {
          id: "ml-1",
          name: "Claire Bennett",
          company: "Surrey Residential Purchase",
          source: "UK Tax Estimator",
          serviceInterest: "Director Income Borrowing Assessment",
          estAnnualFee: "£1,250",
          submittedAt: "35 mins ago",
          status: "New Lead",
        },
      ],
      automations: [
        {
          id: "mr-1",
          title: "180-Day Fixed-Rate Expiry Re-Lock Radar",
          channel: "WhatsApp + Email",
          trigger: "Alerts borrowers 6 months before SVR reversion",
          active: true,
          runsThisMonth: 16,
        },
      ],
      clientOverview: {
        nextPaymentAmount: "£2,180",
        nextPaymentLabel: "Illustrative Monthly Repayment",
        nextPaymentDate: "01 Feb 2027",
        taxSavedYtd: "£4,680",
        dlaBalance: "75% LTV",
        dlaStatus: "Decision in Principle Approved",
        salaryYtd: 48000,
        dividendYtd: 62000,
        corpTaxProvision: "4.38% Fixed",
      },
      clientFilings: [
        {
          id: "mcf-1",
          title: "Decision in Principle & Lender Illustration",
          period: "5-Year Fixed Rate",
          dueDate: "24 Dec 2026",
          amount: "£450,000 facility",
          detail: "Soft-footprint DIP approved. Ready for borrower authority to proceed.",
          status: "Awaiting Client E-Sign",
        },
      ],
      clientDocs: [
        {
          id: "md-1",
          name: "SA302 & Tax Year Overviews (2 Years).pdf",
          category: "Statutory",
          uploadedAt: "15 Dec 2026",
          size: "1.1 MB",
          verified: true,
        },
        {
          id: "md-2",
          name: "3 Months Personal & Business Bank Statements.pdf",
          category: "Bank Feeds",
          uploadedAt: "16 Dec 2026",
          size: "3.2 MB",
          verified: true,
        },
      ],
      messages: [
        {
          id: "mm-1",
          sender: "adviser",
          authorName: lead,
          role: leadRole,
          body: "Your DIP illustration is live in the Approvals tab. Once signed, we will lock the 4.38% rate immediately and continue monitoring for any rate drops before completion.",
          timestamp: "Today, 10:05",
        },
      ],
    },
    wealth_ifa: {
      practiceTitle: `${prospect.shortName} Wealth OS`,
      clientCompany: "Hargreaves Family Private Portfolio",
      clientDirector: "E. Hargreaves (Client)",
      clientReference: "WLT-8831-IFA",
      leadAdviserName: lead,
      leadAdviserRole: leadRole,
      secondAdviserName: second,
      kpis: {
        activeClients: 142,
        monthlyRetainers: "£62,800",
        filingsDue30d: 19,
        automatedChasers: 24,
      },
      monthlyRevenueBars: [
        { month: "Jul", amountK: 54, filings: 18 },
        { month: "Aug", amountK: 56, filings: 19 },
        { month: "Sep", amountK: 58, filings: 22 },
        { month: "Oct", amountK: 60, filings: 24 },
        { month: "Nov", amountK: 61, filings: 26 },
        { month: "Dec", amountK: 62.8, filings: 29 },
      ],
      clients: [
        {
          id: "wc-1",
          companyName: "Hargreaves Family Portfolio",
          contactName: "E. Hargreaves",
          entityType: "Limited Company",
          nextObligation: "Pre-5 April ISA & Pension Sweep",
          dueDate: "05 Apr 2027",
          retainerMonthly: 650,
          readinessPct: 88,
          status: "Ready to File",
          lastChased: "3 days ago",
          assignedLead: lead,
        },
      ],
      approvals: [
        {
          id: "wa-1",
          clientName: "Hargreaves Family Portfolio",
          filingType: "Annual Suitability & Bed-and-ISA Instruction",
          period: "2026/27 Tax Year",
          taxLiability: "£20,000 ISA",
          preparedBy: lead,
          dueDate: "05 Apr 2027",
          status: "Ready for Partner Review",
        },
      ],
      leads: [
        {
          id: "wl-1",
          name: "Dr. Alistair Reed",
          company: "Private Pension Consolidation",
          source: "UK Tax Estimator",
          serviceInterest: "SIPP & IHT Planning",
          estAnnualFee: "£4,800/yr",
          submittedAt: "1 hour ago",
          status: "New Lead",
        },
      ],
      automations: [
        {
          id: "wr-1",
          title: "Pre-5 April ISA & Pension Carry-Forward Radar",
          channel: "WhatsApp + Email",
          trigger: "Flags unused allowances 90 and 30 days before tax year end",
          active: true,
          runsThisMonth: 22,
        },
      ],
      clientOverview: {
        nextPaymentAmount: "£6,000",
        nextPaymentLabel: "Remaining ISA Allowance",
        nextPaymentDate: "05 Apr 2027",
        taxSavedYtd: "£14,900",
        dlaBalance: "£840,000 AUM",
        dlaStatus: "Risk Profile Aligned (Balanced Growth)",
        salaryYtd: 40000,
        dividendYtd: 20000,
        corpTaxProvision: "£60,000 Cap",
      },
      clientFilings: [
        {
          id: "wcf-1",
          title: "Annual Suitability Report & Rebalance Instruction",
          period: "2026/27 Tax Year",
          dueDate: "05 Apr 2027",
          amount: "£20,000 ISA Sweep",
          detail: "Full fee disclosure and tax-wrapper allocation prepared for e-signature.",
          status: "Awaiting Client E-Sign",
        },
      ],
      clientDocs: [
        {
          id: "wd-1",
          name: "Annual Suitability & Fee Transparency Pack.pdf",
          category: "Statutory",
          uploadedAt: "12 Dec 2026",
          size: "1.9 MB",
          verified: true,
        },
      ],
      messages: [
        {
          id: "wm-1",
          sender: "adviser",
          authorName: lead,
          role: leadRole,
          body: "Your 2026/27 ISA and pension carry-forward illustration is ready to sign in Approvals so we can complete the sweep well ahead of 5 April.",
          timestamp: "Today, 11:10",
        },
      ],
    },
    property_estate: {
      practiceTitle: `${prospect.shortName} Property OS`,
      clientCompany: "Canary Wharf Residential Portfolio",
      clientDirector: "N. Malik (Landlord)",
      clientReference: "EST-1042-LET",
      leadAdviserName: lead,
      leadAdviserRole: leadRole,
      secondAdviserName: second,
      kpis: {
        activeClients: 112,
        monthlyRetainers: "£29,600",
        filingsDue30d: 14,
        automatedChasers: 19,
      },
      monthlyRevenueBars: [
        { month: "Jul", amountK: 24, filings: 12 },
        { month: "Aug", amountK: 25, filings: 14 },
        { month: "Sep", amountK: 26, filings: 15 },
        { month: "Oct", amountK: 27, filings: 16 },
        { month: "Nov", amountK: 28.4, filings: 18 },
        { month: "Dec", amountK: 29.6, filings: 19 },
      ],
      clients: [],
      approvals: [],
      leads: [],
      automations: [],
      clientOverview: {
        nextPaymentAmount: "£3,400",
        nextPaymentLabel: "Monthly Rent Roll",
        nextPaymentDate: "01 Jan 2027",
        taxSavedYtd: "£2,100",
        dlaBalance: "100% Compliant",
        dlaStatus: "CP12, EICR & EPC Verified",
        salaryYtd: 24000,
        dividendYtd: 12000,
        corpTaxProvision: "EPC C",
      },
      clientFilings: [],
      clientDocs: [],
      messages: [],
    },
    probate_legal_insurance: {
      practiceTitle: `${prospect.shortName} Matter OS`,
      clientCompany: "Estate of M. Whitfield",
      clientDirector: "J. Whitfield (Executor)",
      clientReference: "PRB-5021-HMCTS",
      leadAdviserName: lead,
      leadAdviserRole: leadRole,
      secondAdviserName: second,
      kpis: {
        activeClients: 64,
        monthlyRetainers: "£31,200",
        filingsDue30d: 11,
        automatedChasers: 12,
      },
      monthlyRevenueBars: [
        { month: "Jul", amountK: 26, filings: 9 },
        { month: "Aug", amountK: 27, filings: 10 },
        { month: "Sep", amountK: 28, filings: 10 },
        { month: "Oct", amountK: 29, filings: 11 },
        { month: "Nov", amountK: 30, filings: 12 },
        { month: "Dec", amountK: 31.2, filings: 14 },
      ],
      clients: [],
      approvals: [],
      leads: [],
      automations: [],
      clientOverview: {
        nextPaymentAmount: "Stage 2/4",
        nextPaymentLabel: "IHT400 Preparation",
        nextPaymentDate: "15 Jan 2027",
        taxSavedYtd: "£0",
        dlaBalance: "On Track",
        dlaStatus: "HMCTS Submission Queued",
        salaryYtd: 0,
        dividendYtd: 0,
        corpTaxProvision: "Verified",
      },
      clientFilings: [],
      clientDocs: [],
      messages: [],
    },
  };

  return byVertical[prospect.vertical];
}
