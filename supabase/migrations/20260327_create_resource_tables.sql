-- Create tables to store question papers and study materials for the chatbot

CREATE TABLE IF NOT EXISTS question_papers (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  course_code text,
  course_title text,
  semester integer,
  paper_no integer,
  file_path text NOT NULL,
  created_at timestamptz DEFAULT now()
);

CREATE TABLE IF NOT EXISTS study_materials (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  title text NOT NULL,
  topic text,
  file_path text NOT NULL,
  created_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE question_papers ENABLE ROW LEVEL SECURITY;
ALTER TABLE study_materials ENABLE ROW LEVEL SECURITY;

-- Public read access policies
CREATE POLICY "Enable read access for all users on question_papers"
  ON question_papers
  FOR SELECT
  USING (true);

CREATE POLICY "Enable read access for all users on study_materials"
  ON study_materials
  FOR SELECT
  USING (true);

-- Grant permissions
GRANT SELECT ON question_papers TO anon;
GRANT SELECT ON study_materials TO anon;

-- Seed data for 4th semester theory question papers (excluding Python Programming)
INSERT INTO question_papers (course_code, course_title, semester, paper_no, file_path)
VALUES
  ('24IST45', 'Computer Networks', 4, 1, '/pdf%20files/question%20paper%20and%20material/cn1.pdf'),
  ('24IST45', 'Computer Networks', 4, 2, '/pdf%20files/question%20paper%20and%20material/cn2.pdf'),
  ('24IST42', 'Database Management Systems', 4, 1, '/pdf%20files/question%20paper%20and%20material/dbms1.pdf'),
  ('24IST42', 'Database Management Systems', 4, 2, '/pdf%20files/question%20paper%20and%20material/dbms2.pdf'),
  ('24IST43', 'Software Engineering', 4, 1, '/pdf%20files/question%20paper%20and%20material/se1.pdf'),
  ('24IST43', 'Software Engineering', 4, 2, '/pdf%20files/question%20paper%20and%20material/se2.pdf'),
  ('24IST44', 'Design and Analysis of Algorithms', 4, 1, '/pdf%20files/question%20paper%20and%20material/daa1.pdf'),
  ('24IST44', 'Design and Analysis of Algorithms', 4, 2, '/pdf%20files/question%20paper%20and%20material/daa2.pdf');

-- Seed data for study materials (public HTML files)
INSERT INTO study_materials (title, topic, file_path)
VALUES
  ('Basics of PHP', 'Web Programming / PHP', '/BASICS%20OF%20PHP.html'),
  ('Web Technology - Bootstrap 5', 'Web Technology / Bootstrap', '/WEB%20TECH-BOOTSTRAP5.html');
