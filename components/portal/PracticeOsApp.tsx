"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowLeft,
  ArrowUpRight,
  Bell,
  Building2,
  Check,
  CheckCircle2,
  Clock,
  FileCheck2,
  FileText,
  FolderUp,
  Inbox,
  LayoutDashboard,
  Menu,
  MessageSquare,
  PenTool,
  Search,
  Send,
  ShieldCheck,
  SlidersHorizontal,
  TrendingUp,
  Upload,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { BrandMark } from "@/components/prototype/BrandMark";
import {
  buildPortalDataset,
  type AdviserMessage,
  type ApprovalQueueItem,
  type AutomationRuleItem,
  type ClientFilingItem,
  type ClientVaultDocument,
  type PracticeClientRow,
  type WebsiteLeadItem,
} from "@/components/portal/portal-data";

type RoleMode = "practice" | "client";
type PracticeTab = "overview" | "clients" | "approvals" | "leads" | "automations";
type ClientTab = "overview" | "filings" | "vault" | "tax" | "messages";

interface NotificationItem {
  id: string;
  title: string;
  time: string;
}

export function PracticeOsApp({
  prospect,
}: {
  prospect: ProspectPrototypeConfig;
}) {
  const initialData = useMemo(() => buildPortalDataset(prospect), [prospect]);

  const [role, setRole] = useState<RoleMode>("practice");
  const [practiceTab, setPracticeTab] = useState<PracticeTab>("overview");
  const [clientTab, setClientTab] = useState<ClientTab>("overview");
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  // Interactive Practice State
  const [clients, setClients] = useState<PracticeClientRow[]>(initialData.clients);
  const [clientFilter, setClientFilter] = useState<string>("All");
  const [clientSearch, setClientSearch] = useState("");
  const [approvals, setApprovals] = useState<ApprovalQueueItem[]>(
    initialData.approvals
  );
  const [leads, setLeads] = useState<WebsiteLeadItem[]>(initialData.leads);
  const [automations, setAutomations] = useState<AutomationRuleItem[]>(
    initialData.automations
  );
  const [chasersSent, setChasersSent] = useState(initialData.kpis.automatedChasers);

  // Interactive Client State
  const [clientFilings, setClientFilings] = useState<ClientFilingItem[]>(
    initialData.clientFilings
  );
  const [esignTarget, setEsignTarget] = useState<ClientFilingItem | null>(null);
  const [signerName, setSignerName] = useState(
    initialData.clientDirector.replace(/\s*\(.*?\)\s*/g, "")
  );
  const [clientDocs, setClientDocs] = useState<ClientVaultDocument[]>(
    initialData.clientDocs
  );
  const [docCategory, setDocCategory] = useState<string>("All");
  const [messages, setMessages] = useState<AdviserMessage[]>(initialData.messages);
  const [draftMessage, setDraftMessage] = useState("");

  // Notifications & Toast
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [notifications, setNotifications] = useState<NotificationItem[]>([
    {
      id: "n-1",
      title: "New UK Tax Estimator lead: Tariq Mahmood (Lewisham Developments SPV)",
      time: "18 mins ago",
    },
    {
      id: "n-2",
      title: "Kensington Digital Consulting Ltd CT600 ready for partner sign-off",
      time: "1 hour ago",
    },
    {
      id: "n-3",
      title: "Automated Q4 VAT WhatsApp chasers delivered to 6 clients",
      time: "Today, 08:30",
    },
  ]);
  const [toast, setToast] = useState<string | null>(null);

  const pushActivity = (message: string) => {
    setToast(message);
    setNotifications((prev) => [
      { id: `n-${Date.now()}`, title: message, time: "Just now" },
      ...prev.slice(0, 5),
    ]);
    setTimeout(() => {
      setToast((current) => (current === message ? null : current));
    }, 3600);
  };

  // Practice Actions
  const handleChaseClient = (clientId: string) => {
    const target = clients.find((c) => c.id === clientId);
    if (!target) return;
    setClients((prev) =>
      prev.map((row) =>
        row.id === clientId
          ? {
              ...row,
              lastChased: "Just now (WhatsApp)",
              readinessPct: Math.min(100, row.readinessPct + 10),
            }
          : row
      )
    );
    setChasersSent((n) => n + 1);
    pushActivity(`WhatsApp & email chaser sent to ${target.companyName}.`);
  };

  const handleApproveFiling = (approvalId: string) => {
    const target = approvals.find((a) => a.id === approvalId);
    if (!target) return;
    const refCode = `HMRC-IR-${Math.floor(410000 + Math.random() * 500000)}`;
    setApprovals((prev) =>
      prev.map((item) =>
        item.id === approvalId
          ? { ...item, status: "Submitted to HMRC", reference: refCode }
          : item
      )
    );
    pushActivity(
      `Approved & queued ${target.filingType} for ${target.clientName} (${refCode}).`
    );
  };

  const handleAdvanceLead = (leadId: string) => {
    const target = leads.find((l) => l.id === leadId);
    if (!target) return;
    const nextStatus =
      target.status === "New Lead" ? "Contacted" : "Converted";
    setLeads((prev) =>
      prev.map((item) =>
        item.id === leadId ? { ...item, status: nextStatus } : item
      )
    );
    pushActivity(
      nextStatus === "Contacted"
        ? `Marked ${target.name} (${target.company}) as Contacted.`
        : `Converted ${target.company} into active onboarding.`
    );
  };

  const handleToggleAutomation = (ruleId: string) => {
    setAutomations((prev) =>
      prev.map((r) => (r.id === ruleId ? { ...r, active: !r.active } : r))
    );
  };

  // Client Actions
  const handleConfirmEsign = () => {
    if (!esignTarget) return;
    setClientFilings((prev) =>
      prev.map((f) =>
        f.id === esignTarget.id ? { ...f, status: "Approved & Queued" } : f
      )
    );
    pushActivity(
      `E-signed ${esignTarget.title} as ${signerName || "Director"}. Queued for HMRC.`
    );
    setEsignTarget(null);
  };

  const handleSimulateUpload = () => {
    const pendingDoc = clientDocs.find((d) => !d.verified);
    if (pendingDoc) {
      setClientDocs((prev) =>
        prev.map((d) =>
          d.id === pendingDoc.id
            ? {
                ...d,
                verified: true,
                uploadedAt: "Uploaded just now",
                size: "640 KB",
              }
            : d
        )
      );
      pushActivity(`Uploaded & verified ${pendingDoc.name}.`);
      return;
    }

    const newDoc: ClientVaultDocument = {
      id: `d-${Date.now()}`,
      name: `Additional_Supporting_Schedule_${clientDocs.length + 1}.pdf`,
      category: "VAT Receipts",
      uploadedAt: "Uploaded just now",
      size: "520 KB",
      verified: true,
    };
    setClientDocs((prev) => [newDoc, ...prev]);
    pushActivity(`Uploaded ${newDoc.name} to encrypted vault.`);
  };

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draftMessage.trim();
    if (!trimmed) return;
    const newMsg: AdviserMessage = {
      id: `m-${Date.now()}`,
      sender: "client",
      authorName: initialData.clientDirector.replace(/\s*\(.*?\)\s*/g, ""),
      role: "Director",
      body: trimmed,
      timestamp: "Just now",
    };
    setMessages((prev) => [...prev, newMsg]);
    setDraftMessage("");
    pushActivity(`Message delivered to ${initialData.leadAdviserName}.`);
  };

  // Derived metrics
  const filteredClients = clients.filter((c) => {
    const matchesFilter = clientFilter === "All" || c.status === clientFilter;
    const q = clientSearch.trim().toLowerCase();
    const matchesQuery =
      !q ||
      c.companyName.toLowerCase().includes(q) ||
      c.contactName.toLowerCase().includes(q) ||
      c.nextObligation.toLowerCase().includes(q);
    return matchesFilter && matchesQuery;
  });

  const pendingApprovalsCount = approvals.filter(
    (a) => a.status === "Ready for Partner Review"
  ).length;
  const newLeadsCount = leads.filter((l) => l.status === "New Lead").length;
  const verifiedDocsCount = clientDocs.filter((d) => d.verified).length;
  const clientReadinessPct =
    clientDocs.length > 0
      ? Math.round((verifiedDocsCount / clientDocs.length) * 100)
      : 100;
  const filteredClientDocs =
    docCategory === "All"
      ? clientDocs
      : clientDocs.filter((d) => d.category === docCategory);

  const practiceNav: {
    id: PracticeTab;
    label: string;
    Icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "overview", label: "Practice Overview", Icon: LayoutDashboard },
    { id: "clients", label: "Clients & Compliance", Icon: Users, badge: clients.length },
    {
      id: "approvals",
      label: "Partner Sign-Off Queue",
      Icon: FileCheck2,
      badge: pendingApprovalsCount || undefined,
    },
    {
      id: "leads",
      label: "Website Lead Pipeline",
      Icon: Inbox,
      badge: newLeadsCount || undefined,
    },
    { id: "automations", label: "Chasing Automations", Icon: SlidersHorizontal },
  ];

  const clientNav: {
    id: ClientTab;
    label: string;
    Icon: typeof LayoutDashboard;
    badge?: number;
  }[] = [
    { id: "overview", label: "Client Overview", Icon: LayoutDashboard },
    {
      id: "filings",
      label: "Deadlines & E-Sign",
      Icon: PenTool,
      badge:
        clientFilings.filter((f) => f.status === "Awaiting Client E-Sign")
          .length || undefined,
    },
    { id: "vault", label: "Document Vault", Icon: FolderUp },
    { id: "tax", label: "Tax & DLA Guard", Icon: ShieldCheck },
    { id: "messages", label: "Adviser Messages", Icon: MessageSquare },
  ];

  const renderSidebarContent = (onNavigate?: () => void) => (
    <div className="flex h-full flex-col">
      <div className="flex items-center justify-between gap-2 px-4 h-16 border-b border-white/[0.08]">
        <Link
          href={`/${prospect.slug}`}
          className="min-h-[44px] inline-flex items-center min-w-0"
        >
          <BrandMark prospect={prospect} size="sm" compact />
        </Link>
        {onNavigate ? (
          <button
            type="button"
            onClick={onNavigate}
            aria-label="Close workspace navigation"
            className="lg:hidden min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-white/[0.12] text-zinc-200 hover:bg-white/[0.06] cursor-pointer"
          >
            <X className="h-5 w-5" />
          </button>
        ) : null}
      </div>

      {/* Role Context Pill */}
      <div className="px-4 pt-4 pb-2">
        <div className="rounded-xl border border-white/[0.08] bg-[#0D1016] p-3">
          <p className="text-[11px] font-semibold uppercase tracking-[0.16em] text-[var(--accent)]">
            {role === "practice" ? "Practice Backend" : "Client Workspace"}
          </p>
          <p className="mt-1 text-sm font-semibold text-zinc-100 leading-snug">
            {role === "practice"
              ? initialData.leadAdviserName
              : initialData.clientCompany}
          </p>
          <p className="mt-0.5 text-xs text-zinc-400 leading-snug">
            {role === "practice"
              ? `${initialData.leadAdviserRole} · ${prospect.locationShort}`
              : `${initialData.clientDirector} · ${initialData.clientReference}`}
          </p>
        </div>
      </div>

      {/* Navigation Items */}
      <nav aria-label="Workspace modules" className="flex-1 overflow-y-auto px-3 py-3 space-y-1">
        {role === "practice"
          ? practiceNav.map(({ id, label, Icon, badge }) => {
              const active = practiceTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setPracticeTab(id);
                    onNavigate?.();
                  }}
                  className={`w-full min-h-[44px] flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent)]/15 text-[var(--accent-soft)] border border-[var(--accent)]/35"
                      : "text-zinc-300 hover:bg-white/[0.05] hover:text-zinc-100 border border-transparent"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[var(--accent)]" : "text-zinc-400"
                      }`}
                    />
                    <span className="truncate">{label}</span>
                  </span>
                  {badge ? (
                    <span className="rounded-full bg-[var(--accent)]/20 px-2 py-0.5 text-[11px] font-semibold text-[var(--accent-soft)] tabular-nums">
                      {badge}
                    </span>
                  ) : null}
                </button>
              );
            })
          : clientNav.map(({ id, label, Icon, badge }) => {
              const active = clientTab === id;
              return (
                <button
                  key={id}
                  type="button"
                  onClick={() => {
                    setClientTab(id);
                    onNavigate?.();
                  }}
                  className={`w-full min-h-[44px] flex items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-sm font-medium transition-colors cursor-pointer ${
                    active
                      ? "bg-[var(--accent)]/15 text-[var(--accent-soft)] border border-[var(--accent)]/35"
                      : "text-zinc-300 hover:bg-white/[0.05] hover:text-zinc-100 border border-transparent"
                  }`}
                >
                  <span className="flex items-center gap-2.5 min-w-0">
                    <Icon
                      className={`h-4 w-4 shrink-0 ${
                        active ? "text-[var(--accent)]" : "text-zinc-400"
                      }`}
                    />
                    <span className="truncate">{label}</span>
                  </span>
                  {badge ? (
                    <span className="rounded-full bg-amber-500/20 px-2 py-0.5 text-[11px] font-semibold text-amber-300 tabular-nums">
                      {badge}
                    </span>
                  ) : null}
                </button>
              );
            })}
      </nav>

      {/* Bottom Links */}
      <div className="border-t border-white/[0.08] p-3 space-y-2">
        <Link
          href={`/${prospect.slug}`}
          className="w-full min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0F1218] px-3 py-2 text-xs font-medium text-zinc-200 hover:border-white/[0.24] hover:text-zinc-50 transition-colors"
        >
          <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" />
          <span>Back to {prospect.shortName} Website</span>
        </Link>
        <a
          href="https://mercianwealth.com"
          target="_blank"
          rel="noopener noreferrer"
          className="w-full min-h-[40px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-3 py-2 text-xs font-medium text-[var(--accent-soft)] hover:border-[var(--accent)] transition-colors"
        >
          <span>Prepared by Mercian Wealth</span>
          <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
        </a>
      </div>
    </div>
  );

  return (
    <div className="min-h-screen flex bg-[#07080A] text-zinc-100">
      {/* Desktop Fixed Sidebar */}
      <aside className="hidden lg:flex lg:w-68 lg:flex-col lg:fixed lg:inset-y-0 border-r border-white/[0.08] bg-[#090B0F] z-30">
        {renderSidebarContent()}
      </aside>

      {/* Mobile Drawer Sidebar */}
      <Dialog.Root open={mobileNavOpen} onOpenChange={setMobileNavOpen} modal>
        <Dialog.Portal>
          <Dialog.Overlay
            data-lenis-prevent
            className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm"
          />
          <Dialog.Content
            data-lenis-prevent
            aria-describedby={undefined}
            className="fixed inset-y-0 left-0 z-[70] w-[86vw] max-w-[310px] border-r border-white/[0.1] bg-[#090B0F] shadow-2xl focus:outline-none"
          >
            <Dialog.Title className="sr-only">
              Practice OS Workspace Navigation
            </Dialog.Title>
            {renderSidebarContent(() => setMobileNavOpen(false))}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>

      {/* Main Workspace Area */}
      <div className="flex-1 flex flex-col lg:pl-68 min-w-0">
        {/* Top SaaS Command Bar */}
        <header className="sticky top-0 z-20 border-b border-white/[0.08] bg-[#07080A]/92 backdrop-blur-md">
          <div className="px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <button
                type="button"
                onClick={() => setMobileNavOpen(true)}
                aria-label="Open workspace navigation"
                className="lg:hidden min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[#12161E] text-zinc-100 cursor-pointer"
              >
                <Menu className="h-5 w-5" />
              </button>

              {/* Live Dual-Role Switcher */}
              <div
                role="tablist"
                aria-label="Switch workspace view"
                className="inline-flex items-center rounded-xl border border-white/[0.1] bg-[#0E1117] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === "practice"}
                  onClick={() => setRole("practice")}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    role === "practice"
                      ? "bg-[var(--accent)] text-[#07080A]"
                      : "text-zinc-300 hover:text-zinc-100"
                  }`}
                >
                  <Building2 className="h-3.5 w-3.5 shrink-0" />
                  <span className="sm:hidden">Practice</span>
                  <span className="hidden sm:inline">Practice Admin</span>
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={role === "client"}
                  onClick={() => setRole("client")}
                  className={`min-h-[36px] inline-flex items-center gap-1.5 rounded-lg px-2.5 sm:px-3 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                    role === "client"
                      ? "bg-[var(--accent)] text-[#07080A]"
                      : "text-zinc-300 hover:text-zinc-100"
                  }`}
                >
                  <UserCheck className="h-3.5 w-3.5 shrink-0" />
                  <span className="sm:hidden">Client</span>
                  <span className="hidden sm:inline">Client View</span>
                </button>
              </div>
            </div>

            <div className="flex items-center gap-2 shrink-0">
              <div className="hidden sm:inline-flex items-center gap-2 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-3 py-1.5 text-xs font-medium text-emerald-300">
                <span className="h-2 w-2 rounded-full bg-emerald-400" />
                <span>Interactive Live Sandbox</span>
              </div>

              <div className="relative">
                <button
                  type="button"
                  onClick={() => setNotificationsOpen((v) => !v)}
                  aria-label="Toggle workspace notifications"
                  className="relative min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-white/[0.1] bg-[#0E1117] text-zinc-200 hover:border-white/[0.2] cursor-pointer"
                >
                  <Bell className="h-4 w-4" />
                  <span className="absolute top-2.5 right-2.5 h-2 w-2 rounded-full bg-[var(--accent)]" />
                </button>

                {notificationsOpen ? (
                  <div className="absolute right-0 mt-2 w-80 max-w-[calc(100vw-2rem)] rounded-2xl border border-white/[0.12] bg-[#0D1016] p-4 shadow-2xl z-40">
                    <div className="flex items-center justify-between pb-2.5 border-b border-white/[0.08]">
                      <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                        Live Activity Feed
                      </p>
                      <button
                        type="button"
                        onClick={() => setNotificationsOpen(false)}
                        className="text-xs text-zinc-400 hover:text-zinc-100 cursor-pointer"
                      >
                        Close
                      </button>
                    </div>
                    <ul className="mt-3 space-y-2.5">
                      {notifications.map((item) => (
                        <li
                          key={item.id}
                          className="rounded-xl border border-white/[0.06] bg-[#12161E] p-2.5 text-xs"
                        >
                          <p className="text-zinc-200 leading-snug">
                            {item.title}
                          </p>
                          <p className="mt-1 text-[11px] text-zinc-400">
                            {item.time}
                          </p>
                        </li>
                      ))}
                    </ul>
                  </div>
                ) : null}
              </div>

              <Link
                href={`/${prospect.slug}`}
                className="hidden md:inline-flex min-h-[44px] items-center gap-1.5 rounded-xl border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-white/[0.24] hover:bg-white/[0.04]"
              >
                <ArrowLeft className="h-3.5 w-3.5 text-[var(--accent)]" />
                <span>Exit to Site</span>
              </Link>
            </div>
          </div>
        </header>

        {/* Live Action Confirmation Toast */}
        {toast ? (
          <div className="fixed bottom-5 right-5 z-50 max-w-sm rounded-2xl border border-emerald-500/35 bg-[#0C1411] px-4 py-3 text-xs font-medium text-emerald-200 shadow-2xl flex items-center gap-2.5">
            <CheckCircle2 className="h-4 w-4 text-emerald-400 shrink-0" />
            <span>{toast}</span>
          </div>
        ) : null}

        {/* Workspace Main Content */}
        <main className="flex-1 px-4 sm:px-6 lg:px-8 py-6 sm:py-8 max-w-7xl w-full mx-auto space-y-6">
          {/* PRACTICE ADMIN WORKSPACE */}
          {role === "practice" ? (
            <>
              {practiceTab === "overview" ? (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                        {initialData.practiceTitle} · Partner Command Centre
                      </p>
                      <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                        Welcome back, {initialData.leadAdviserName}
                      </h1>
                    </div>
                    <div className="flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={() => setPracticeTab("clients")}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/[0.12] bg-[#0F1218] px-4 py-2 text-xs font-semibold text-zinc-100 hover:border-white/[0.24] cursor-pointer"
                      >
                        <Users className="h-4 w-4 text-[var(--accent)]" />
                        <span>Manage Clients</span>
                      </button>
                      <button
                        type="button"
                        onClick={() => setRole("client")}
                        className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer"
                      >
                        <UserCheck className="h-4 w-4" />
                        <span>Preview Client Portal View</span>
                      </button>
                    </div>
                  </div>

                  {/* KPI Grid */}
                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    {[
                      {
                        label: "Active Clients",
                        value: String(initialData.kpis.activeClients),
                        sub: "Limited Cos, Landlords & Individuals",
                      },
                      {
                        label: "Monthly Recurring Fees",
                        value: initialData.kpis.monthlyRetainers,
                        sub: "+12.4% vs last quarter",
                      },
                      {
                        label: "Filings Due (Next 30 Days)",
                        value: String(initialData.kpis.filingsDue30d),
                        sub: `${pendingApprovalsCount} ready for partner review`,
                      },
                      {
                        label: "Automated Chasers Sent",
                        value: String(chasersSent),
                        sub: "£0 HMRC late filing penalties",
                      },
                    ].map((kpi) => (
                      <div
                        key={kpi.label}
                        className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5"
                      >
                        <p className="text-xs font-medium text-zinc-400">
                          {kpi.label}
                        </p>
                        <p className="mt-2 font-serif text-3xl font-semibold text-zinc-50 tabular-nums">
                          {kpi.value}
                        </p>
                        <p className="mt-1 text-xs text-[var(--accent-soft)]">
                          {kpi.sub}
                        </p>
                      </div>
                    ))}
                  </div>

                  {/* Chart + Urgent Action Queue */}
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7 rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 sm:p-6">
                      <div className="flex items-center justify-between gap-2 mb-6">
                        <div>
                          <h2 className="text-sm font-semibold text-zinc-100">
                            Monthly Recurring Retainer Growth (£k)
                          </h2>
                          <p className="text-xs text-zinc-400">
                            Fixed-fee monthly practice revenue & HMRC filings completed
                          </p>
                        </div>
                        <TrendingUp className="h-4 w-4 text-[var(--accent)]" />
                      </div>

                      <div className="grid grid-cols-6 gap-3 items-end h-44 pt-4">
                        {initialData.monthlyRevenueBars.map((bar) => {
                          const maxVal = Math.max(
                            ...initialData.monthlyRevenueBars.map((b) => b.amountK)
                          );
                          const heightPct = Math.round((bar.amountK / maxVal) * 100);
                          return (
                            <div
                              key={bar.month}
                              className="flex flex-col items-center gap-2 h-full justify-end"
                            >
                              <span className="text-[11px] font-medium text-zinc-300 tabular-nums">
                                £{bar.amountK}k
                              </span>
                              <div className="w-full max-w-[44px] flex-1 flex items-end">
                                <div
                                  className="w-full rounded-t-lg bg-gradient-to-t from-[var(--accent)]/40 to-[var(--accent)] border border-[var(--accent)]/50 transition-all"
                                  style={{ height: `${heightPct}%` }}
                                />
                              </div>
                              <span className="text-xs text-zinc-400">
                                {bar.month}
                              </span>
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    <div className="lg:col-span-5 rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 sm:p-6 flex flex-col justify-between gap-4">
                      <div>
                        <h2 className="text-sm font-semibold text-zinc-100">
                          Immediate Practice Actions
                        </h2>
                        <p className="text-xs text-zinc-400 mt-0.5">
                          One-click tasks from your compliance & lead queues
                        </p>
                      </div>

                      <div className="space-y-2.5">
                        {clients
                          .filter((c) => c.status === "Action Needed")
                          .slice(0, 2)
                          .map((c) => (
                            <div
                              key={c.id}
                              className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-3.5 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-zinc-100 truncate">
                                  {c.companyName}
                                </p>
                                <p className="text-[11px] text-zinc-400 truncate">
                                  {c.nextObligation} · {c.readinessPct}% ready
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => handleChaseClient(c.id)}
                                className="min-h-[38px] shrink-0 rounded-lg bg-[var(--accent)] px-3 py-1.5 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer"
                              >
                                Chase Now
                              </button>
                            </div>
                          ))}

                        {leads
                          .filter((l) => l.status === "New Lead")
                          .slice(0, 1)
                          .map((leadItem) => (
                            <div
                              key={leadItem.id}
                              className="rounded-xl border border-white/[0.08] bg-[#12161E] p-3.5 flex items-center justify-between gap-3"
                            >
                              <div className="min-w-0">
                                <p className="text-xs font-semibold text-zinc-100 truncate">
                                  New Lead: {leadItem.company}
                                </p>
                                <p className="text-[11px] text-zinc-400 truncate">
                                  Via {leadItem.source} · Est. {leadItem.estAnnualFee}
                                </p>
                              </div>
                              <button
                                type="button"
                                onClick={() => setPracticeTab("leads")}
                                className="min-h-[38px] shrink-0 rounded-lg border border-white/[0.14] px-3 py-1.5 text-xs font-medium text-zinc-200 hover:bg-white/[0.06] cursor-pointer"
                              >
                                Open
                              </button>
                            </div>
                          ))}
                      </div>
                    </div>
                  </div>
                </div>
              ) : null}

              {practiceTab === "clients" ? (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                        Clients & Compliance Matrix
                      </h1>
                      <p className="text-sm text-zinc-400 mt-0.5">
                        Track readiness across all active retainers and trigger 1-click WhatsApp chasers.
                      </p>
                    </div>
                  </div>

                  {/* Filter Bar */}
                  <div className="flex flex-col md:flex-row gap-3 md:items-center justify-between">
                    <div className="flex flex-wrap gap-2">
                      {[
                        "All",
                        "Action Needed",
                        "VAT Due",
                        "CT600 Due",
                        "Ready to File",
                        "Filed",
                      ].map((tab) => (
                        <button
                          key={tab}
                          type="button"
                          onClick={() => setClientFilter(tab)}
                          className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                            clientFilter === tab
                              ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                              : "border-white/[0.08] bg-[#0D1016] text-zinc-300 hover:border-white/[0.18]"
                          }`}
                        >
                          {tab}
                        </button>
                      ))}
                    </div>

                    <div className="relative w-full md:w-72">
                      <Search className="h-4 w-4 text-zinc-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="search"
                        value={clientSearch}
                        onChange={(e) => setClientSearch(e.target.value)}
                        placeholder="Search client or filing..."
                        className="w-full min-h-[44px] rounded-xl border border-white/[0.12] bg-[#0D1016] pl-10 pr-4 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[var(--accent)] focus:outline-none"
                      />
                    </div>
                  </div>

                  {/* Compliance Table */}
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] overflow-x-auto">
                    <table className="w-full text-left border-collapse min-w-[780px]">
                      <thead>
                        <tr className="border-b border-white/[0.08] text-[11px] uppercase tracking-wider text-zinc-400">
                          <th className="py-3.5 px-4">Client & Entity</th>
                          <th className="py-3.5 px-4">Next Obligation</th>
                          <th className="py-3.5 px-4">Readiness</th>
                          <th className="py-3.5 px-4">Status</th>
                          <th className="py-3.5 px-4">Last Chased</th>
                          <th className="py-3.5 px-4 text-right">Action</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-white/[0.06] text-sm">
                        {filteredClients.map((row) => (
                          <tr key={row.id} className="hover:bg-white/[0.02]">
                            <td className="py-4 px-4">
                              <p className="font-semibold text-zinc-100">
                                {row.companyName}
                              </p>
                              <p className="text-xs text-zinc-400">
                                {row.contactName} · {row.entityType} · £{row.retainerMonthly}/mo
                              </p>
                            </td>
                            <td className="py-4 px-4">
                              <p className="text-zinc-200">{row.nextObligation}</p>
                              <p className="text-xs text-zinc-400 tabular-nums">
                                Due {row.dueDate}
                              </p>
                            </td>
                            <td className="py-4 px-4 w-40">
                              <div className="flex items-center justify-between text-xs mb-1">
                                <span className="text-zinc-300 tabular-nums">
                                  {row.readinessPct}%
                                </span>
                              </div>
                              <div className="h-1.5 w-full rounded-full bg-zinc-800 overflow-hidden">
                                <div
                                  className="h-full rounded-full bg-[var(--accent)]"
                                  style={{ width: `${row.readinessPct}%` }}
                                />
                              </div>
                            </td>
                            <td className="py-4 px-4">
                              <span
                                className={`inline-flex rounded-full px-2.5 py-1 text-xs font-medium border ${
                                  row.status === "Action Needed"
                                    ? "border-amber-500/35 bg-amber-500/10 text-amber-300"
                                    : row.status === "Filed" ||
                                        row.status === "Ready to File"
                                      ? "border-emerald-500/35 bg-emerald-500/10 text-emerald-300"
                                      : "border-[var(--accent)]/35 bg-[var(--accent)]/10 text-[var(--accent-soft)]"
                                }`}
                              >
                                {row.status}
                              </span>
                            </td>
                            <td className="py-4 px-4 text-xs text-zinc-400">
                              {row.lastChased}
                            </td>
                            <td className="py-4 px-4 text-right">
                              <button
                                type="button"
                                onClick={() => handleChaseClient(row.id)}
                                className="min-h-[40px] inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent)]/40 bg-[var(--accent)]/10 px-3 py-1.5 text-xs font-semibold text-[var(--accent-soft)] hover:bg-[var(--accent)] hover:text-[#07080A] transition-colors cursor-pointer"
                              >
                                <Send className="h-3.5 w-3.5" />
                                <span>Chase</span>
                              </button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              ) : null}

              {practiceTab === "approvals" ? (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                      Partner Sign-Off & HMRC Filing Queue
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      Review prepared returns from your accounting team and approve electronic HMRC submission.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {approvals.map((item) => (
                      <div
                        key={item.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-semibold text-zinc-100">
                              {item.clientName}
                            </h2>
                            <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-zinc-300">
                              {item.period}
                            </span>
                          </div>
                          <p className="text-sm text-[var(--accent-soft)]">
                            {item.filingType} · Liability: {item.taxLiability}
                          </p>
                          <p className="text-xs text-zinc-400">
                            Prepared by {item.preparedBy} · Statutory due {item.dueDate}
                            {item.reference ? ` · Receipt: ${item.reference}` : ""}
                          </p>
                        </div>

                        {item.status === "Ready for Partner Review" ? (
                          <button
                            type="button"
                            onClick={() => handleApproveFiling(item.id)}
                            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#07080A] hover:opacity-90 shrink-0 cursor-pointer"
                          >
                            <CheckCircle2 className="h-4 w-4" />
                            <span>Approve & Queue for HMRC</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 self-start md:self-center">
                            <Check className="h-3.5 w-3.5" />
                            <span>Submitted to HMRC</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {practiceTab === "leads" ? (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                      Website Enquiry & Tax Estimator Pipeline
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      Every prospect who completes your website&apos;s UK Tax Estimator or 60-Second Enquiry lands directly here.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    {leads.map((leadItem) => (
                      <div
                        key={leadItem.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 flex flex-col justify-between gap-4"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-md border border-[var(--accent)]/30 bg-[var(--accent)]/10 px-2.5 py-0.5 text-[11px] font-semibold text-[var(--accent-soft)]">
                              {leadItem.source}
                            </span>
                            <span className="text-xs text-zinc-400">
                              {leadItem.submittedAt}
                            </span>
                          </div>
                          <h2 className="text-base font-semibold text-zinc-100">
                            {leadItem.name}
                          </h2>
                          <p className="text-xs text-zinc-300">
                            {leadItem.company}
                          </p>
                          <p className="text-xs text-zinc-400">
                            Interest: {leadItem.serviceInterest}
                          </p>
                          <p className="text-sm font-semibold text-emerald-300 tabular-nums">
                            Est. Fee Value: {leadItem.estAnnualFee}
                          </p>
                        </div>

                        <div className="pt-3 border-t border-white/[0.07] flex items-center justify-between gap-2">
                          <span className="text-xs font-medium text-zinc-300">
                            Status: {leadItem.status}
                          </span>
                          {leadItem.status !== "Converted" ? (
                            <button
                              type="button"
                              onClick={() => handleAdvanceLead(leadItem.id)}
                              className="min-h-[40px] rounded-xl bg-[var(--accent)] px-3.5 py-2 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer"
                            >
                              {leadItem.status === "New Lead"
                                ? "Mark Contacted"
                                : "Convert Client"}
                            </button>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-xs font-semibold text-emerald-400">
                              <CheckCircle2 className="h-4 w-4" />
                              Onboarding
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {practiceTab === "automations" ? (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                      Automated Chasing & Compliance Engine
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      Toggle hands-free WhatsApp and email document reminders so your team never chases records manually.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {automations.map((rule) => (
                      <div
                        key={rule.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-sm sm:text-base font-semibold text-zinc-100">
                              {rule.title}
                            </h2>
                            <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-[11px] text-zinc-300">
                              {rule.channel}
                            </span>
                          </div>
                          <p className="text-xs text-zinc-400">{rule.trigger}</p>
                          <p className="text-xs text-[var(--accent-soft)] tabular-nums">
                            {rule.runsThisMonth} automated deliveries this month
                          </p>
                        </div>

                        <button
                          type="button"
                          role="switch"
                          aria-checked={rule.active}
                          onClick={() => handleToggleAutomation(rule.id)}
                          className={`min-h-[44px] min-w-[116px] rounded-xl border px-4 py-2 text-xs font-semibold transition-colors cursor-pointer shrink-0 ${
                            rule.active
                              ? "border-emerald-500/40 bg-emerald-500/15 text-emerald-300"
                              : "border-white/[0.12] bg-[#141821] text-zinc-400"
                          }`}
                        >
                          {rule.active ? "Active · On" : "Paused · Off"}
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}
            </>
          ) : (
            /* CLIENT WORKSPACE VIEW */
            <>
              {clientTab === "overview" ? (
                <div className="space-y-6">
                  <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                    <div>
                      <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[var(--accent)]">
                        Client Workspace · {initialData.clientReference}
                      </p>
                      <h1 className="mt-1 font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                        {initialData.clientCompany}
                      </h1>
                    </div>
                    <button
                      type="button"
                      onClick={() => setRole("practice")}
                      className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/[0.14] bg-[#0F1218] px-4 py-2 text-xs font-semibold text-zinc-100 hover:border-white/[0.24] cursor-pointer self-start sm:self-auto"
                    >
                      <Building2 className="h-4 w-4 text-[var(--accent)]" />
                      <span>Switch to Practice Admin View</span>
                    </button>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4">
                    <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5">
                      <p className="text-xs text-zinc-400">
                        {initialData.clientOverview.nextPaymentLabel}
                      </p>
                      <p className="mt-2 font-serif text-3xl font-semibold text-zinc-50 tabular-nums">
                        {initialData.clientOverview.nextPaymentAmount}
                      </p>
                      <p className="mt-1 text-xs text-[var(--accent-soft)]">
                        Due {initialData.clientOverview.nextPaymentDate}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5">
                      <p className="text-xs text-zinc-400">
                        Filing Document Readiness
                      </p>
                      <p className="mt-2 font-serif text-3xl font-semibold text-zinc-50 tabular-nums">
                        {clientReadinessPct}%
                      </p>
                      <p className="mt-1 text-xs text-emerald-300">
                        {verifiedDocsCount} of {clientDocs.length} records verified
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5">
                      <p className="text-xs text-zinc-400">
                        Tax Efficiency Saved (YTD)
                      </p>
                      <p className="mt-2 font-serif text-3xl font-semibold text-zinc-50 tabular-nums">
                        {initialData.clientOverview.taxSavedYtd}
                      </p>
                      <p className="mt-1 text-xs text-[var(--accent-soft)]">
                        Salary, dividend & allowable reliefs
                      </p>
                    </div>

                    <div className="rounded-2xl border border-[var(--accent)]/30 bg-[#10131A] p-5">
                      <p className="text-xs text-zinc-400">Dedicated Adviser</p>
                      <p className="mt-2 text-base font-semibold text-zinc-100">
                        {initialData.leadAdviserName}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {initialData.leadAdviserRole}
                      </p>
                      <button
                        type="button"
                        onClick={() => setClientTab("messages")}
                        className="mt-3 text-xs font-semibold text-[var(--accent-soft)] hover:underline cursor-pointer"
                      >
                        Message Adviser →
                      </button>
                    </div>
                  </div>

                  {/* Quick Pending Actions for Client */}
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 sm:p-6 space-y-4">
                    <div className="flex items-center justify-between">
                      <h2 className="text-base font-semibold text-zinc-100">
                        Items Awaiting Your Action
                      </h2>
                      <button
                        type="button"
                        onClick={() => setClientTab("filings")}
                        className="text-xs font-medium text-[var(--accent-soft)] hover:underline cursor-pointer"
                      >
                        View all deadlines
                      </button>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {clientFilings
                        .filter((f) => f.status === "Awaiting Client E-Sign")
                        .map((filing) => (
                          <div
                            key={filing.id}
                            className="rounded-xl border border-amber-500/25 bg-amber-500/[0.06] p-4 flex flex-col justify-between gap-3"
                          >
                            <div>
                              <p className="text-sm font-semibold text-zinc-100">
                                {filing.title}
                              </p>
                              <p className="text-xs text-zinc-300 mt-1">
                                {filing.period} · {filing.amount}
                              </p>
                            </div>
                            <button
                              type="button"
                              onClick={() => setEsignTarget(filing)}
                              className="min-h-[42px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer"
                            >
                              <PenTool className="h-3.5 w-3.5" />
                              <span>Review & E-Sign Return</span>
                            </button>
                          </div>
                        ))}

                      {clientFilings.every(
                        (f) => f.status !== "Awaiting Client E-Sign"
                      ) ? (
                        <div className="md:col-span-2 rounded-xl border border-emerald-500/30 bg-emerald-500/10 p-4 flex items-center gap-3 text-sm text-emerald-200">
                          <CheckCircle2 className="h-5 w-5 text-emerald-400 shrink-0" />
                          <span>
                            All statutory returns are signed and queued with HMRC.
                          </span>
                        </div>
                      ) : null}
                    </div>
                  </div>
                </div>
              ) : null}

              {clientTab === "filings" ? (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                      HMRC Deadlines & Digital E-Signature
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      Review prepared filings and approve electronically in seconds.
                    </p>
                  </div>

                  <div className="space-y-3">
                    {clientFilings.map((filing) => (
                      <div
                        key={filing.id}
                        className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 flex flex-col md:flex-row md:items-center justify-between gap-4"
                      >
                        <div className="space-y-1">
                          <div className="flex flex-wrap items-center gap-2">
                            <h2 className="text-base font-semibold text-zinc-100">
                              {filing.title}
                            </h2>
                            <span className="rounded-md bg-white/[0.06] px-2 py-0.5 text-xs text-zinc-300 tabular-nums">
                              Due {filing.dueDate}
                            </span>
                          </div>
                          <p className="text-xs text-[var(--accent-soft)]">
                            {filing.period} · {filing.amount}
                          </p>
                          <p className="text-xs text-zinc-400">{filing.detail}</p>
                        </div>

                        {filing.status === "Awaiting Client E-Sign" ? (
                          <button
                            type="button"
                            onClick={() => setEsignTarget(filing)}
                            className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#07080A] hover:opacity-90 shrink-0 cursor-pointer"
                          >
                            <PenTool className="h-4 w-4" />
                            <span>Review & E-Sign</span>
                          </button>
                        ) : (
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/35 bg-emerald-500/10 px-3.5 py-1.5 text-xs font-semibold text-emerald-300 self-start md:self-center">
                            <CheckCircle2 className="h-3.5 w-3.5" />
                            <span>{filing.status}</span>
                          </span>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {clientTab === "vault" ? (
                <div className="space-y-5">
                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                    <div>
                      <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                        Encrypted Document Vault
                      </h1>
                      <p className="text-sm text-zinc-400 mt-0.5">
                        Upload bank statements, VAT receipts, and signed packs directly to your adviser.
                      </p>
                    </div>
                    <button
                      type="button"
                      onClick={handleSimulateUpload}
                      className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2.5 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer self-start sm:self-auto"
                    >
                      <Upload className="h-4 w-4" />
                      <span>Upload Document (Demo)</span>
                    </button>
                  </div>

                  {/* Progress Meter */}
                  <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5">
                    <div className="flex items-center justify-between text-sm mb-2">
                      <span className="font-medium text-zinc-200">
                        Filing Pack Readiness
                      </span>
                      <span className="font-semibold text-[var(--accent)] tabular-nums">
                        {clientReadinessPct}% ({verifiedDocsCount}/{clientDocs.length})
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-zinc-800 overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--accent)] transition-all duration-300"
                        style={{ width: `${clientReadinessPct}%` }}
                      />
                    </div>
                  </div>

                  {/* Category Filter */}
                  <div className="flex flex-wrap gap-2">
                    {[
                      "All",
                      "Bank Feeds",
                      "VAT Receipts",
                      "Property SPV",
                      "Statutory",
                    ].map((cat) => (
                      <button
                        key={cat}
                        type="button"
                        onClick={() => setDocCategory(cat)}
                        className={`min-h-[40px] rounded-xl px-3.5 py-2 text-xs font-medium border transition-colors cursor-pointer ${
                          docCategory === cat
                            ? "border-[var(--accent)] bg-[var(--accent)]/15 text-[var(--accent-soft)]"
                            : "border-white/[0.08] bg-[#0D1016] text-zinc-300"
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>

                  {/* Files Grid */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                    {filteredClientDocs.map((doc) => (
                      <div
                        key={doc.id}
                        className={`rounded-2xl border p-4 flex items-center justify-between gap-3 ${
                          doc.verified
                            ? "border-emerald-500/25 bg-emerald-500/[0.05]"
                            : "border-amber-500/25 bg-amber-500/[0.05]"
                        }`}
                      >
                        <div className="flex items-center gap-3 min-w-0">
                          <div className="h-10 w-10 rounded-xl bg-[#0B0E13] border border-white/[0.08] flex items-center justify-center shrink-0">
                            <FileText className="h-4 w-4 text-[var(--accent)]" />
                          </div>
                          <div className="min-w-0">
                            <p className="text-sm font-medium text-zinc-100 truncate">
                              {doc.name}
                            </p>
                            <p className="text-xs text-zinc-400">
                              {doc.category} · {doc.uploadedAt} · {doc.size}
                            </p>
                          </div>
                        </div>
                        <span
                          className={`rounded-full px-2.5 py-1 text-[11px] font-semibold shrink-0 ${
                            doc.verified
                              ? "bg-emerald-500/15 text-emerald-300"
                              : "bg-amber-500/15 text-amber-300"
                          }`}
                        >
                          {doc.verified ? "Verified" : "Pending"}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ) : null}

              {clientTab === "tax" ? (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                      Director&apos;s Loan Account & Tax Guard
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      Live monitoring of Section 455 exposure, director extraction mix, and Corporation Tax provisions.
                    </p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div className="rounded-2xl border border-emerald-500/25 bg-[#0D1016] p-5 space-y-2">
                      <p className="text-xs uppercase tracking-wider text-emerald-300 font-semibold">
                        Section 455 CTA 2010 Guard
                      </p>
                      <p className="font-serif text-2xl font-semibold text-zinc-50 tabular-nums">
                        {initialData.clientOverview.dlaBalance}
                      </p>
                      <p className="text-xs text-zinc-400">
                        {initialData.clientOverview.dlaStatus}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 space-y-2">
                      <p className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                        Director Remuneration Split (YTD)
                      </p>
                      <p className="font-serif text-2xl font-semibold text-zinc-50 tabular-nums">
                        £
                        {(
                          initialData.clientOverview.salaryYtd +
                          initialData.clientOverview.dividendYtd
                        ).toLocaleString("en-GB")}
                      </p>
                      <p className="text-xs text-[var(--accent-soft)] tabular-nums">
                        Salary £
                        {initialData.clientOverview.salaryYtd.toLocaleString("en-GB")}{" "}
                        · Dividends £
                        {initialData.clientOverview.dividendYtd.toLocaleString("en-GB")}
                      </p>
                    </div>

                    <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-5 space-y-2">
                      <p className="text-xs uppercase tracking-wider text-zinc-400 font-semibold">
                        Tax Reserve Provision Pot
                      </p>
                      <p className="font-serif text-2xl font-semibold text-zinc-50 tabular-nums">
                        {initialData.clientOverview.corpTaxProvision}
                      </p>
                      <p className="text-xs text-zinc-400">
                        Ring-fenced ahead of statutory payment date
                      </p>
                    </div>
                  </div>
                </div>
              ) : null}

              {clientTab === "messages" ? (
                <div className="space-y-5">
                  <div>
                    <h1 className="font-serif text-2xl sm:text-3xl font-medium text-zinc-50">
                      Direct Adviser Messaging
                    </h1>
                    <p className="text-sm text-zinc-400 mt-0.5">
                      Encrypted thread with {initialData.leadAdviserName} ({initialData.leadAdviserRole}).
                    </p>
                  </div>

                  <div className="rounded-2xl border border-white/[0.08] bg-[#0D1016] p-4 sm:p-6 space-y-4">
                    <div className="space-y-3 max-h-[380px] overflow-y-auto pr-1">
                      {messages.map((msg) => (
                        <div
                          key={msg.id}
                          className={`flex flex-col ${
                            msg.sender === "client" ? "items-end" : "items-start"
                          }`}
                        >
                          <div
                            className={`max-w-xl rounded-2xl p-4 text-sm leading-relaxed ${
                              msg.sender === "client"
                                ? "bg-[var(--accent)]/15 border border-[var(--accent)]/35 text-zinc-100"
                                : "bg-[#131720] border border-white/[0.08] text-zinc-200"
                            }`}
                          >
                            <div className="flex items-center justify-between gap-4 mb-1.5">
                              <span className="text-xs font-semibold text-[var(--accent-soft)]">
                                {msg.authorName} · {msg.role}
                              </span>
                              <span className="text-[11px] text-zinc-400">
                                {msg.timestamp}
                              </span>
                            </div>
                            <p>{msg.body}</p>
                          </div>
                        </div>
                      ))}
                    </div>

                    <form
                      onSubmit={handleSendMessage}
                      className="pt-3 border-t border-white/[0.08] flex flex-col sm:flex-row gap-2.5"
                    >
                      <input
                        type="text"
                        value={draftMessage}
                        onChange={(e) => setDraftMessage(e.target.value)}
                        placeholder={`Write a message to ${initialData.leadAdviserName}...`}
                        className="flex-1 min-h-[46px] rounded-xl border border-white/[0.12] bg-[#080A0E] px-4 text-base sm:text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-[var(--accent)] focus:outline-none"
                      />
                      <button
                        type="submit"
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2.5 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer shrink-0"
                      >
                        <Send className="h-4 w-4" />
                        <span>Send Message</span>
                      </button>
                    </form>
                  </div>
                </div>
              ) : null}
            </>
          )}
        </main>
      </div>

      {/* Interactive E-Sign Approval Modal (Radix Dialog: blocks background, Escape/backdrop close) */}
      <Dialog.Root
        open={!!esignTarget}
        onOpenChange={(open) => {
          if (!open) setEsignTarget(null);
        }}
        modal
      >
        <Dialog.Portal>
          <Dialog.Overlay
            data-lenis-prevent
            className="fixed inset-0 z-[80] bg-black/80 backdrop-blur-sm"
          />
          <Dialog.Content
            data-lenis-prevent
            aria-describedby={undefined}
            className="fixed left-1/2 top-1/2 z-[90] w-[calc(100vw-2rem)] max-w-lg -translate-x-1/2 -translate-y-1/2 rounded-3xl border border-white/[0.12] bg-[#0D1016] p-6 shadow-2xl focus:outline-none space-y-5"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[var(--accent)]">
                  Digital Filing Approval
                </p>
                <Dialog.Title className="mt-1 font-serif text-2xl font-medium text-zinc-50">
                  {esignTarget?.title}
                </Dialog.Title>
              </div>
              <Dialog.Close asChild>
                <button
                  type="button"
                  aria-label="Close approval modal"
                  className="min-h-[44px] min-w-[44px] inline-flex items-center justify-center rounded-xl border border-white/[0.12] text-zinc-300 hover:bg-white/[0.06] cursor-pointer"
                >
                  <X className="h-4 w-4" />
                </button>
              </Dialog.Close>
            </div>

            {esignTarget ? (
              <div className="rounded-2xl border border-white/[0.08] bg-[#12161E] p-4 space-y-1.5 text-sm">
                <p className="text-zinc-200">
                  <span className="text-zinc-400">Period:</span> {esignTarget.period}
                </p>
                <p className="text-zinc-200">
                  <span className="text-zinc-400">Amount:</span> {esignTarget.amount}
                </p>
                <p className="text-zinc-200">
                  <span className="text-zinc-400">Statutory Due:</span>{" "}
                  {esignTarget.dueDate}
                </p>
              </div>
            ) : null}

            <div className="space-y-2">
              <label
                htmlFor="esign-name"
                className="block text-xs font-medium text-zinc-300"
              >
                Type full name to authorise electronic HMRC submission
              </label>
              <input
                id="esign-name"
                type="text"
                value={signerName}
                onChange={(e) => setSignerName(e.target.value)}
                className="w-full min-h-[46px] rounded-xl border border-white/[0.12] bg-[#080A0E] px-4 text-base sm:text-sm text-zinc-100 focus:border-[var(--accent)] focus:outline-none"
              />
            </div>

            <div className="flex flex-col-reverse sm:flex-row sm:justify-end gap-2.5 pt-2">
              <Dialog.Close asChild>
                <button
                  type="button"
                  className="min-h-[44px] rounded-xl border border-white/[0.12] px-4 py-2 text-xs font-semibold text-zinc-200 hover:bg-white/[0.05] cursor-pointer"
                >
                  Cancel
                </button>
              </Dialog.Close>
              <button
                type="button"
                onClick={handleConfirmEsign}
                className="min-h-[44px] inline-flex items-center justify-center gap-2 rounded-xl bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-[#07080A] hover:opacity-90 cursor-pointer"
              >
                <Clock className="h-4 w-4" />
                <span>Sign & Approve Filing</span>
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </div>
  );
}
