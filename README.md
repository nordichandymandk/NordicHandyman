# Nordic Handyman

Bilingual (Danish / English) property maintenance, fixed-price turnkey relocation, and operations platform built for Greater Copenhagen (`CVR: 45009769`).

Live site: [nordichandyman.dk](https://www.nordichandyman.dk)

## Overview

Nordic Handyman combines structured digital service intake with asset-light subcontractor dispatch for international expats, relocation agencies, private landlords, and boutique offices across Greater Copenhagen. Instead of ad-hoc email chains and slow manual estimating, the platform standardizes fixed-price turnkey packages, recurring monthly maintenance retainers, and AI-assisted photo-to-quote scoping with mandatory human-in-the-loop approval before quotes are issued.

### Core Offers

- **Move-In Ready Package (3.900 – 7.500 DKK):** Fixed-price bilingual single-visit setup covering TV/art mounting, curtain rails, wardrobe/furniture assembly, lighting installation, and minor adjustments.
- **Deposit-Back Move-Out Refresh / Flyttesyn Prep (6.500 – 18.000 DKK):** Wall patching, touch-up painting, silicone/grout refresh, and fixture tightening designed to protect residential rental deposits.
- **Monthly Office & Landlord Care Retainer (2.900 – 6.900 DKK/month):** Preventative inspections, 48-hour minor repairs, office/AV setups, and seasonal care for 10–60 person offices, private clinics, and multi-unit landlords.

## Tech Stack

- **Framework:** Next.js 13 (App Router), React 18, TypeScript
- **Styling & UI:** Tailwind CSS, shadcn/ui (`components.json`), Lucide Icons
- **Backend & Data:** Supabase (PostgreSQL, Storage, Row Level Security)
- **Validation & AI Scoping:** Zod server-side schemas + multimodal LLM scoping pass (Anthropic Claude / Google Gemini with deterministic compliance fallback)
- **Testing & Quality:** ESLint, TypeScript (`tsc --noEmit`), Playwright (`tests/`)

## Database Domain Overview

The PostgreSQL schema in `supabase/migrations/` models both customer intake and operational dispatch:

- **Intake & AI Scoping:** `leads`, `quote_requests` (postal zone, offer package, private Storage photo paths, AI task breakdown, estimated hours/materials, target subcontractor payout, Danish *autoriseret el/VVS* compliance flags, and bilingual quote drafts awaiting human approval).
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
