"use client";

import { useState } from "react";
import * as Tabs from "@radix-ui/react-tabs";
import { motion } from "framer-motion";
import {
  Check,
  CheckCircle2,
  Clock,
  FileText,
  FolderCheck,
  Lock,
  ShieldCheck,
} from "lucide-react";
import type { ProspectPrototypeConfig, WealthVertical } from "@/types/prototype";
import { BorderBeam } from "@/components/ui/BorderBeam";

interface RadarItem {
  title: string;
  due: string;
  status: string;
  detail: string;
  automated: boolean;
}

interface VaultDoc {
  id: string;
  label: string;
  meta: string;
  defaultChecked: boolean;
}

interface ComplianceCheck {
  label: string;
  value: string;
  status: "Healthy" | "Verified" | "Active";
  note: string;
}

interface VerticalPortalContent {
  consoleBadge: string;
  tabLabels: [string, string, string];
  radarItems: RadarItem[];
  vaultDocs: VaultDoc[];
  complianceChecks: ComplianceCheck[];
  complianceBanner: string;
}

const PORTAL_BY_VERTICAL: Record<WealthVertical, VerticalPortalContent> = {
  accountancy: {
    consoleBadge: "Client Practice OS Preview",
    tabLabels: [
      "HMRC Deadline Radar",
      "Client Document Vault",
      "DLA & Compliance Guard",
    ],
    radarItems: [
      {
        title: "Quarterly MTD VAT Return (Box 1 to 9)",
        due: "Due 07 Feb",
        status: "Ready for Approval",
        detail: "Digital links verified via cloud ledger · Automated client chasing active",
        automated: true,
      },
      {
        title: "Corporation Tax CT600 & Statutory Accounts",
        due: "Due 31 Mar",
        status: "Draft Prepared",
        detail: "Marginal relief review applied · Companies House IXBRL queued",
        automated: true,
      },
      {
        title: "Self Assessment SA100 (Director Personal Tax)",
        due: "Due 31 Jan",
        status: "Filed with HMRC",
        detail: "HMRC receipt logged · Payment on account schedule issued",
        automated: true,
      },
      {
        title: "Monthly RTI Payroll & Director Payslips",
        due: "Monthly 28th",
        status: "Automated",
        detail: "FPS submission confirmed · Employer NI allowance active",
        automated: true,
      },
    ],
    vaultDocs: [
      {
        id: "bank-feeds",
        label: "Business Bank Feeds (Open Banking Reconciled)",
        meta: "Q4 Statement Sync",
        defaultChecked: true,
      },
      {
        id: "supplier-pdfs",
        label: "Supplier Invoices & VAT Receipts (PDF Upload)",
        meta: "18 items matched",
        defaultChecked: true,
      },
      {
        id: "ast-agreements",
        label: "Buy-to-Let AST Tenancy & Mortgage Statements",
        meta: "SPV Portfolio File",
        defaultChecked: true,
      },
      {
        id: "dividend-vouchers",
        label: "Signed Board Minutes & Dividend Vouchers",
        meta: "Director Remuneration",
        defaultChecked: false,
      },
    ],
    complianceChecks: [
      {
        label: "Double-Entry Trial Balance Check",
        value: "DR £284,620 = CR £284,620",
        status: "Verified",
        note: "Zero suspense balances or unallocated bank entries.",
      },
      {
        label: "Section 455 CTA 2010 Director's Loan Guard",
        value: "In Credit (+£4,150)",
        status: "Healthy",
        note: "No overdrawn DLA exposure approaching the 9-month post year-end window.",
      },
      {
        label: "FRS 105 / CT600 Filing Pack Status",
        value: "HMRC Schema Valid",
        status: "Active",
        note: "Digital signature ready for director approval inside the client portal.",
      },
    ],
    complianceBanner:
      "Every client receives automated WhatsApp and email document reminders ahead of HMRC cutoffs.",
  },
  mortgage_finance: {
    consoleBadge: "Borrower Application Portal Preview",
    tabLabels: [
      "Live Lender Tracker",
      "DIP Document Checklist",
      "Rate-Expiry Alert Radar",
    ],
    radarItems: [
      {
        title: "Decision in Principle (DIP) Certificate",
        due: "Issued Today",
        status: "Approved",
        detail: "Soft footprint confirmed · Valid 90 days across selected panel lender",
        automated: true,
      },
      {
        title: "Underwriter Valuation & Income Verification",
        due: "Est. 4 Working Days",
        status: "In Progress",
        detail: "SA302 and company accounts packaged directly for senior underwriter",
        automated: true,
      },
      {
        title: "Mortgage Offer & Solicitor Instruction",
        due: "Next Milestone",
        status: "Queued",
        detail: "Automated rate-drop check runs weekly until legal completion",
        automated: true,
      },
    ],
    vaultDocs: [
      {
        id: "id-aml",
        label: "Passport & Proof of Address (Digital AML)",
        meta: "Verified",
        defaultChecked: true,
      },
      {
        id: "sa302",
        label: "Last 2 Years SA302 & Tax Year Overviews",
        meta: "HMRC PDF",
        defaultChecked: true,
      },
      {
        id: "bank-3m",
        label: "3 Months Personal & Business Bank Statements",
        meta: "Open Banking",
        defaultChecked: true,
      },
      {
        id: "deposit-proof",
        label: "Source of Deposit / Equity Evidence",
        meta: "Pending Upload",
        defaultChecked: false,
      },
    ],
    complianceChecks: [
      {
        label: "Active Fixed-Rate Expiry Radar",
        value: "6-Month Re-Lock Window",
        status: "Active",
        note: "Automatic alert triggered 180 days before SVR reversion.",
      },
      {
        label: "Rate-Drop Protection Check",
        value: "Monitoring 90+ Lenders",
        status: "Healthy",
        note: "Switches your offer downward if lender reprices prior to completion.",
      },
    ],
    complianceBanner:
      "Borrowers never chase underwriters manually; every lender update posts live to one timeline.",
  },
  wealth_ifa: {
    consoleBadge: "Private Client Wealth Vault Preview",
    tabLabels: [
      "Allowance Radar",
      "Fact-Find & Suitability Vault",
      "Annual Review Schedule",
    ],
    radarItems: [
      {
        title: "UK ISA Allowance (£20,000 Tax Year)",
        due: "Cutoff 05 Apr",
        status: "£14,000 Utilised",
        detail: "£6,000 remaining room flagged ahead of tax year end",
        automated: true,
      },
      {
        title: "Annual Pension Allowance (£60,000 + Carry Forward)",
        due: "Cutoff 05 Apr",
        status: "Review Open",
        detail: "Employer contribution room modelled alongside company year-end",
        automated: true,
      },
      {
        title: "Capital Gains Tax Annual Exemption",
        due: "Active Monitoring",
        status: "Protected",
        detail: "Bed & ISA harvest scheduled to minimise taxable gains",
        automated: true,
      },
    ],
    vaultDocs: [
      {
        id: "fact-find",
        label: "Digital Client Fact-Find & Risk Profile",
        meta: "Completed",
        defaultChecked: true,
      },
      {
        id: "pension-loa",
        label: "Legacy Pension Letters of Authority",
        meta: "3 Providers",
        defaultChecked: true,
      },
      {
        id: "expression-wish",
        label: "Signed Expression of Wish & Beneficiary Forms",
        meta: "Estate File",
        defaultChecked: false,
      },
    ],
    complianceChecks: [
      {
        label: "Annual Suitability Review",
        value: "Scheduled Q1",
        status: "Active",
        note: "Portfolio drift and risk alignment audited annually.",
      },
      {
        label: "Fee & Wrapper Transparency",
        value: "Disclosed Upfront",
        status: "Verified",
        note: "Full breakdown of adviser, platform, and OCF charges in one report.",
      },
    ],
    complianceBanner:
      "Automated pre-5 April allowance alerts ensure tax-free wrappers never go unused.",
  },
  property_estate: {
    consoleBadge: "Landlord & Seller Portal Preview",
    tabLabels: [
      "Compliance Radar",
      "Property Document Vault",
      "Instruction & Offer Tracker",
    ],
    radarItems: [
      {
        title: "Annual Gas Safety Certificate (CP12)",
        due: "Due in 42 Days",
        status: "Engineer Booked",
        detail: "Tenant notified automatically · Certificate auto-archived",
        automated: true,
      },
      {
        title: "EICR Electrical & EPC Rating Compliance",
        due: "Valid to 2029",
        status: "Compliant (EPC C)",
        detail: "Meets current UK private rented sector standards",
        automated: true,
      },
    ],
    vaultDocs: [
      {
        id: "ast",
        label: "Executed Assured Shorthold Tenancy (AST)",
        meta: "Signed",
        defaultChecked: true,
      },
      {
        id: "deposit",
        label: "DPS / TDS Deposit Protection Certificate",
        meta: "Logged",
        defaultChecked: true,
      },
      {
        id: "inventory",
        label: "Check-In Photographic Inventory Report",
        meta: "Pending Sign-Off",
        defaultChecked: false,
      },
    ],
    complianceChecks: [
      {
        label: "Viewing & Offer Feed",
        value: "Live Portal Updates",
        status: "Active",
        note: "Instant feedback after every viewing with verified buyer funding status.",
      },
    ],
    complianceBanner:
      "Automated compliance reminders protect landlords from costly Section 21 or licensing gaps.",
  },
  probate_legal_insurance: {
    consoleBadge: "Client Matter Portal Preview",
    tabLabels: [
      "Matter Milestone Tracker",
      "ID/AML & Document Vault",
      "Partner Review Queue",
    ],
    radarItems: [
      {
        title: "Asset Valuation & IHT400 / IHT205 Preparation",
        due: "Stage 2 of 4",
        status: "In Progress",
        detail: "Bank, pension, and property schedules collated cleanly",
        automated: true,
      },
      {
        title: "HMCTS Grant of Probate Submission",
        due: "Next Milestone",
        status: "Ready",
        detail: "Direct probate registry tracking with weekly family updates",
        automated: true,
      },
    ],
    vaultDocs: [
      {
        id: "will",
        label: "Original Will & Death Certificate Copy",
        meta: "Verified",
        defaultChecked: true,
      },
      {
        id: "exec-id",
        label: "Executor ID & AML Verification",
        meta: "Completed",
        defaultChecked: true,
      },
      {
        id: "asset-list",
        label: "Estate Asset & Liability Schedule",
        meta: "In Review",
        defaultChecked: false,
      },
    ],
    complianceChecks: [
      {
        label: "Dedicated Partner Callback Queue",
        value: "Same-Day Response",
        status: "Active",
        note: "Direct access to your named solicitor without reception bottlenecks.",
      },
    ],
    complianceBanner:
      "Clear milestone visibility removes uncertainty for executors and families throughout probate.",
  },
};

export function ClientOsPreview({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const portal = PORTAL_BY_VERTICAL[prospect.vertical];
  const [activeTab, setActiveTab] = useState<"radar" | "vault" | "guard">(
    "radar"
  );
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>(() =>
    Object.fromEntries(
      portal.vaultDocs.map((doc) => [doc.id, doc.defaultChecked])
    )
  );

  const completedCount = portal.vaultDocs.filter(
    (doc) => checkedDocs[doc.id]
  ).length;
  const readinessPct = Math.round(
    (completedCount / portal.vaultDocs.length) * 100
  );

  const toggleDoc = (id: string) => {
    setCheckedDocs((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <section
      id="client-os"
      className="scroll-mt-20 py-12 sm:py-16 lg:py-20 border-t border-white/[0.06]"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8 sm:mb-10">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)] mb-2.5">
              {portal.consoleBadge}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl lg:text-5xl font-medium tracking-tight text-zinc-50 leading-[1.1] text-balance">
              A Branded Client Portal Built Around {prospect.shortName}.
            </h2>
            <p className="mt-4 text-base text-zinc-300 leading-relaxed">
              Explore the interactive workspace below to see how clients track
              statutory deadlines, upload records securely, and stay compliant
              without chasing over email.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 rounded-full border border-white/[0.1] bg-[#0F1218] px-4 py-2 text-xs text-zinc-200 self-start lg:self-end">
            <Lock className="h-3.5 w-3.5 text-[var(--accent)]" />
            <span>Client Workspace Preview</span>
          </div>
        </div>

        <div className="relative rounded-3xl border border-white/[0.1] bg-[#0B0E13] p-4 sm:p-7 lg:p-8 shadow-2xl">
          <BorderBeam accentHex={prospect.theme.accentHex} />

          {/* Console Header Bar */}
          <div className="relative z-10 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-white/[0.08] pb-5 mb-6">
            <div className="flex items-center gap-3">
              {prospect.logoPath ? (
                <div className="h-9 w-9 shrink-0 rounded-xl border border-white/[0.1] bg-[#07080A] p-1 flex items-center justify-center">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={prospect.logoPath}
                    alt={`${prospect.firmName} crest`}
                    className="h-full w-full object-contain"
                  />
                </div>
              ) : (
                <div className="h-9 w-9 shrink-0 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 flex items-center justify-center text-xs font-semibold text-[var(--accent-soft)]">
                  {prospect.monogram}
                </div>
              )}
              <div>
                <p className="text-sm font-semibold text-zinc-100">
                  {prospect.firmName} · Client Workspace
                </p>
                <p className="text-xs text-zinc-400">
                  Client Portal Preview · {prospect.locationShort}
                </p>
              </div>
            </div>
            <div className="inline-flex items-center gap-2 rounded-lg bg-emerald-500/10 border border-emerald-500/25 px-3 py-1.5 text-xs font-medium text-emerald-300 self-start sm:self-auto">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              <span>Automated Client Chasing Active</span>
            </div>
          </div>

          <Tabs.Root
            value={activeTab}
            onValueChange={(val) =>
              setActiveTab(val as "radar" | "vault" | "guard")
            }
            className="relative z-10"
          >
            <Tabs.List
              aria-label="Client portal modules"
              className="grid grid-cols-1 sm:grid-cols-3 gap-2 rounded-xl bg-[#07090C] p-1.5 border border-white/[0.06] mb-6"
            >
              {(
                [
                  { id: "radar", label: portal.tabLabels[0], Icon: Clock },
                  { id: "vault", label: portal.tabLabels[1], Icon: FolderCheck },
                  { id: "guard", label: portal.tabLabels[2], Icon: ShieldCheck },
                ] as const
              ).map(({ id, label, Icon }) => {
                const active = activeTab === id;
                return (
                  <Tabs.Trigger
                    key={id}
                    value={id}
                    className="relative min-h-[44px] inline-flex items-center justify-center gap-2 rounded-lg px-3.5 py-2.5 text-sm font-medium transition-colors cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
                  >
                    {active ? (
                      <motion.span
                        layoutId="portal-tab-pill"
                        transition={{
                          type: "spring",
                          stiffness: 380,
                          damping: 32,
                        }}
                        className="absolute inset-0 rounded-lg bg-[var(--accent)]/15 border border-[var(--accent)]/40"
                      />
                    ) : null}
                    <Icon
                      className={`relative z-10 h-4 w-4 ${
                        active ? "text-[var(--accent)]" : "text-zinc-500"
                      }`}
                    />
                    <span
                      className={`relative z-10 ${
                        active ? "text-[var(--accent-soft)]" : "text-zinc-400"
                      }`}
                    >
                      {label}
                    </span>
                  </Tabs.Trigger>
                );
              })}
            </Tabs.List>

            <Tabs.Content value="radar" className="outline-none space-y-3">
              {portal.radarItems.map((item) => (
                <div
                  key={item.title}
                  className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-white/[0.07] bg-[#10141B] p-4 sm:p-5"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <h3 className="text-sm sm:text-base font-semibold text-zinc-100">
                        {item.title}
                      </h3>
                      <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-zinc-300 tabular-nums">
                        {item.due}
                      </span>
                    </div>
                    <p className="text-xs sm:text-sm text-zinc-400">
                      {item.detail}
                    </p>
                  </div>
                  <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-300 shrink-0 self-start sm:self-center">
                    <CheckCircle2 className="h-3.5 w-3.5" />
                    {item.status}
                  </span>
                </div>
              ))}
            </Tabs.Content>

            <Tabs.Content value="vault" className="outline-none space-y-5">
              <div className="rounded-2xl border border-white/[0.07] bg-[#10141B] p-4 sm:p-5">
                <div className="flex items-center justify-between gap-4 mb-2.5">
                  <span className="text-sm font-medium text-zinc-200">
                    Filing Readiness Progress
                  </span>
                  <span className="text-sm font-semibold text-[var(--accent)] tabular-nums">
                    {readinessPct}% ({completedCount}/{portal.vaultDocs.length})
                  </span>
                </div>
                <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                    style={{ width: `${readinessPct}%` }}
                  />
                </div>
                <p className="mt-2.5 text-xs text-zinc-300">
                  Select documents below to preview live filing readiness.
                </p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                {portal.vaultDocs.map((doc) => {
                  const isChecked = !!checkedDocs[doc.id];
                  return (
                    <button
                      key={doc.id}
                      type="button"
                      onClick={() => toggleDoc(doc.id)}
                      className={`min-h-[60px] flex items-center justify-between gap-3 rounded-2xl border p-4 text-left transition-colors cursor-pointer ${
                        isChecked
                          ? "border-emerald-500/35 bg-emerald-500/[0.07]"
                          : "border-white/[0.08] bg-[#10141B] hover:border-white/[0.16]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <span
                          className={`h-6 w-6 rounded-md border flex items-center justify-center shrink-0 transition-colors ${
                            isChecked
                              ? "border-emerald-400 bg-emerald-500 text-[#07080A]"
                              : "border-zinc-600 bg-[#080A0E]"
                          }`}
                        >
                          {isChecked ? <Check className="h-3.5 w-3.5" /> : null}
                        </span>
                        <div className="min-w-0">
                          <p className="text-sm font-medium text-zinc-100 truncate">
                            {doc.label}
                          </p>
                          <p className="text-xs text-zinc-400">{doc.meta}</p>
                        </div>
                      </div>
                      <FileText className="h-4 w-4 text-zinc-500 shrink-0" />
                    </button>
                  );
                })}
              </div>
            </Tabs.Content>

            <Tabs.Content value="guard" className="outline-none space-y-3">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {portal.complianceChecks.map((check) => (
                  <div
                    key={check.label}
                    className="rounded-2xl border border-white/[0.08] bg-[#10141B] p-5 space-y-2.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-xs font-medium uppercase tracking-wider text-zinc-400">
                        {check.status}
                      </span>
                      <ShieldCheck className="h-4 w-4 text-[var(--accent)]" />
                    </div>
                    <h3 className="text-sm font-semibold text-zinc-100">
                      {check.label}
                    </h3>
                    <p className="text-base font-semibold text-[var(--accent-soft)] tabular-nums">
                      {check.value}
                    </p>
                    <p className="text-xs text-zinc-400 leading-relaxed">
                      {check.note}
                    </p>
                  </div>
                ))}
              </div>
            </Tabs.Content>
          </Tabs.Root>

          <p className="relative z-10 mt-6 border-t border-white/[0.07] pt-4 text-xs text-zinc-400">
            {portal.complianceBanner}
          </p>
        </div>
      </div>
    </section>
  );
}
