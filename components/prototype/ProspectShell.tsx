"use client";

import { useState, type CSSProperties, type ReactNode } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import * as Dialog from "@radix-ui/react-dialog";
import {
  ArrowRight,
  ArrowUpRight,
  Menu,
  MessageCircle,
  Phone,
  X,
} from "lucide-react";
import type { ProspectPrototypeConfig } from "@/types/prototype";
import { buildWhatsAppHref } from "@/lib/utils";
import {
  SmoothScrollProvider,
  scrollToPageTop,
} from "@/components/ui/SmoothScrollProvider";
import { BrandMark } from "@/components/prototype/BrandMark";

interface ProspectShellProps {
  prospect: ProspectPrototypeConfig;
  children: ReactNode;
}

export function ProspectShell({ prospect, children }: ProspectShellProps) {
  const pathname = usePathname();
  const [bannerVisible, setBannerVisible] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const base = `/${prospect.slug}`;
  const navItems = [
    { label: "Home", href: base, exact: true },
    { label: "Services", href: `${base}/services`, exact: false },
    { label: "Tax Estimator", href: `${base}/estimator`, exact: false },
    { label: "About Us", href: `${base}/about`, exact: false },
    { label: "Contact", href: `${base}/enquiry`, exact: false },
  ];

  const handleLogoClick = () => {
    setMobileMenuOpen(false);
    if (pathname === base) {
      scrollToPageTop(false);
    }
  };

  const enquiryHref = `${base}/enquiry`;
  const quickWhatsAppHref = buildWhatsAppHref(
    prospect.whatsappDigits,
    `Hello ${prospect.firmName}, I would like to arrange a free initial consultation.`
  );

  const themeVars = {
    "--accent": prospect.theme.accentHex,
    "--accent-soft": prospect.theme.accentSoftHex,
  } as CSSProperties;

  const isPortalRoute =
    pathname === `${base}/portal` || pathname.startsWith(`${base}/portal/`);

  if (isPortalRoute) {
    return (
      <SmoothScrollProvider>
        <div
          style={themeVars}
          className="min-h-screen bg-[#07080A] text-zinc-100 selection:bg-[var(--accent)]/30 selection:text-zinc-50 overflow-x-clip"
        >
          {children}
        </div>
      </SmoothScrollProvider>
    );
  }

  return (
    <SmoothScrollProvider>
      <div
        style={themeVars}
        className="min-h-screen flex flex-col bg-[#07080A] text-zinc-100 selection:bg-[var(--accent)]/30 selection:text-zinc-50 overflow-x-clip"
      >
        {/* Subtle Dismissible Concept Bar */}
        {bannerVisible ? (
          <div className="border-b border-white/[0.08] bg-[#0D1016] px-4 py-1.5 text-xs text-zinc-300">
            <div className="mx-auto max-w-6xl flex items-center justify-between gap-3">
              <p className="leading-snug truncate">
                <span className="hidden sm:inline">
                  Private Prototype Concept Prepared for{" "}
                  <span className="font-semibold text-[var(--accent-soft)]">
                    {prospect.firmName}
                  </span>{" "}
                  · Built by Mercian Wealth
                </span>
                <span className="sm:hidden">
                  Prototype for{" "}
                  <span className="font-semibold text-[var(--accent-soft)]">
                    {prospect.shortName}
                  </span>{" "}
                  · Mercian Wealth
                </span>
              </p>
              <button
                type="button"
                aria-label="Dismiss prototype banner"
                onClick={() => setBannerVisible(false)}
                className="min-h-[32px] min-w-[32px] inline-flex items-center justify-center rounded-lg text-zinc-400 hover:bg-white/[0.06] hover:text-zinc-100 shrink-0 cursor-pointer"
              >
                <X className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        ) : null}

        {/* Sticky High-Contrast Header */}
        <header className="sticky top-0 z-40 border-b border-white/[0.08] bg-[#07080A]/92 backdrop-blur-md">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8 h-16 sm:h-[72px] flex items-center justify-between gap-3">
            <Link
              href={base}
              onClick={handleLogoClick}
              aria-label={`Back to ${prospect.firmName} home page`}
              className="min-h-[44px] inline-flex items-center min-w-0 focus-visible:outline-none"
            >
              <BrandMark prospect={prospect} />
            </Link>

            <nav
              aria-label="Primary navigation"
              className="hidden lg:flex items-center gap-6 text-sm"
            >
              {navItems.map((link) => {
                const isActive = link.exact
                  ? pathname === link.href
                  : pathname.startsWith(link.href);
                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={
                      link.href === base ? handleLogoClick : undefined
                    }
                    aria-current={isActive ? "page" : undefined}
                    className={`min-h-[44px] inline-flex items-center text-sm font-medium transition-colors whitespace-nowrap ${
                      isActive
                        ? "text-[var(--accent-soft)]"
                        : "text-zinc-300 hover:text-[var(--accent-soft)]"
                    }`}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </nav>

            <div className="flex items-center gap-2.5 shrink-0">
              <div className="hidden md:flex items-center gap-2.5">
                <a
                  href={prospect.phoneHref}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl border border-white/[0.12] px-3.5 py-2 text-xs font-medium text-zinc-200 hover:border-white/[0.24] hover:bg-white/[0.04]"
                >
                  <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
                  <span className="tabular-nums">{prospect.phoneDisplay}</span>
                </a>
                <Link
                  href={enquiryHref}
                  className="min-h-[44px] inline-flex items-center gap-2 rounded-xl bg-[var(--accent)] px-4 py-2 text-xs font-semibold text-[#07080A] transition-opacity hover:opacity-90"
                >
                  <span>Free Consultation</span>
                  <ArrowRight className="h-3.5 w-3.5" />
                </Link>
              </div>

              <Dialog.Root
                open={mobileMenuOpen}
                onOpenChange={setMobileMenuOpen}
                modal
              >
                <Dialog.Trigger asChild>
                  <button
                    type="button"
                    aria-label="Open navigation menu"
                    className="lg:hidden min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border border-[var(--accent)]/40 bg-[#12161E] text-zinc-50 hover:border-[var(--accent)] hover:bg-[#171C26] transition-colors cursor-pointer"
                  >
                    <Menu className="h-5 w-5" strokeWidth={2.2} />
                  </button>
                </Dialog.Trigger>

                <Dialog.Portal>
                  <Dialog.Overlay
                    data-lenis-prevent
                    className="fixed inset-0 z-[60] bg-black/75 backdrop-blur-sm"
                  />
                  <Dialog.Content
                    data-lenis-prevent
                    aria-describedby={undefined}
                    className="fixed inset-y-0 right-0 z-[70] w-[86vw] max-w-[340px] border-l border-white/[0.1] bg-[#07080A] shadow-2xl flex flex-col focus:outline-none"
                  >
                    <Dialog.Title className="sr-only">
                      Mobile navigation menu
                    </Dialog.Title>

                    <div className="flex items-center justify-between gap-2 px-4 h-16 border-b border-white/[0.08]">
                      <Link
                        href={base}
                        onClick={handleLogoClick}
                        aria-label={`Back to ${prospect.firmName} home page`}
                        className="min-h-[44px] inline-flex items-center"
                      >
                        <BrandMark prospect={prospect} size="sm" compact />
                      </Link>
                      <Dialog.Close asChild>
                        <button
                          type="button"
                          aria-label="Close navigation menu"
                          className="min-h-[44px] min-w-[44px] shrink-0 inline-flex items-center justify-center rounded-xl border border-white/[0.12] text-zinc-200 hover:bg-white/[0.06] cursor-pointer"
                        >
                          <X className="h-5 w-5" />
                        </button>
                      </Dialog.Close>
                    </div>

                    <div className="flex-1 overflow-y-auto px-4 py-5 space-y-2">
                      {navItems.map((item) => {
                        const isActive = item.exact
                          ? pathname === item.href
                          : pathname.startsWith(item.href);
                        return (
                          <Link
                            key={item.href}
                            href={item.href}
                            onClick={
                              item.href === base
                                ? handleLogoClick
                                : () => setMobileMenuOpen(false)
                            }
                            className={`w-full min-h-[50px] flex items-center justify-between rounded-xl border px-4 text-sm font-medium transition-colors ${
                              isActive
                                ? "border-[var(--accent)]/45 bg-[var(--accent)]/12 text-[var(--accent-soft)]"
                                : "border-white/[0.07] bg-[#0F1218] text-zinc-100 hover:border-white/[0.16]"
                            }`}
                          >
                            <span>{item.label}</span>
                            <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
                          </Link>
                        );
                      })}

                      <Link
                        href={`${base}/faqs`}
                        onClick={() => setMobileMenuOpen(false)}
                        className={`w-full min-h-[50px] flex items-center justify-between rounded-xl border px-4 text-sm font-medium transition-colors ${
                          pathname === `${base}/faqs`
                            ? "border-[var(--accent)]/45 bg-[var(--accent)]/12 text-[var(--accent-soft)]"
                            : "border-white/[0.07] bg-[#0F1218] text-zinc-100 hover:border-white/[0.16]"
                        }`}
                      >
                        <span>FAQs</span>
                        <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
                      </Link>

                      <Link
                        href={`${base}/portal`}
                        onClick={() => setMobileMenuOpen(false)}
                        className="w-full min-h-[50px] flex items-center justify-between rounded-xl border border-[var(--accent)]/30 bg-[var(--accent)]/[0.07] px-4 text-sm font-medium text-[var(--accent-soft)]"
                      >
                        <span>Client Portal Preview</span>
                        <ArrowRight className="h-4 w-4 text-[var(--accent)]" />
                      </Link>
                    </div>

                    <div className="border-t border-white/[0.08] p-4 grid grid-cols-2 gap-2.5 pb-[calc(16px+env(safe-area-inset-bottom))]">
                      <a
                        href={prospect.phoneHref}
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl border border-white/[0.12] bg-[#0F1218] text-xs font-semibold text-zinc-100"
                      >
                        <Phone className="h-4 w-4 text-[var(--accent)]" />
                        <span>Call Office</span>
                      </a>
                      <a
                        href={quickWhatsAppHref}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="min-h-[46px] inline-flex items-center justify-center gap-2 rounded-xl bg-[#25D366] text-xs font-semibold text-[#06120A]"
                      >
                        <MessageCircle className="h-4 w-4" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </Dialog.Content>
                </Dialog.Portal>
              </Dialog.Root>
            </div>
          </div>
        </header>

        {/* Main Page Content */}
        <main className="flex-1 pb-[calc(96px+env(safe-area-inset-bottom))] md:pb-0">
          {children}
        </main>

        {/* Clean Footer */}
        <footer className="border-t border-white/[0.08] bg-[#050608] py-12 pb-[calc(104px+env(safe-area-inset-bottom))] md:pb-12">
          <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_1fr_1.15fr] gap-x-8 gap-y-8 pb-8 border-b border-white/[0.07]">
              <div className="space-y-3 min-w-0">
                <Link
                  href={base}
                  onClick={handleLogoClick}
                  aria-label={`Back to ${prospect.firmName} home page`}
                  className="inline-flex min-h-[44px] items-center"
                >
                  <BrandMark prospect={prospect} size="sm" />
                </Link>
                <p className="text-sm text-zinc-300 leading-relaxed max-w-sm">
                  {prospect.tagline}
                </p>
              </div>

              <div className="space-y-2.5 text-sm min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  Navigation
                </p>
                <ul className="space-y-1.5">
                  {navItems.map((item) => (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={
                          item.href === base ? handleLogoClick : undefined
                        }
                        className="text-zinc-300 hover:text-[var(--accent-soft)] transition-colors"
                      >
                        {item.label}
                      </Link>
                    </li>
                  ))}
                  <li>
                    <Link
                      href={`${base}/faqs`}
                      className="text-zinc-300 hover:text-[var(--accent-soft)] transition-colors"
                    >
                      FAQs
                    </Link>
                  </li>
                  <li>
                    <Link
                      href={`${base}/portal`}
                      className="text-[var(--accent-soft)] hover:text-[var(--accent)] font-medium"
                    >
                      Client Portal Preview
                    </Link>
                  </li>
                </ul>
              </div>

              <div className="space-y-2.5 text-sm text-zinc-300 min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  London Office
                </p>
                <p className="leading-relaxed">{prospect.officeAddress}</p>
                <p className="text-zinc-400">{prospect.hours}</p>
              </div>

              <div className="space-y-2.5 text-sm min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-zinc-200">
                  Direct Contact
                </p>
                <p>
                  <a
                    href={prospect.phoneHref}
                    className="text-zinc-200 hover:text-[var(--accent-soft)] tabular-nums"
                  >
                    {prospect.phoneDisplay}
                  </a>
                </p>
                <p className="min-w-0">
                  <a
                    href={`mailto:${prospect.email}`}
                    className="text-zinc-200 hover:text-[var(--accent-soft)] break-words"
                  >
                    {prospect.email}
                  </a>
                </p>
                <p>
                  <a
                    href={quickWhatsAppHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-emerald-400 hover:text-emerald-300 font-medium"
                  >
                    WhatsApp Desk
                  </a>
                </p>
              </div>
            </div>

            <div className="pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-zinc-400">
              <p>© 2026 {prospect.firmName}. All rights reserved.</p>
              <a
                href="https://mercianwealth.com"
                target="_blank"
                rel="noopener noreferrer"
                className="min-h-[44px] inline-flex items-center gap-1.5 rounded-xl border border-[var(--accent)]/35 bg-[var(--accent)]/10 px-4 py-2 text-xs font-medium text-[var(--accent-soft)] hover:border-[var(--accent)] hover:bg-[var(--accent)]/15 transition-colors shrink-0"
              >
                <span>Prepared by Mercian Wealth</span>
                <ArrowUpRight className="h-3.5 w-3.5 text-[var(--accent)]" />
              </a>
            </div>
          </div>
        </footer>

        {/* Mobile Sticky Action Dock */}
        <div className="md:hidden fixed inset-x-0 bottom-0 z-40 border-t border-white/[0.1] bg-[#07080A]/95 backdrop-blur-md px-3 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))]">
          <div className="grid grid-cols-3 gap-2">
            <a
              href={prospect.phoneHref}
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl border border-white/[0.12] bg-[#101319] text-xs font-semibold text-zinc-100"
            >
              <Phone className="h-3.5 w-3.5 text-[var(--accent)]" />
              <span>Call</span>
            </a>
            <a
              href={quickWhatsAppHref}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[46px] inline-flex items-center justify-center gap-1.5 rounded-xl bg-[#25D366] text-xs font-semibold text-[#06120A]"
            >
              <MessageCircle className="h-3.5 w-3.5" />
              <span>WhatsApp</span>
            </a>
            <Link
              href={enquiryHref}
              className="min-h-[46px] inline-flex items-center justify-center gap-1 rounded-xl bg-[var(--accent)] text-xs font-semibold text-[#07080A]"
            >
              <span>Free Quote</span>
            </Link>
          </div>
        </div>
      </div>
    </SmoothScrollProvider>
  );
}
