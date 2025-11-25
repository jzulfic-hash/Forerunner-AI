/*
  # Make bottleneck and current_tools optional

  1. Changes
    - Alter `bottleneck` column to allow NULL values (no longer required in form)
    - Alter `current_tools` column to allow NULL values (no longer required in form)
  
  2. Reason
    - Form has been simplified to remove these fields as required inputs
    - Existing data will remain intact
    - New submissions can proceed without these fields
*/

DO $$
BEGIN
  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'bottleneck'
  ) THEN
    ALTER TABLE contact_submissions ALTER COLUMN bottleneck DROP NOT NULL;
  END IF;

  IF EXISTS (
    SELECT 1 FROM information_schema.columns
    WHERE table_name = 'contact_submissions' AND column_name = 'current_tools'
  ) THEN
    ALTER TABLE contact_submissions ALTER COLUMN current_tools DROP NOT NULL;
  END IF;
END $$;
