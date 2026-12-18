# Mercian Wealth Prototype Engine — Full Implementation Plan & Architecture Record

**Repository:** `echelonsystemsgd-deep/noorimco-accountancy-os-prototype`  
**Live Preview Domain:** `https://preview.mercianwealth.com`  
**Flagship Prospect Route:** `https://preview.mercianwealth.com/noorimco`  
**Standalone Practice & Client OS Route:** `https://preview.mercianwealth.com/noorimco/portal`  
**Prepared by:** Mercian Wealth (`https://mercianwealth.com`)

---

## 1. Strategic Objective

Build a reusable, config-driven **UK Wealth & Accountancy Prototype Engine** in Next.js App Router that lets Mercian Wealth spin up private, white-labelled, high-conversion prospect websites + interactive Practice & Client OS dashboards from a single TypeScript configuration file.

- **Flagship Build:** **Noorimco Accountancy Solutions** (`/noorimco`) — aligned with `noorimcoaccountancy.co.uk`, verified leadership (**Mr. Zeeshan Ahmed**, Senior Tax Consultant; **Mr. Talha Siddiqui**, Senior Accountant), verified contact details (`+44 7777 964848`, `Info@noorimcoaccountancy.co.uk`, `Goldcrest House, Unit 6, 32-64 Lee High Road, London, England, SE13 5PT`, `24/7 Support`), 6 core services, Mission/Vision/5 Values, and 3 consultation modes.
- **Multi-Vertical Demos Included:** `/demo-mortgage` and `/demo-wealth` powered by the same engine.
- **Zero Third-Party Branding:** `poweredByHeader: false`, custom icons, web manifest, and dynamic 1200×630 OpenGraph / Twitter preview cards embedding the prospect's real brand crest.

---

## 2. Core Architecture & File Map

### 2.1 Configuration & Type System
- `types/prototype.ts` — Strongly typed `ProspectPrototypeConfig`, `WealthVertical`, `ServiceItem`, `FaqItem`, `TeamMember`, and theme tokens.
- `config/prospects/noorimco.ts` — Flagship Noorimco Accountancy Solutions configuration.
- `config/prospects/demo-mortgage.ts` & `config/prospects/demo-wealth.ts` — Multi-vertical demo configs.
- `config/prospects/index.ts` — Registry (`ALL_PROSPECTS`, `ALL_PROSPECT_SLUGS`, `getProspectBySlug`).

### 2.2 Multi-Page App Router Structure
- `/` (`app/page.tsx`, `components/portal/PrivateAccessPortal.tsx`) — Private Access Portal requiring a prospect preview code.
- `/[slug]/layout.tsx` — Resolves prospect config and wraps routes in `ProspectShell` (automatically switching to a full-screen standalone SaaS shell on `/[slug]/portal`).
- `/[slug]/page.tsx` — Executive Landing Summary (`ProspectLandingSummary`) with Schema.org JSON-LD.
- `/[slug]/services/page.tsx` — Full Services & Fixed Fees directory (`ServicesDetailView`).
- `/[slug]/services/[serviceId]/page.tsx` — Dedicated per-service pages (`vat`, `tax-planning`, `limited-companies`, `payroll`, `self-assessment`, `property-cgt`).
- `/[slug]/estimator/page.tsx` — Interactive UK Tax & Financial Estimator (`EstimatorPageClient`).
- `/[slug]/about/page.tsx` — Practice Story, Mission, Vision, 5 Core Values, 3 Consultation Modes, and Leadership Profiles.
- `/[slug]/enquiry/page.tsx` — 60-Second Guided Consultation Intake (`EnquiryPageClient`, wrapped in `<Suspense>`).
- `/[slug]/faqs/page.tsx` — Categorised FAQs (`FaqsDetailView`).
- `/[slug]/portal/page.tsx` — Full-Screen Standalone **Dual-View Practice & Client OS Dashboard** (`PracticeOsApp` + `portal-data.ts`).

---

## 3. Standalone Dual-View Practice & Client OS (`/noorimco/portal`)

Instead of a marketing brochure page, `/[slug]/portal` breaks out of the public website header/footer into a dedicated Obsidian & Gold SaaS workspace with a **1-click Role Switcher** in the top command bar, a live **Activity Notification Feed**, a mobile Radix drawer sidebar, and a subtle `Exit to Site` button:

### 3.1 Practice Admin View (Partner Command Centre)
1. **Practice Overview:** Active clients, Monthly Recurring Retainers (`£38,450`), Filings Due Next 30 Days, Automated Chasers Sent, 6-month retainer growth bar chart, and immediate action cards.
2. **Clients & Compliance Matrix:** Searchable, status-filterable table (`All`, `Action Needed`, `VAT Due`, `CT600 Due`, `Ready to File`, `Filed`) with live **1-Click WhatsApp/Email Chaser** button that updates last-chased timestamps, readiness percentage, and the notification feed.
3. **Partner Sign-Off & HMRC Queue:** Prepared VAT, CT600, and SA100 returns with working **Approve & Queue for HMRC** action generating a live HMRC receipt reference.
4. **Website Lead Pipeline:** Displays leads captured directly from the website's **UK Tax Estimator**, **60-Second Enquiry**, and **WhatsApp Desk**, with live `Mark Contacted` -> `Convert Client` progression.
5. **Chasing Automations Engine:** Interactive on/off switches for 30/14/7-day MTD VAT chasers, CT600 year-end requests, Section 455 DLA guards, and Self Assessment reminders.

### 3.2 Client Workspace View (Director / Landlord View)
1. **Client Overview:** Next HMRC payment due, live document readiness %, YTD tax efficiency saved, dedicated adviser card (`Mr. Zeeshan Ahmed`), and pending e-signature alerts.
2. **HMRC Deadlines & Digital E-Signature:** Interactive **Review & E-Sign** Radix Dialog modal (blocks background, closes on Escape/backdrop click) that signs and queues returns live.
3. **Encrypted Document Vault:** Category filters (`Bank Feeds`, `VAT Receipts`, `Property SPV`, `Statutory`), live readiness progress bar, and interactive **Upload Document (Demo)** action.
4. **Director's Loan Account & Tax Guard:** Section 455 CTA 2010 exposure guard, Salary vs Dividend YTD split, and Corporation Tax reserve provision pot.
5. **Direct Adviser Messaging:** Live interactive message thread with `Mr. Zeeshan Ahmed`.

---

## 4. Navigation, UX & Footer Engineering

- **Primary Header Order (matching Noorimco's live site):** `Home` · `Services` · `Tax Estimator` · `About Us` · `Contact` + direct phone & `Free Consultation` CTA.
- **Mobile & Tablet Burger Drawer (`lg:hidden`):** Radix Dialog modal with focus trap, scroll lock, backdrop click-off, Escape close, and `>= 44px` tap targets.
- **Logo Click-to-Top UX:** `SmoothScrollProvider` exposes `scrollToPageTop()` and resets Lenis + window scroll on route transitions. Clicking the logo anywhere (header, mobile drawer, footer) always redirects to the top of `/${prospect.slug}`.
- **Symmetrical Responsive Footer:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_1fr_1.15fr]` with `min-w-0` and `break-words` so `Info@noorimcoaccountancy.co.uk` never clips at any viewport, plus a `min-h-[44px]` gold-accented **`Prepared by Mercian Wealth`** button linking to `https://mercianwealth.com`.

---

## 5. Complete Metadata, Social Cards & `metatags.io` Verification

| Layer | File(s) | Coverage |
| :--- | :--- | :--- |
| **Canonical Site Base** | `app/layout.tsx` (`resolveSiteUrl`) | Resolves `NEXT_PUBLIC_SITE_URL=https://preview.mercianwealth.com`. |
| **Root Metadata & Viewport** | `app/layout.tsx` | `metadataBase`, `en_GB`, `#07080A` theme color, `robots: noindex, nofollow`. |
| **Unified Prospect Metadata** | `lib/prospect-metadata.ts` | Applied across all 8 `[slug]` routes: concise `<= 60` char titles, `<= 152` char descriptions, `alternates.canonical`, `openGraph` (`1200×630`, `type: image/png`), `twitter` (`summary_large_image`), and private `noindex, nofollow`. |
| **Branded 1200×630 OG & Twitter Cards** | `lib/og-card.tsx`, `app/[slug]/opengraph-image.tsx`, `app/[slug]/twitter-image.tsx` | Server-rendered Obsidian & Gold PNG embedding the prospect's actual crest (`public/logos/noorimco-crest.png`) with CDN `Cache-Control: public, max-age=3600, s-maxage=86400, stale-while-revalidate=604800`. |
| **Icons, Manifest & Schema** | `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts`, `app/[slug]/page.tsx` | Custom generated PNG favicon, Apple touch icon, `manifest.webmanifest`, and Schema.org `AccountingService` JSON-LD. |

---

## 6. Deployment & Quality Gates

- **Domain:** `https://preview.mercianwealth.com` on Vercel (`CNAME preview -> cname.vercel-dns.com`, `NEXT_PUBLIC_SITE_URL=https://preview.mercianwealth.com`).
- **Release Checks:**
  1. `npx tsc --noEmit` — 0 TypeScript errors.
  2. `npm run build` — All 50 routes compiled cleanly.
  3. `timeout 15 npx -y impeccable detect --json < /dev/null` — `[]` (0 findings).
  4. Copy & icon guardrail scan — Clean.
  5. Live HTML & OpenGraph PNG verification on `preview.mercianwealth.com/noorimco`.
