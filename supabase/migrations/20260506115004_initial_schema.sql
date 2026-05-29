/*
  # Initial Schema - SaaS Managed Marketplace (Håndværker Platform)

  ## Summary
  Full marketplace schema supporting homeowners, B2B property managers, and service professionals.

  ## New Tables
  - `profiles` - User profiles linked to Clerk user IDs (homeowners and property managers)
  - `professionals` - Service professional profiles with verification status
  - `service_categories` - Service taxonomy (aging-in-place, eco, standard)
  - `services` - Individual services with pricing
  - `job_posts` - Job postings by customers
  - `job_applications` - Pro bids/applications on jobs
  - `bookings` - Confirmed job bookings
  - `messages` - In-app chat messages
  - `reviews` - Customer reviews of professionals
  - `properties` - B2B property portfolio entries
  - `invoices` - Tax-compliant invoices separating labor/materials
  - `earnings` - Professional earnings tracking

  ## Security
  - RLS enabled on all tables
  - Policies scoped to authenticated users via Clerk user IDs stored in profiles
*/

-- Profiles table (homeowners and property managers)
CREATE TABLE IF NOT EXISTS profiles (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id text UNIQUE NOT NULL,
  email text NOT NULL,
  full_name text DEFAULT '',
  phone text DEFAULT '',
  address text DEFAULT '',
  postal_code text DEFAULT '',
  city text DEFAULT '',
  cvr_number text DEFAULT '',
  role text NOT NULL DEFAULT 'homeowner' CHECK (role IN ('homeowner', 'property_manager', 'admin')),
  avatar_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE profiles ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own profile"
  ON profiles FOR SELECT
  TO authenticated
  USING (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

CREATE POLICY "Users can insert own profile"
  ON profiles FOR INSERT
  TO authenticated
  WITH CHECK (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

CREATE POLICY "Users can update own profile"
  ON profiles FOR UPDATE
  TO authenticated
  USING (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'))
  WITH CHECK (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

-- Service categories
CREATE TABLE IF NOT EXISTS service_categories (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  icon text DEFAULT '',
  image_url text DEFAULT '',
  sort_order int DEFAULT 0,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE service_categories ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read service categories"
  ON service_categories FOR SELECT
  TO anon, authenticated
  USING (true);

-- Services
CREATE TABLE IF NOT EXISTS services (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  category_id uuid REFERENCES service_categories(id) ON DELETE CASCADE,
  name text NOT NULL,
  slug text UNIQUE NOT NULL,
  description text DEFAULT '',
  base_price_dkk numeric(10,2) DEFAULT 0,
  price_unit text DEFAULT 'hour' CHECK (price_unit IN ('hour', 'fixed', 'sqm')),
  is_tax_deductible boolean DEFAULT true,
  is_active boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE services ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read active services"
  ON services FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

-- Professionals
CREATE TABLE IF NOT EXISTS professionals (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  clerk_user_id text UNIQUE NOT NULL,
  email text NOT NULL,
  full_name text DEFAULT '',
  phone text DEFAULT '',
  bio text DEFAULT '',
  avatar_url text DEFAULT '',
  postal_code text DEFAULT '',
  city text DEFAULT '',
  cvr_number text DEFAULT '',
  service_radius_km int DEFAULT 25,
  hourly_rate_dkk numeric(10,2) DEFAULT 0,
  stripe_account_id text DEFAULT '',
  stripe_identity_verified boolean DEFAULT false,
  background_check_status text DEFAULT 'pending' CHECK (background_check_status IN ('pending', 'in_review', 'approved', 'rejected')),
  is_active boolean DEFAULT false,
  rating numeric(3,2) DEFAULT 0,
  total_reviews int DEFAULT 0,
  total_jobs_completed int DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE professionals ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Professionals can read own profile"
  ON professionals FOR SELECT
  TO authenticated
  USING (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

CREATE POLICY "Anyone can read active professionals"
  ON professionals FOR SELECT
  TO anon, authenticated
  USING (is_active = true);

CREATE POLICY "Professionals can insert own profile"
  ON professionals FOR INSERT
  TO authenticated
  WITH CHECK (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

CREATE POLICY "Professionals can update own profile"
  ON professionals FOR UPDATE
  TO authenticated
  USING (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'))
  WITH CHECK (clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub'));

-- Professional skill tags
CREATE TABLE IF NOT EXISTS professional_skills (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  professional_id uuid REFERENCES professionals(id) ON DELETE CASCADE,
  service_id uuid REFERENCES services(id) ON DELETE CASCADE,
  years_experience int DEFAULT 0,
  UNIQUE(professional_id, service_id)
);

ALTER TABLE professional_skills ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read professional skills"
  ON professional_skills FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Professionals can manage own skills"
  ON professional_skills FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM professionals p
      WHERE p.id = professional_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

-- Properties (B2B)
CREATE TABLE IF NOT EXISTS properties (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  name text NOT NULL,
  address text NOT NULL,
  postal_code text DEFAULT '',
  city text DEFAULT '',
  property_type text DEFAULT 'apartment' CHECK (property_type IN ('apartment', 'house', 'commercial', 'mixed')),
  unit_count int DEFAULT 1,
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now()
);

ALTER TABLE properties ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own properties"
  ON properties FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Users can insert own properties"
  ON properties FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Users can update own properties"
  ON properties FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

-- Job Posts
CREATE TABLE IF NOT EXISTS job_posts (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  property_id uuid REFERENCES properties(id) ON DELETE SET NULL,
  service_id uuid REFERENCES services(id) ON DELETE SET NULL,
  title text NOT NULL,
  description text DEFAULT '',
  address text DEFAULT '',
  postal_code text DEFAULT '',
  city text DEFAULT '',
  preferred_date date,
  preferred_time text DEFAULT '',
  estimated_duration_hours numeric(4,1) DEFAULT 1,
  budget_dkk numeric(10,2),
  photos text[] DEFAULT '{}',
  status text DEFAULT 'open' CHECK (status IN ('open', 'matched', 'in_progress', 'completed', 'cancelled')),
  is_urgent boolean DEFAULT false,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE job_posts ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own job posts"
  ON job_posts FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Users can insert own job posts"
  ON job_posts FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Users can update own job posts"
  ON job_posts FOR UPDATE
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  )
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Professionals can read open job posts"
  ON job_posts FOR SELECT
  TO authenticated
  USING (status = 'open');

-- Bookings
CREATE TABLE IF NOT EXISTS bookings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  job_post_id uuid REFERENCES job_posts(id) ON DELETE CASCADE,
  professional_id uuid REFERENCES professionals(id) ON DELETE CASCADE,
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  scheduled_date date NOT NULL,
  scheduled_time text DEFAULT '',
  duration_hours numeric(4,1) DEFAULT 1,
  labor_cost_dkk numeric(10,2) DEFAULT 0,
  materials_cost_dkk numeric(10,2) DEFAULT 0,
  platform_fee_dkk numeric(10,2) DEFAULT 0,
  total_dkk numeric(10,2) DEFAULT 0,
  status text DEFAULT 'confirmed' CHECK (status IN ('confirmed', 'in_progress', 'completed', 'cancelled', 'disputed')),
  stripe_payment_intent_id text DEFAULT '',
  stripe_transfer_id text DEFAULT '',
  notes text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

ALTER TABLE bookings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Professionals can read own bookings"
  ON bookings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM professionals pr
      WHERE pr.id = professional_id
      AND pr.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Users can insert bookings"
  ON bookings FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

-- Messages
CREATE TABLE IF NOT EXISTS messages (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) ON DELETE CASCADE,
  sender_clerk_id text NOT NULL,
  sender_type text NOT NULL CHECK (sender_type IN ('customer', 'professional')),
  content text NOT NULL,
  is_read boolean DEFAULT false,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE messages ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Booking participants can read messages"
  ON messages FOR SELECT
  TO authenticated
  USING (
    sender_clerk_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    OR EXISTS (
      SELECT 1 FROM bookings b
      JOIN profiles p ON p.id = b.profile_id
      WHERE b.id = booking_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
    OR EXISTS (
      SELECT 1 FROM bookings b
      JOIN professionals pr ON pr.id = b.professional_id
      WHERE b.id = booking_id
      AND pr.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Booking participants can send messages"
  ON messages FOR INSERT
  TO authenticated
  WITH CHECK (
    sender_clerk_id = (current_setting('request.jwt.claims', true)::json->>'sub')
  );

-- Reviews
CREATE TABLE IF NOT EXISTS reviews (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) ON DELETE CASCADE,
  professional_id uuid REFERENCES professionals(id) ON DELETE CASCADE,
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  rating int NOT NULL CHECK (rating BETWEEN 1 AND 5),
  comment text DEFAULT '',
  is_published boolean DEFAULT true,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE reviews ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can read published reviews"
  ON reviews FOR SELECT
  TO anon, authenticated
  USING (is_published = true);

CREATE POLICY "Users can insert own reviews"
  ON reviews FOR INSERT
  TO authenticated
  WITH CHECK (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

-- Invoices (Tax-compliant, separating labor and materials)
CREATE TABLE IF NOT EXISTS invoices (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  booking_id uuid REFERENCES bookings(id) ON DELETE CASCADE,
  invoice_number text UNIQUE NOT NULL,
  profile_id uuid REFERENCES profiles(id) ON DELETE CASCADE,
  professional_id uuid REFERENCES professionals(id) ON DELETE CASCADE,
  labor_cost_dkk numeric(10,2) DEFAULT 0,
  materials_cost_dkk numeric(10,2) DEFAULT 0,
  vat_dkk numeric(10,2) DEFAULT 0,
  total_dkk numeric(10,2) DEFAULT 0,
  tax_deductible_amount_dkk numeric(10,2) DEFAULT 0,
  skat_reported boolean DEFAULT false,
  skat_reference text DEFAULT '',
  issued_at timestamptz DEFAULT now(),
  due_at timestamptz,
  paid_at timestamptz
);

ALTER TABLE invoices ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Users can read own invoices"
  ON invoices FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM profiles p
      WHERE p.id = profile_id
      AND p.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

CREATE POLICY "Professionals can read own invoices"
  ON invoices FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM professionals pr
      WHERE pr.id = professional_id
      AND pr.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

-- Earnings (Professional payouts)
CREATE TABLE IF NOT EXISTS earnings (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  professional_id uuid REFERENCES professionals(id) ON DELETE CASCADE,
  booking_id uuid REFERENCES bookings(id) ON DELETE CASCADE,
  gross_amount_dkk numeric(10,2) DEFAULT 0,
  platform_commission_dkk numeric(10,2) DEFAULT 0,
  net_amount_dkk numeric(10,2) DEFAULT 0,
  stripe_payout_id text DEFAULT '',
  status text DEFAULT 'pending' CHECK (status IN ('pending', 'processing', 'paid', 'failed')),
  paid_at timestamptz,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE earnings ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Professionals can read own earnings"
  ON earnings FOR SELECT
  TO authenticated
  USING (
    EXISTS (
      SELECT 1 FROM professionals pr
      WHERE pr.id = professional_id
      AND pr.clerk_user_id = (current_setting('request.jwt.claims', true)::json->>'sub')
    )
  );

-- Seed service categories
INSERT INTO service_categories (name, slug, description, icon, sort_order) VALUES
  ('Aging-in-Place', 'aging-in-place', 'Bathroom safety, stair lifts, doorway widening for seniors', 'Heart', 1),
  ('Eco-Handyman', 'eco-handyman', 'Heat pump installation, solar panel prep, insulation upgrades', 'Leaf', 2),
  ('Standard Gigs', 'standard-gigs', 'IKEA assembly, painting, gardening, appliance repair', 'Wrench', 3)
ON CONFLICT (slug) DO NOTHING;

-- Seed services
INSERT INTO services (category_id, name, slug, description, base_price_dkk, price_unit, is_tax_deductible) VALUES
  ((SELECT id FROM service_categories WHERE slug = 'aging-in-place'), 'Bathroom Safety Installation', 'bathroom-safety', 'Grab bars, walk-in shower conversion, non-slip flooring', 850, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'aging-in-place'), 'Stair Lift Installation', 'stair-lift', 'Professional stair lift fitting and safety testing', 1200, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'aging-in-place'), 'Doorway Widening', 'doorway-widening', 'Widen doorways for wheelchair and walker accessibility', 950, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'eco-handyman'), 'Heat Pump Installation', 'heat-pump', 'Air-to-water and air-to-air heat pump systems', 1100, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'eco-handyman'), 'Solar Panel Preparation', 'solar-prep', 'Roof assessment and electrical prep for solar panels', 900, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'eco-handyman'), 'Insulation Upgrade', 'insulation', 'Loft, wall and floor insulation for energy efficiency', 750, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'standard-gigs'), 'IKEA Assembly', 'ikea-assembly', 'Professional furniture assembly for all IKEA products', 450, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'standard-gigs'), 'Interior Painting', 'painting', 'Professional interior painting and surface preparation', 500, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'standard-gigs'), 'Garden Maintenance', 'gardening', 'Lawn care, pruning, planting and garden design', 400, 'hour', true),
  ((SELECT id FROM service_categories WHERE slug = 'standard-gigs'), 'Appliance Repair', 'appliance-repair', 'Repair of washing machines, dishwashers, ovens and more', 650, 'hour', true)
ON CONFLICT (slug) DO NOTHING;

-- Indexes for performance
CREATE INDEX IF NOT EXISTS idx_profiles_clerk_user_id ON profiles(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_professionals_clerk_user_id ON professionals(clerk_user_id);
CREATE INDEX IF NOT EXISTS idx_job_posts_status ON job_posts(status);
CREATE INDEX IF NOT EXISTS idx_job_posts_postal_code ON job_posts(postal_code);
CREATE INDEX IF NOT EXISTS idx_bookings_profile_id ON bookings(profile_id);
CREATE INDEX IF NOT EXISTS idx_bookings_professional_id ON bookings(professional_id);
CREATE INDEX IF NOT EXISTS idx_messages_booking_id ON messages(booking_id);
CREATE INDEX IF NOT EXISTS idx_earnings_professional_id ON earnings(professional_id);
