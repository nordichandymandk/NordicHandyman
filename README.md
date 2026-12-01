# Nordic Handyman

English & Danish handyman, move-in assembly, move-out flyttesyn prep, and monthly property maintenance platform built for Greater Copenhagen (`CVR: 45009769`).

Live site: [nordichandyman.dk](https://www.nordichandyman.dk)

## Overview

Nordic Handyman combines structured digital service intake with asset-light subcontractor dispatch for international expats, relocation agencies, private landlords, and boutique offices across Greater Copenhagen. Instead of ad-hoc email chains and slow manual estimating, the platform standardizes fixed-price move-in/move-out packages, monthly maintenance retainers, bilingual SEO landing pages (`/en/*`, `/da/*`, `/areas/*`, `/guides/*`), and AI-assisted photo-to-quote scoping with mandatory human approval.

### Core Offers

- **Move-In Ready Package (`3.900 – 7.500 DKK inkl. moms`):** Consumer-facing fixed-price single-visit setup (base tier capped at up to 4 hours / 6 mountings or assemblies with standard plugs/screws included) with 48–72h bilingual turnaround.
- **Deposit-Back Move-Out Refresh / Flyttesyn Prep (`6.500 – 18.000 DKK inkl. moms`):** Base tier covers 1–2 rooms up to 60 m² / 8 hours (hole patching, touch-up painting, silicone refresh, hardware tightening) with before/after photo handover documentation.
- **Monthly Office & Landlord Care Retainer (`2.900 – 6.900 DKK/md. ekskl. moms`):** B2B retainer (base tier 4h/month + quarterly preventative check + 48h ticket SLA; growth tier 10h/month) for 10–60 person offices, clinics, and landlords with 3–15 units.
- **Relocation Agency Partner Program (`/partners`):** B2B2C workflow for Copenhagen Destination Service Providers (DSPs), HR desks, and incoming international staff (settling-in grant or agency invoicing, 48–72h SLA, photo-verified handover reports, and 10% partner referral code tracking).

## Tech Stack

- **Framework:** Next.js 13 (App Router), React 18, TypeScript
- **Styling & UI:** Tailwind CSS, shadcn/ui (`components.json`), Lucide Icons
- **Backend & Data:** Supabase (PostgreSQL, Storage, Row Level Security)
- **Validation & AI Scoping:** Zod server-side schemas + multimodal LLM scoping pass (Anthropic Claude / Google Gemini with deterministic compliance fallback)
- **Testing & Quality:** ESLint, TypeScript (`tsc --noEmit`), Playwright (`tests/`)

## Database Domain Overview

The PostgreSQL schema in `supabase/migrations/` models both customer intake and operational dispatch:

- **Intake & AI Scoping:** `leads`, `quote_requests` (postal zone, offer package, VAT `billing_mode`, `partner_code`, `notification_status`, private Storage photo paths, AI task breakdown, Danish *autoriseret el/VVS* compliance flags, and bilingual quote drafts), and `relocation_partners`.
- **Operations & Subcontractor Dispatch:** `profiles`, `properties`, `professionals`, `professional_skills`, `service_categories`, `services`, `job_posts`, `bookings`, `messages`, `reviews`, `invoices`, and `earnings`.
- **Security & Access Control:** Row Level Security (RLS) enabled across exposed tables, private `intake-photos` Storage bucket, and server-side Zod validation before persisting via `SUPABASE_SECRET_KEY`.

## Photo-to-Quote Workflow (Human-in-the-Loop)

1. **Client Intake (`POST /api/intake`):** Customer selects a fixed-price offer or custom job, uploads 1–4 photos, adds a Danish/English note and postal code, and submits contact details.
2. **Storage & Validation:** Server route validates payload and image MIME/size limits with Zod, then stores photos in the private `intake-photos` Supabase Storage bucket.
3. **Private AI Scoping Pass (`lib/ai-scoping.ts`):** Generates a structured internal brief (task breakdown, hours/materials estimate, suggested fixed price targeting 35–45% gross margin, and automatic Danish compliance flags for fixed electrical or VVS work requiring an *autoriseret* subcontractor) alongside bilingual DA/EN quote drafts.
4. **1-Click Approval & Dispatch (`/api/admin/quotes`):** Operator reviews the brief, approves the final price, and routes execution to vetted subcontractors via `bookings` and `invoices`.

## Repository Structure

```text
├── app/                  # Next.js App Router pages, layouts, and API route handlers
├── components/           # Reusable UI and domain components (shadcn/ui + custom)
├── hooks/                # Custom React hooks
├── lib/                  # Shared utilities, Zod schemas, offer catalog, AI scoping, Supabase clients
├── public/images/        # Static brand and service imagery
├── supabase/migrations/  # PostgreSQL schema migrations, storage setup, and RLS policies
├── tests/                # Automated Playwright test specifications
└── middleware.ts         # Request / auth routing middleware
```

## Local Development

1. Install dependencies:
   ```bash
   npm install
   ```
2. Copy `.env.example` to `.env.local` and configure your Supabase and optional AI keys:
   ```bash
   cp .env.example .env.local
   ```
3. Run quality checks and start the dev server:
   ```bash
   npm run typecheck
   npm run lint
   npm run dev
   ```
