/*
  # Create leads table for luxury concierge lead capture

  ## Summary
  New table to store leads from the hero section and contact page.

  ## New Tables
  - `leads`
    - `id` (uuid, primary key)
    - `contact_info` (text, not null) - Stores email or phone
    - `message` (text) - Optional message from contact page
    - `source` (text) - e.g., 'hero_capture', 'contact_page'
    - `language` (text) - 'da' or 'en'
    - `created_at` (timestamptz)
*/

CREATE TABLE IF NOT EXISTS leads (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  contact_info text NOT NULL,
  message text,
  source text,
  language text,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE leads ENABLE ROW LEVEL SECURITY;

-- Allow anyone (anon and authenticated) to submit leads
CREATE POLICY "Anyone can insert leads"
  ON leads FOR INSERT
  TO anon, authenticated
  WITH CHECK (true);

-- Only authenticated users (admins) can read leads
-- In a real scenario, we'd have an admin role, but for now we'll allow authenticated
CREATE POLICY "Authenticated users can read leads"
  ON leads FOR SELECT
  TO authenticated
  USING (true);
