/*
  # Pivot to Bilingual Turnkey Packages, Retainers & Photo-to-Quote AI Scoping

  ## Summary
  - Creates `quote_requests` for structured Photo-to-Quote intake, private AI scoping briefs,
    Danish compliance guardrails (autoriseret el / VVS detection), target gross margin
    calculations, and human-in-the-loop quote approval before customer delivery.
  - Creates private Supabase Storage bucket `intake-photos` (5 MB image limit).
  - Hardens `leads` RLS so authenticated non-admin users cannot read all leads.
  - Seeds fixed-price turnkey packages & recurring retainers in `service_categories` / `services`
    when the marketplace schema is present, and adds missing foreign-key indexes.
*/

-- 1. Quote Requests & AI Scoping Briefs (Server-side managed, private by default)
CREATE TABLE IF NOT EXISTS public.quote_requests (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  lead_id uuid REFERENCES public.leads(id) ON DELETE SET NULL,
  reference_code text UNIQUE NOT NULL,
  offer_type text NOT NULL CHECK (offer_type IN ('move_in', 'move_out', 'retainer', 'custom')),
  postal_code text NOT NULL CHECK (postal_code ~ '^[0-9]{4}$'),
  language text NOT NULL DEFAULT 'da' CHECK (language IN ('da', 'en')),
  contact_name text NOT NULL DEFAULT '',
  contact_email text NOT NULL DEFAULT '',
  contact_phone text NOT NULL DEFAULT '',
  description text NOT NULL,
  photo_paths text[] NOT NULL DEFAULT '{}',
  scoping_status text NOT NULL DEFAULT 'pending'
    CHECK (scoping_status IN ('pending', 'draft_ready', 'approved', 'dispatched', 'rejected', 'error')),
  ai_provider text NOT NULL DEFAULT '',
  ai_task_breakdown jsonb NOT NULL DEFAULT '[]'::jsonb,
  estimated_hours numeric(5,1),
  estimated_materials_dkk numeric(10,2),
  suggested_price_min_dkk numeric(10,2),
  suggested_price_max_dkk numeric(10,2),
  recommended_fixed_price_dkk numeric(10,2),
  target_subcontractor_payout_dkk numeric(10,2),
  requires_authorized_el boolean NOT NULL DEFAULT false,
  requires_authorized_vvs boolean NOT NULL DEFAULT false,
  compliance_flags text[] NOT NULL DEFAULT '{}',
  draft_quote_da text NOT NULL DEFAULT '',
  draft_quote_en text NOT NULL DEFAULT '',
  operator_notes text NOT NULL DEFAULT '',
  approved_price_dkk numeric(10,2),
  approved_at timestamptz,
  booking_id uuid,
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

-- Link quote_requests.booking_id to bookings(id) when marketplace tables exist
DO $$
BEGIN
  IF to_regclass('public.bookings') IS NOT NULL
     AND NOT EXISTS (
       SELECT 1 FROM pg_constraint
       WHERE conname = 'quote_requests_booking_id_fkey'
       AND conrelid = 'public.quote_requests'::regclass
     ) THEN
    ALTER TABLE public.quote_requests
      ADD CONSTRAINT quote_requests_booking_id_fkey
      FOREIGN KEY (booking_id) REFERENCES public.bookings(id) ON DELETE SET NULL;
  END IF;
END $$;

ALTER TABLE public.quote_requests ENABLE ROW LEVEL SECURITY;

-- Indexes for operational triage and FK joins
CREATE INDEX IF NOT EXISTS idx_quote_requests_status_created
  ON public.quote_requests(scoping_status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_quote_requests_postal_code
  ON public.quote_requests(postal_code);
CREATE INDEX IF NOT EXISTS idx_quote_requests_lead_id
  ON public.quote_requests(lead_id);
CREATE INDEX IF NOT EXISTS idx_quote_requests_booking_id
  ON public.quote_requests(booking_id);

-- 2. Harden leads RLS (remove broad authenticated read access; keep server/admin-only reads)
DROP POLICY IF EXISTS "Authenticated users can read leads" ON public.leads;
DROP POLICY IF EXISTS "Anyone can insert leads" ON public.leads;

DO $$
BEGIN
  IF to_regclass('public.profiles') IS NOT NULL THEN
    IF NOT EXISTS (
      SELECT 1 FROM pg_policies
      WHERE schemaname = 'public' AND tablename = 'leads' AND policyname = 'Admins can read leads'
    ) THEN
      CREATE POLICY "Admins can read leads"
        ON public.leads FOR SELECT
        TO authenticated
        USING (
          EXISTS (
            SELECT 1 FROM public.profiles p
            WHERE p.clerk_user_id = (SELECT current_setting('request.jwt.claims', true)::json->>'sub')
              AND p.role = 'admin'
          )
        );
    END IF;
  END IF;
END $$;

-- 3. Private Storage bucket for Photo-to-Quote uploads
INSERT INTO storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
VALUES (
  'intake-photos',
  'intake-photos',
  false,
  5242880,
  ARRAY['image/jpeg', 'image/png', 'image/webp', 'image/heic']
)
ON CONFLICT (id) DO UPDATE
SET
  public = EXCLUDED.public,
  file_size_limit = EXCLUDED.file_size_limit,
  allowed_mime_types = EXCLUDED.allowed_mime_types;

-- 4. Seed turnkey packages & retainers + add missing FK indexes on marketplace tables
DO $$
BEGIN
  IF to_regclass('public.service_categories') IS NOT NULL
     AND to_regclass('public.services') IS NOT NULL THEN
    INSERT INTO public.service_categories (name, slug, description, icon, sort_order) VALUES
      ('Turnkey Relocation Packages', 'turnkey-packages', 'Fixed-price bilingual move-in and deposit-back move-out packages for Greater Copenhagen', 'Home', 4),
      ('Recurring Property & Office Retainers', 'property-retainers', 'Monthly preventative maintenance and 48-hour repair retainers for offices, clinics, and landlords', 'Building2', 5)
    ON CONFLICT (slug) DO NOTHING;

    INSERT INTO public.services (category_id, name, slug, description, base_price_dkk, price_unit, is_tax_deductible) VALUES
      (
        (SELECT id FROM public.service_categories WHERE slug = 'turnkey-packages'),
        'Move-In Ready Package',
        'move-in-ready',
        'TV/art mounting, curtain rods, wardrobe/furniture assembly, lighting and minor fixes in one bilingual visit',
        5500,
        'fixed',
        true
      ),
      (
        (SELECT id FROM public.service_categories WHERE slug = 'turnkey-packages'),
        'Deposit-Back Move-Out Refresh (Flyttesyn Prep)',
        'move-out-refresh',
        'Wall patching, touch-up painting, silicone/grout refresh and fixture tightening to protect rental deposits',
        11500,
        'fixed',
        true
      ),
      (
        (SELECT id FROM public.service_categories WHERE slug = 'property-retainers'),
        'Monthly Office & Landlord Care Retainer',
        'office-landlord-retainer',
        'Preventative checks, 48-hour minor repairs, office/AV setup and seasonal maintenance on predictable MRR',
        4500,
        'fixed',
        false
      )
    ON CONFLICT (slug) DO NOTHING;
  END IF;

  IF to_regclass('public.services') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_services_category_id ON public.services(category_id);
  END IF;
  IF to_regclass('public.professional_skills') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_professional_skills_service_id ON public.professional_skills(service_id);
  END IF;
  IF to_regclass('public.properties') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_properties_profile_id ON public.properties(profile_id);
  END IF;
  IF to_regclass('public.job_posts') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_job_posts_profile_id ON public.job_posts(profile_id);
    CREATE INDEX IF NOT EXISTS idx_job_posts_property_id ON public.job_posts(property_id);
    CREATE INDEX IF NOT EXISTS idx_job_posts_service_id ON public.job_posts(service_id);
  END IF;
  IF to_regclass('public.bookings') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_bookings_job_post_id ON public.bookings(job_post_id);
  END IF;
  IF to_regclass('public.reviews') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_reviews_booking_id ON public.reviews(booking_id);
    CREATE INDEX IF NOT EXISTS idx_reviews_professional_id ON public.reviews(professional_id);
    CREATE INDEX IF NOT EXISTS idx_reviews_profile_id ON public.reviews(profile_id);
  END IF;
  IF to_regclass('public.invoices') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_invoices_booking_id ON public.invoices(booking_id);
    CREATE INDEX IF NOT EXISTS idx_invoices_profile_id ON public.invoices(profile_id);
    CREATE INDEX IF NOT EXISTS idx_invoices_professional_id ON public.invoices(professional_id);
  END IF;
  IF to_regclass('public.earnings') IS NOT NULL THEN
    CREATE INDEX IF NOT EXISTS idx_earnings_booking_id ON public.earnings(booking_id);
  END IF;
END $$;
