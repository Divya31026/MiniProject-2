/*
  # Fix RLS Policies for Public Access
  
  Drop and recreate policies to allow proper public read access
*/

-- Drop existing policies if they exist
DROP POLICY IF EXISTS "Allow public read access to departments" ON departments;
DROP POLICY IF EXISTS "Allow public read access to department_details" ON department_details;
DROP POLICY IF EXISTS "Allow public read access to faculty" ON faculty;

-- Recreate with proper public access
CREATE POLICY "Enable read access for all users"
  ON departments
  FOR SELECT
  USING (true);

CREATE POLICY "Enable read access for all users"
  ON department_details
  FOR SELECT
  USING (true);

CREATE POLICY "Enable read access for all users"
  ON faculty
  FOR SELECT
  USING (true);

-- Grant permissions to anon role
GRANT SELECT ON departments TO anon;
GRANT SELECT ON department_details TO anon;
GRANT SELECT ON faculty TO anon;
