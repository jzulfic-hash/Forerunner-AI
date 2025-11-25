/*
  # Create contact submissions table

  1. New Tables
    - `contact_submissions`
      - `id` (uuid, primary key) - Unique identifier for each submission
      - `full_name` (text) - Contact's full name
      - `business_name` (text) - Name of the business
      - `email` (text) - Contact email address
      - `phone_number` (text) - Contact phone number
      - `website` (text) - Business website URL
      - `bottleneck` (text) - Description of the business bottleneck
      - `current_tools` (text) - Current tools or software being used
      - `team_size` (text) - Size of the team
      - `created_at` (timestamptz) - Timestamp when submission was created

  2. Security
    - Enable RLS on `contact_submissions` table
    - Add policy for inserting contact submissions (public access)
    - Add policy for authenticated users to read all submissions
*/

CREATE TABLE IF NOT EXISTS contact_submissions (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  full_name text NOT NULL,
  business_name text NOT NULL,
  email text NOT NULL,
  phone_number text NOT NULL,
  website text DEFAULT '',
  bottleneck text NOT NULL,
  current_tools text DEFAULT '',
  team_size text NOT NULL,
  created_at timestamptz DEFAULT now()
);

ALTER TABLE contact_submissions ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Anyone can submit contact form"
  ON contact_submissions
  FOR INSERT
  TO anon
  WITH CHECK (true);

CREATE POLICY "Authenticated users can read all submissions"
  ON contact_submissions
  FOR SELECT
  TO authenticated
  USING (true);