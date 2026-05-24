/*
  # Create Courses Table and Insert Data for M.Sc Software Systems
  
  M.Sc Software Systems - 5 Year Course (10 Semesters)
  Currently adding: Semester 1 & 3 (as shown in provided images)
*/

-- Create courses table
CREATE TABLE IF NOT EXISTS courses (
  id uuid PRIMARY KEY DEFAULT gen_random_uuid(),
  department_id uuid REFERENCES departments(id) ON DELETE CASCADE,
  course_code text UNIQUE NOT NULL,
  course_title text NOT NULL,
  semester integer NOT NULL,
  course_type text DEFAULT 'Theory', -- Theory, Practical, Employability
  credits integer DEFAULT 0,
  hours_per_week integer DEFAULT 0,
  max_marks integer DEFAULT 100,
  ca_marks integer DEFAULT 40,
  ese_marks integer DEFAULT 60,
  description text DEFAULT '',
  created_at timestamptz DEFAULT now(),
  updated_at timestamptz DEFAULT now()
);

-- Enable RLS
ALTER TABLE courses ENABLE ROW LEVEL SECURITY;

-- Create policy for public read access
CREATE POLICY "Enable read access for all users"
  ON courses
  FOR SELECT
  USING (true);

-- Grant permissions
GRANT SELECT ON courses TO anon;

-- Insert courses for SEMESTER 1
INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST11', 'Communicative English - I', 1, 'Theory', 3, 3, 100, 40, 60, 'Fundamentals of communication, language skills, technical writing'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST12', 'Applied Mathematics', 1, 'Theory', 3, 3, 100, 40, 60, 'Linear algebra, calculus, mathematical methods for computer science'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST13', 'Programming in C', 1, 'Theory', 3, 3, 100, 40, 60, 'C programming fundamentals, data types, control structures, functions'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST14', 'Digital Principles and Logic Design', 1, 'Theory', 3, 3, 100, 40, 60, 'Digital logic, boolean algebra, combinational circuits, sequential circuits'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISC11', 'Foundations of IT', 1, 'Theory', 4, 4, 100, 50, 50, 'Computer organization, operating systems, networking basics'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL11', 'Communicative English - I Laboratory', 1, 'Practical', 1, 2, 100, 60, 40, 'Practical communication skills, presentation skills'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL12', 'Programming in C Laboratory', 1, 'Practical', 2, 2, 100, 100, 0, 'Hands-on C programming practice, coding assignments'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL13', 'Digital Principles and Logic Design Laboratory', 1, 'Practical', 1, 2, 100, 60, 40, 'Logic circuit design, simulation, digital systems'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24VEC12', 'Yoga and Values for Holistic Development', 1, 'Employability', 1, 1, 100, 100, 0, 'Personal development, wellness, professional ethics'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24MMT13', 'Quantitative Aptitude - I', 1, 'Employability', 0, 1, 100, 100, 0, 'Mathematical problem solving, analytical skills'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24MMT15', 'Student Induction Program', 1, 'Employability', 0, 1, 100, 100, 0, 'Campus orientation, professional development'
FROM departments WHERE code = 'MSCSS';

-- Insert courses for SEMESTER 2
INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST21', 'Communicative English - II', 2, 'Theory', 3, 3, 100, 40, 60, 'Advanced communication skills, technical and business communication'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISC21', 'Probability and Statistics', 2, 'Theory', 3, 3, 100, 40, 60, 'Probability theory, random variables, distributions, statistical inference'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST22', 'Programming and Linear Data Structures', 2, 'Theory', 3, 3, 100, 40, 60, 'Arrays, linked lists, stacks, queues, searching and sorting algorithms'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST23', 'Object Oriented Programming using C++', 2, 'Theory', 3, 3, 100, 40, 60, 'Classes and objects, inheritance, polymorphism, templates, exception handling'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISC22', 'Web Programming', 2, 'Theory', 3, 3, 100, 40, 60, 'HTML, CSS, client-side scripting, basic web application development'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL21', 'Communicative English - II Laboratory', 2, 'Practical', 1, 2, 100, 60, 40, 'Laboratory practice in communication and presentation skills'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL22', 'Programming and Linear Data Structures Laboratory', 2, 'Practical', 2, 2, 100, 100, 0, 'Implementation of linear data structures and related algorithms'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL23', 'Object Oriented Programming using C++ Laboratory', 2, 'Practical', 2, 2, 100, 100, 0, 'Hands-on OOP programming and mini applications in C++'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24MMT22', 'Quantitative Aptitude - II', 2, 'Employability', 0, 1, 100, 100, 0, 'Aptitude, logical reasoning and problem solving for employability'
FROM departments WHERE code = 'MSCSS';

-- Insert courses for SEMESTER 3
INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST31', 'Java Programming', 3, 'Theory', 3, 3, 100, 40, 60, 'Java fundamentals, OOP concepts, exception handling, collections framework'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST32', 'Data Structures', 3, 'Theory', 3, 3, 100, 40, 60, 'Advanced data structures, trees, graphs, hash tables, algorithm complexity analysis'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISC31', 'UNIX and Shell Programming', 3, 'Theory', 4, 4, 100, 50, 50, 'UNIX fundamentals, shell scripting, system programming, file management'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST33', 'Operating Systems', 3, 'Theory', 3, 3, 100, 40, 60, 'Process management, memory management, file systems, synchronization, deadlocks'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST34', 'Design Thinking', 3, 'Theory', 3, 3, 100, 40, 60, 'Problem solving, innovation, design methodology, user-centric approach'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST35', 'Computer Organization', 3, 'Theory', 3, 3, 100, 40, 60, 'CPU architecture, memory hierarchy, instruction set, processor design'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL31', 'Java Programming Laboratory', 3, 'Practical', 2, 2, 100, 100, 0, 'Hands-on Java programming, project development'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL32', 'Data Structures Laboratory', 3, 'Practical', 2, 2, 100, 100, 0, 'Implementation of data structures, algorithm coding'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISP31', 'Mini Project - I', 3, 'Practical', 1, 1, 100, 100, 0, 'Real-world project application of semester concepts'
FROM departments WHERE code = 'MSCSS';

-- Insert courses for SEMESTER 4
INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST41', 'Python Programming', 4, 'Theory', 3, 3, 100, 40, 60, 'Python syntax, data structures, functions, modules, file handling'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST42', 'Database Management Systems', 4, 'Theory', 3, 3, 100, 40, 60, 'Relational databases, SQL, normalization, transactions, indexing'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST43', 'Software Engineering', 4, 'Theory', 3, 3, 100, 40, 60, 'Software development life cycle, requirements, design, testing, maintenance'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST44', 'Design and Analysis of Algorithms', 4, 'Theory', 3, 3, 100, 40, 60, 'Algorithm techniques, complexity analysis, greedy, divide-and-conquer, dynamic programming'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24IST45', 'Computer Networks', 4, 'Theory', 3, 3, 100, 40, 60, 'OSI model, TCP/IP, routing, switching, network protocols, security basics'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL41', 'Python Programming Laboratory', 4, 'Practical', 2, 2, 100, 100, 0, 'Hands-on Python programming, scripting, mini applications'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISL42', 'Database Management Systems Laboratory', 4, 'Practical', 2, 2, 100, 60, 40, 'SQL queries, schema design, transaction implementation'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24AEGL42', 'Communication Skills Laboratory', 4, 'Practical', 1, 2, 100, 60, 40, 'Advanced communication, group discussion, interviews, presentations'
FROM departments WHERE code = 'MSCSS';

INSERT INTO courses (department_id, course_code, course_title, semester, course_type, credits, hours_per_week, max_marks, ca_marks, ese_marks, description)
SELECT id, '24ISP41', 'Mini Project - II', 4, 'Practical', 1, 1, 100, 100, 0, 'Project-based learning applying Semester 4 concepts'
FROM departments WHERE code = 'MSCSS';
