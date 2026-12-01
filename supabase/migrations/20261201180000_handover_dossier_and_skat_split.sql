-- Handover-Ready Completion Dossiers & SKAT-compliant labor/materials/transport split

alter table if exists public.quote_requests
  add column if not exists estimated_labor_dkk integer not null default 0,
  add column if not exists estimated_transport_dkk integer not null default 0,
  add column if not exists servicefradrag_eligible boolean not null default false;

create table if not exists public.handover_dossiers (
  id uuid primary key default gen_random_uuid(),
  quote_request_id uuid references public.quote_requests(id) on delete set null,
  reference_code text not null,
  share_token text not null unique,
  property_summary text not null,
  postal_code text not null,
  billing_mode text not null default 'b2c_inkl_moms' check (billing_mode in ('b2c_inkl_moms', 'b2b_ekskl_moms')),
  partner_code text not null default '',
  ean_number text not null default '',
  labor_dkk integer not null default 0 check (labor_dkk >= 0),
  materials_dkk integer not null default 0 check (materials_dkk >= 0),
  transport_dkk integer not null default 0 check (transport_dkk >= 0),
  total_dkk integer not null default 0 check (total_dkk >= 0),
  servicefradrag_eligible boolean not null default false,
  el_vvs_signoff text not null default '',
  before_photo_paths jsonb not null default '[]'::jsonb,
  after_photo_paths jsonb not null default '[]'::jsonb,
  completed_tasks jsonb not null default '[]'::jsonb,
  completed_at timestamptz not null default now(),
  created_at timestamptz not null default now()
);

-- Lookup and FK indexes
create index if not exists handover_dossiers_quote_request_id_idx
  on public.handover_dossiers (quote_request_id);

create index if not exists handover_dossiers_completed_at_idx
  on public.handover_dossiers (completed_at desc);

create index if not exists handover_dossiers_reference_code_idx
  on public.handover_dossiers (reference_code);

-- Strict RLS: accessed exclusively by server-side Next.js handlers using SUPABASE_SECRET_KEY.
-- Zero public SELECT/INSERT/UPDATE/DELETE policies prevent direct unauthenticated PostgREST access.
alter table public.handover_dossiers enable row level security;
