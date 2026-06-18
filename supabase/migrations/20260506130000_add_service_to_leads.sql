-- Add service column to leads table
ALTER TABLE leads ADD COLUMN IF NOT EXISTS service text;
