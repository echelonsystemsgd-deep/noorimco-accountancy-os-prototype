# Mercian Wealth Prototype Engine — Full Implementation Plan & Architecture Record

**Repository:** `echelonsystemsgd-deep/noorimco-accountancy-os-prototype`  
**Live Preview Domain:** `https://preview.mercianwealth.com`  
**Flagship Prospect Route:** `https://preview.mercianwealth.com/noorimco`  
**Prepared by:** Mercian Wealth (`https://mercianwealth.com`)

---

## 1. Strategic Objective

Build a reusable, config-driven **UK Wealth & Accountancy Prototype Engine** in Next.js App Router that lets Mercian Wealth spin up private, white-labelled, high-conversion prospect sites from a single TypeScript configuration file.

- **Flagship Build:** **Noorimco Accountancy Solutions Ltd** (`/noorimco`) — aligned with their live site (`noorimcoaccountancy.co.uk`), real leadership team (**Mr. Zeeshan Ahmed**, Senior Tax Consultant; **Mr. Talha Siddiqui**, Senior Accountant), verified contact details (`020 8087 2659`, `Info@noorimcoaccountancy.co.uk`, `66-68 Barking Road, East Ham, London E6 3LF`), 6 core services, Mission/Vision/5 Values, and 3 consultation modes.
- **Multi-Vertical Demos Included:** `/demo-mortgage` and `/demo-wealth` powered by the same engine to demonstrate rapid vertical adaptation.
- **Zero Third-Party Branding:** `poweredByHeader: false`, custom Mercian Wealth / prospect favicons, Apple icons, manifest, and dynamic OpenGraph / Twitter preview cards.

---

## 2. Core Architecture & File Map

### 2.1 Configuration & Type System
- `types/prototype.ts` — Strongly typed `ProspectPrototypeConfig`, `WealthVertical`, `ServiceItem`, `FaqItem`, `TeamMember`, and theme tokens.
- `config/prospects/noorimco.ts` — Flagship Noorimco Accountancy Solutions Ltd configuration (services, pricing guidance, HMRC deadlines, team, mission/vision/values, consultation modes, FAQs, contact details).
- `config/prospects/demo-mortgage.ts` & `config/prospects/demo-wealth.ts` — Multi-vertical demo configs.
- `config/prospects/index.ts` — Registry (`ALL_PROSPECTS`, `ALL_PROSPECT_SLUGS`, `getProspectBySlug`).

### 2.2 Multi-Page App Router Structure
- `/` (`app/page.tsx`, `components/portal/PrivateAccessPortal.tsx`) — Private Access Portal requiring a prospect preview code (no public directory of client previews).
- `/[slug]/layout.tsx` — Resolves prospect config and wraps all prospect routes in `ProspectShell`.
- `/[slug]/page.tsx` — Executive Landing Summary (`ProspectLandingSummary`) with JSON-LD `AccountingService` / `FinancialService` structured data and high-contrast hero + summary cards linking to dedicated detail pages.
- `/[slug]/services/page.tsx` — Full Services & Fixed Fees directory (`ServicesDetailView`).
- `/[slug]/services/[serviceId]/page.tsx` — Dedicated per-service detail pages (`vat`, `tax-planning`, `limited-companies`, `payroll`, `self-assessment`, `property-cgt`) with deliverables, timelines, and direct consultation CTAs.
- `/[slug]/estimator/page.tsx` — Interactive UK Tax & Financial Estimator (`EstimatorPageClient`) with live sliders and breakdowns.
- `/[slug]/about/page.tsx` — Practice Story, Mission, Vision, 5 Core Values, 3 Consultation Modes (In-Person, Telephone, Video), and Leadership Profiles.
- `/[slug]/enquiry/page.tsx` — 60-Second Guided Consultation Intake (`EnquiryPageClient`, wrapped in `<Suspense>` for `useSearchParams`) with WhatsApp and email handoff.
- `/[slug]/faqs/page.tsx` — Categorised FAQs (`FaqsDetailView`) covering switching accountants, fixed fees, HMRC compliance, and proactive tax planning.
- `/[slug]/portal/page.tsx` — Optional Branded Client Portal Preview (`ClientOsPreview`) accessible from the footer, mobile drawer, and landing preview card without cluttering the primary navigation.

---

## 3. Navigation, UX & Visual Design System

### 3.1 Aesthetic & Typography
- **Palette:** Obsidian `#07080A` canvas, elevated `#0F1218` surfaces, Champagne Gold `#D4AF37` accent, high-contrast zinc typography.
- **Fonts:** `Cormorant Garamond` (display serif) + `Plus Jakarta Sans` (body sans) loaded via `next/font/google`.
- **Assets:** Cropped transparent Noorimco crest at `public/logos/noorimco-crest.png` rendered via `components/prototype/BrandMark.tsx` (with `compact` variant for mobile drawers).

### 3.2 Header, Mobile Burger Drawer & Scroll-to-Top UX
- **Primary Header Order (matching Noorimco's live site):** `Home` · `Services` · `Tax Estimator` · `About Us` · `Contact`, plus direct phone CTA and `Free Consultation` button on desktop/tablet.
- **Mobile & Tablet Burger Menu (`lg:hidden`):** Radix UI `Dialog` drawer (`modal`) with full focus trap, background scroll/interaction lock (`data-lenis-prevent`), backdrop click-off, Escape close, and `>= 44px` touch targets.
- **Logo Click-to-Top Behaviour:**
  - `components/ui/SmoothScrollProvider.tsx` tracks the active Lenis smooth-scroll instance, exports `scrollToPageTop(instant?)`, and resets scroll to `0` on every `pathname` change (unless a URL hash is present).
  - `components/prototype/ProspectShell.tsx` wires `handleLogoClick` to the header logo, mobile drawer logo, footer logo, and Home nav links so clicking the logo from anywhere on the site always redirects to the top of `/${prospect.slug}` (and smoothly scrolls to top if already on the landing page).
- **Mobile Sticky Action Dock:** Fixed bottom bar (`md:hidden`) with safe-area padding offering instant `Call`, `WhatsApp`, and `Free Quote` buttons.

### 3.3 Symmetrical Responsive Footer & Mercian Wealth Attribution
- **Grid:** `grid-cols-1 sm:grid-cols-2 lg:grid-cols-[1.3fr_0.75fr_1fr_1.15fr]` with `min-w-0` on every column and `break-words` on the email address (`Info@noorimcoaccountancy.co.uk`) so it never clips or overflows at tablet (~768–1024px) or mobile widths.
- **Attribution CTA:** `Prepared by Mercian Wealth` styled as an interactive `min-h-[44px]` gold-bordered button linking directly to `https://mercianwealth.com` (`target="_blank" rel="noopener noreferrer"`).

---

## 4. Complete Metadata, SEO & White-Label Coverage

Every route and social preview surface is covered:

| Layer | Implementation File(s) | Coverage |
| :--- | :--- | :--- |
| **Site Base URL** | `app/layout.tsx` (`resolveSiteUrl`) | Resolves `NEXT_PUBLIC_SITE_URL` (`https://preview.mercianwealth.com`), falling back to `VERCEL_PROJECT_PRODUCTION_URL` or `https://preview.mercianwealth.com`. |
| **Root Metadata & Viewport** | `app/layout.tsx` | `metadataBase`, `title`, `description`, `applicationName`, `openGraph` (`en_GB`), `twitter` (`summary_large_image`), `robots: { index: false, follow: false }`, `themeColor: #07080A`, `lang="en-GB"`. |
| **Shared Prospect Metadata Helper** | `lib/prospect-metadata.ts` (`buildProspectMetadata`) | Applied across all 8 `[slug]` routes (`/`, `/services`, `/services/[serviceId]`, `/estimator`, `/about`, `/faqs`, `/enquiry`, `/portal`) providing page-specific `title`, `description`, `applicationName`, `alternates.canonical`, `openGraph` (with 1200×630 branded image), `twitter` (`summary_large_image`), and `robots: noindex, nofollow`. |
| **Dynamic Social Preview Cards** | `app/[slug]/opengraph-image.tsx`, `app/[slug]/twitter-image.tsx`, `lib/og-card.tsx` | Server-generated 1200×630 PNG Obsidian & Gold preview cards per prospect for WhatsApp, iMessage, LinkedIn, and X/Twitter. |
| **Icons & Web Manifest** | `app/icon.tsx`, `app/apple-icon.tsx`, `app/manifest.ts` | Custom generated favicon, Apple touch icon, and `manifest.webmanifest` (zero Next.js/Vercel defaults). |
| **Structured Data** | `app/[slug]/page.tsx` (`buildProspectJsonLd`) | Schema.org JSON-LD (`AccountingService` / `FinancialService` / etc.) with firm name, address, phone, email, hours, and UK service area. |
| **HTTP Headers & Security** | `next.config.ts`, `vercel.json` | `poweredByHeader: false` and clean production deployment settings. |

---

## 5. Custom Domain & Deployment Checklist (`preview.mercianwealth.com`)

1. **Vercel Project:** Connected to `echelonsystemsgd-deep/noorimco-accountancy-os-prototype` (`main` branch auto-deploys).
2. **Custom Subdomain:** `preview.mercianwealth.com` attached in Vercel → Settings → Domains with `CNAME` (`preview` → `cname.vercel-dns.com`) and automatic HTTPS SSL.
3. **Environment Variable:** `NEXT_PUBLIC_SITE_URL=https://preview.mercianwealth.com` set in Vercel Production (and Preview) environments (`.env.example` documented in repo).
4. **Pre-Send Verification:**
   - `https://preview.mercianwealth.com/noorimco` (HTTPS + instant load)
   - `https://preview.mercianwealth.com/noorimco/opengraph-image` (1200×630 PNG card)
   - WhatsApp link preview test before sending to prospect.

---

## 6. Quality & Verification Gates

Every release must pass:
1. `npx tsc --noEmit` — 0 TypeScript errors.
2. `npm run build` — All 50+ static/partial-prerender routes compile cleanly.
3. `timeout 15 npx -y impeccable detect --json < /dev/null` — `[]` (0 design/layout/accessibility findings).
4. Guardrail scan (`rg -n "Coinage|Coinge|Liam Oliver|Creote|<Sparkles|<Zap|—" app components config types`) — Clean (no legacy strings, no AI-cliché icons, no em-dashes in copy).
5. Responsive layout & touch-target checks (`>= 44px` interactive controls, `>= 16px` mobile inputs, `0px` horizontal overflow).
