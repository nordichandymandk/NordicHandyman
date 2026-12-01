/*
  # Add VAT Billing Mode, Partner Referral Tracking, and Relocation Partners Table

  ## Summary
  - Extends `public.quote_requests` with `billing_mode`, `partner_code`, and `notification_status`.
  - Creates `public.relocation_partners` for Copenhagen DSP / relocation agency onboarding
    and 10% referral / priority SLA tracking (strict RLS, server-managed).
*/

-- 1. Extend quote_requests with VAT billing mode, partner referral code, and alert tracking
ALTER TABLE public.quote_requests
  ADD COLUMN IF NOT EXISTS billing_mode text NOT NULL DEFAULT 'b2c_inkl_moms',
  ADD COLUMN IF NOT EXISTS partner_code text NOT NULL DEFAULT '',
  ADD COLUMN IF NOT EXISTS notification_status text NOT NULL DEFAULT 'not_configured';

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM pg_constraint
    WHERE conname = 'quote_requests_billing_mode_check'
      AND conrelid = 'public.quote_requests'::regclass
  ) THEN
    ALTER TABLE public.quote_requests
      ADD CONSTRAINT quote_requests_billing_mode_check
      CHECK (billing_mode IN ('b2c_inkl_moms', 'b2b_ekskl_moms'));
  END IF;
END $$;

CREATE INDEX IF NOT EXISTS idx_quote_requests_partner_code
  ON public.quote_requests(partner_code)
  WHERE partner_code <> '';

-- 2. Relocation Partners (B2B2C DSP & Corporate HR pipeline)
CREATE TABLE IF NOT EXISTS public.relocation_partners (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  agency_name text NOT NULL,
  contact_name text NOT NULL,
  contact_email text NOT NULL,
  contact_phone text NOT NULL DEFAULT '',
  estimated_monthly_relocations text NOT NULL DEFAULT '5-10',
  preferred_referral_code text UNIQUE NOT NULL,
  referral_fee_pct numeric(4,2) NOT NULL DEFAULT 10.00,
  sla_hours int NOT NULL DEFAULT 72,
  notes text NOT NULL DEFAULT '',
  notification_status text NOT NULL DEFAULT 'not_configured',
  status text NOT NULL DEFAULT 'pending'
    CHECK (status IN ('pending', 'active', 'paused')),
  created_at timestamptz NOT NULL DEFAULT now(),
  updated_at timestamptz NOT NULL DEFAULT now()
);

ALTER TABLE public.relocation_partners ENABLE ROW LEVEL SECURITY;

CREATE INDEX IF NOT EXISTS idx_relocation_partners_status_created
  ON public.relocation_partners(status, created_at DESC);
CREATE INDEX IF NOT EXISTS idx_relocation_partners_code
  ON public.relocation_partners(preferred_referral_code);
