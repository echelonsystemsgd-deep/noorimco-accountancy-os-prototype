# Mercian Wealth — UK Private Client & Accountancy Prototype Engine

Config-driven Next.js App Router prototype engine built by **Mercian Wealth** (`https://mercianwealth.com`) for launching bespoke, white-labelled UK accountancy, mortgage, and wealth advisory websites alongside an interactive **Practice & Client OS** dashboard.

- **Live Preview Domain:** `https://preview.mercianwealth.com`
- **Flagship Prospect:** `https://preview.mercianwealth.com/noorimco` (**Noorimco Accountancy Solutions**, SE13 London)
- **Standalone Practice & Client OS:** `https://preview.mercianwealth.com/noorimco/portal`
- **Multi-Vertical Demos:** `/demo-mortgage`, `/demo-wealth`

---

## Key Features

- **Config-Driven Multi-Prospect Engine:** Add a new prospect in minutes under `config/prospects/` and register it in `config/prospects/index.ts`.
- **Full Multi-Page Architecture:** Executive landing summary (`/[slug]`), Services & Fixed Fees (`/[slug]/services`), individual service detail pages (`/[slug]/services/[serviceId]`), Interactive UK Tax Estimator (`/[slug]/estimator`), About & Leadership (`/[slug]/about`), 60-Second Guided Enquiry (`/[slug]/enquiry`), and FAQs (`/[slug]/faqs`).
- **Standalone Dual-View Practice & Client OS (`/[slug]/portal`):**
  - **Practice Admin View:** Practice KPIs, 6-month retainer chart, searchable Client Compliance Matrix with 1-click WhatsApp/Email chasing, Partner HMRC Sign-Off Queue, Website Lead Pipeline, and toggleable Chasing Automations.
  - **Client Workspace View:** Director overview, interactive Digital E-Sign approval modal, Encrypted Document Vault with demo upload, Director's Loan Account (Section 455) Guard, and Direct Adviser Messaging.
- **White-Label Metadata & Social Cards:** Every route generates concise titles (`<= 60` chars), canonical URLs, `noindex, nofollow` private headers, Schema.org JSON-LD, custom icons, and 1200×630 PNG OpenGraph/Twitter preview cards embedding the prospect's real crest.

---

## Local Development

```bash
npm install
npm run dev
```

Create a `.env.local` file (see `.env.example`):

```env
NEXT_PUBLIC_SITE_URL=https://preview.mercianwealth.com
```

---

## Verification & Build

```bash
npx tsc --noEmit
npm run build
npm run start
```

---

## Architecture Documentation

See [`implementation/IMPLEMENTATION_PLAN.md`](./implementation/IMPLEMENTATION_PLAN.md) for the complete system specification, route map, metadata matrix, and Vercel custom domain setup checklist.
