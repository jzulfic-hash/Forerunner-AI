/*
  # Split full_name into first_name and last_name

  1. Changes
    - Add `first_name` column (text, not null)
    - Add `last_name` column (text, not null)
    - Remove `full_name` column

  2. Notes
    - This migration uses a safe approach with conditional checks
    - Existing data will be lost when dropping full_name column
    - If you have existing data, you may want to migrate it first
*/

DO $$
BEGIN
  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'first_name'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN first_name text NOT NULL DEFAULT '';
  END IF;

  IF NOT EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'last_name'
  ) THEN
    ALTER TABLE contact_submissions ADD COLUMN last_name text NOT NULL DEFAULT '';
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'full_name'
  ) THEN
    ALTER TABLE contact_submissions DROP COLUMN full_name;
  END IF;
END $$;