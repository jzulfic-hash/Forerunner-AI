/*
  # Set Adelaide timezone for created_at timestamps

  1. Changes
    - Modify created_at column default to use Adelaide, Australia timezone
    - This ensures all new records automatically use Adelaide time

  2. Notes
    - The timestamp is stored as timestamptz (timestamp with timezone) which preserves the timezone information
    - The default now() function will be evaluated in the Australia/Adelaide timezone
*/

ALTER TABLE contact_submissions 
  ALTER COLUMN created_at SET DEFAULT (now() AT TIME ZONE 'Australia/Adelaide');