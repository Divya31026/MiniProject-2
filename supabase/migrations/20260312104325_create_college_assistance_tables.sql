/*
  # College Assistance System - Database Schema

  ## New Tables
  
  ### `departments`
  - `id` (uuid, primary key) - Unique identifier for department
  - `name` (text) - Department name (e.g., "MSc Software Systems")
  - `code` (text) - Department code
  - `about` (text) - About the department description
  - `vision` (text) - Department vision statement
  - `mission` (text) - Department mission statement
  - `peo` (text) - Program Educational Objectives
  - `po` (text) - Program Outcomes
  - `pso` (text) - Program Specific Outcomes
  - `facilities` (text) - Department facilities description
  - `image_url` (text) - Department building image URL
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### `department_details`
  - `id` (uuid, primary key) - Unique identifier
  - `department_id` (uuid, foreign key) - References departments table
  - `head_of_department` (text) - HOD name
  - `hod_designation` (text) - HOD designation
  - `total_intake` (integer) - Student intake capacity
  - `phd_scholars` (text) - PhD count or status
  - `established_year` (integer) - Year of establishment
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ### `faculty`
  - `id` (uuid, primary key) - Unique identifier
  - `department_id` (uuid, foreign key) - References departments table
  - `name` (text) - Faculty member name
  - `designation` (text) - Faculty designation
  - `email` (text) - Faculty email
  - `phone` (text) - Faculty phone number
  - `specialization` (text) - Area of specialization
  - `photo_url` (text) - Faculty photograph URL
  - `qualifications` (text) - Educational qualifications
  - `experience_years` (integer) - Years of experience
  - `created_at` (timestamptz) - Record creation timestamp
  - `updated_at` (timestamptz) - Record update timestamp

  ## Security
  - Enable RLS on all tables
  - Add policies for public read access (as this is informational college data)
  - Future: Add admin policies for authenticated updates
*/

-- Create departments table
CREATE TABLE IF NOT EXISTS departments (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  name text NOT NULL,
  code text UNIQUE NOT NULL,
  about text DEFAULT '',
  vision text DEFAULT '',
  mission text DEFAULT '',
  peo text DEFAULT '',
  po text DEFAULT '',
  pso text DEFAULT '',
  facilities text DEFAULT '',
  image_url text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Create department_details table
CREATE TABLE IF NOT EXISTS department_details (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id uuid REFERENCES departments(id) ON DELETE CASCADE,
  head_of_department text DEFAULT '',
  hod_designation text DEFAULT '',
  total_intake integer DEFAULT 0,
  phd_scholars text DEFAULT 'N/A',
  established_year integer,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now(),
  UNIQUE(department_id)
);

-- Create faculty table
CREATE TABLE IF NOT EXISTS faculty (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id uuid REFERENCES departments(id) ON DELETE CASCADE,
  name text NOT NULL,
  designation text NOT NULL,
  email text DEFAULT '',
  phone text DEFAULT '',
  specialization text DEFAULT '',
  photo_url text DEFAULT '',
  qualifications text DEFAULT '',
  experience_years integer DEFAULT 0,
  display_order integer DEFAULT 0,
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable Row Level Security
ALTER TABLE departments ENABLE ROW LEVEL SECURITY;
ALTER TABLE department_details ENABLE ROW LEVEL SECURITY;
ALTER TABLE faculty ENABLE ROW LEVEL SECURITY;

-- Create policies for public read access
CREATE POLICY "Allow public read access to departments"
  ON departments
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read access to department_details"
  ON department_details
  FOR SELECT
  TO anon, authenticated
  USING (true);

CREATE POLICY "Allow public read access to faculty"
  ON faculty
  FOR SELECT
  TO anon, authenticated
  USING (true);

-- Create indexes for better query performance
CREATE INDEX IF NOT EXISTS idx_faculty_department ON faculty(department_id);
CREATE INDEX IF NOT EXISTS idx_department_details_dept ON department_details(department_id);
CREATE INDEX IF NOT EXISTS idx_faculty_display_order ON faculty(display_order);
