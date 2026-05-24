/*
  # Insert College Data
  
  This migration inserts all the college data including:
  - Department: M.Sc Software Systems
  - Department Details
  - All Faculty Members
*/

-- First, delete existing data to ensure clean insert
DELETE FROM faculty WHERE true;
DELETE FROM department_details WHERE true;
DELETE FROM departments WHERE code = 'MSCSS';

-- Insert department
INSERT INTO departments (name, code, about, vision, mission, peo, po, pso, facilities)
VALUES (
  'M.Sc Software Systems',
  'MSCSS',
  'The M.Sc. Software Systems program is a comprehensive postgraduate program designed to develop skilled software professionals with expertise in modern technologies and software engineering practices.',
  'To emerge as a center of excellence in Computer Technology education, fostering innovation, research, and entrepreneurship, while nurturing ethical and socially responsible technology leaders who contribute to the advancement of society.',
  'Provide comprehensive education integrating theory and practice. Promote research addressing real-world challenges. Cultivate industry-ready professionals through collaborations and experiential learning. Instill values of integrity, creativity, and lifelong learning.',
  '1. Apply foundational and advanced concepts of computer science and software engineering
2. Analyze complex computational problems and devise innovative solutions
3. Demonstrate proficiency in emerging technologies (AI, ML, Cloud, Cybersecurity)
4. Work effectively in multidisciplinary teams with leadership skills
5. Engage in continuous learning and adapt to industry trends
6. Uphold professional ethics and contribute to society',
  '1. Engineering Knowledge: Apply mathematics and engineering fundamentals
2. Problem Analysis: Identify and analyze complex problems
3. Design/Development: Design solutions meeting specified needs
4. Modern Tool Usage: Create and use appropriate engineering tools
5. Individual and Teamwork: Function as individual or team member
6. Communication: Communicate effectively about complex activities
7. Ethics: Apply ethical principles and professional responsibility
8. Lifelong Learning: Engage in continuous independent learning',
  '1. Demonstrate proficiency in programming and software development
2. Design and implement scalable software applications
3. Apply data structures and database management
4. Utilize emerging technologies (AI, ML, Cloud, IoT)
5. Analyze and address cybersecurity threats',
  'Software Development Lab, Database Management Lab, Cloud Computing Lab, Cybersecurity Lab, AI & Machine Learning Lab, Research & Innovation Center'
);

-- Get the inserted department ID and insert department details
INSERT INTO department_details (department_id, head_of_department, hod_designation, total_intake, phd_scholars, established_year)
SELECT id, 'Dr.R.C.Suganthe', 'Head of Department', 60, 'N/A', 2010
FROM departments WHERE code = 'MSCSS';

-- Insert faculty members one by one
INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'Dr.P.Balasubramanie', 'Senior Professor & Registrar', 'bala@kongu.ac.in', '+91-XXXXXXXXXX', 'Software Engineering, Database Systems', 'Ph.D in Computer Science', 20, 1 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'Dr.R.C.Suganthe', 'Senior Professor & Head', 'suganthe@kongu.ac.in', '+91-XXXXXXXXXX', 'Machine Learning, AI', 'Ph.D in Computer Science', 18, 2 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'Dr.P.Ananthi', 'Associate Professor', 'ananthi@kongu.ac.in', '+91-XXXXXXXXXX', 'Cloud Computing, Distributed Systems', 'Ph.D in Computer Science', 12, 3 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'Dr.T.Maragatham', 'Associate Professor', 'maragatham@kongu.ac.in', '+91-XXXXXXXXXX', 'Cybersecurity, Network Security', 'Ph.D in Computer Science', 11, 4 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'S.Deepa', 'Assistant Professor(SLG)', 'deepa@kongu.ac.in', '+91-XXXXXXXXXX', 'Web Development, Frontend Technologies', 'M.E Software Engineering', 6, 5 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'C.Jamunadevi', 'Assistant Professor(SLG)', 'jamunadevi@kongu.ac.in', '+91-XXXXXXXXXX', 'Data Structures, Algorithms', 'M.E Computer Science', 7, 6 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'M.Arumugam', 'Assistant Professor(SLG)', 'arumugam@kongu.ac.in', '+91-XXXXXXXXXX', 'Database Management Systems', 'M.Tech Computer Science', 5, 7 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'P.Yuvarani', 'Assistant Professor (SRG)', 'yuvarani@kongu.ac.in', '+91-XXXXXXXXXX', 'Object Oriented Programming', 'M.E Software Systems', 4, 8 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'K.Karthika', 'Assistant Professor (SRG)', 'karthika@kongu.ac.in', '+91-XXXXXXXXXX', 'Web Services, SOA', 'M.E Computer Science', 4, 9 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'Malathi Eswaran', 'Assistant Professor', 'malathi@kongu.ac.in', '+91-XXXXXXXXXX', 'Software Testing, Quality Assurance', 'M.E Software Engineering', 5, 10 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'C.Rukumani Khandhan', 'Assistant Professor', 'rukumani@kongu.ac.in', '+91-XXXXXXXXXX', 'Artificial Intelligence, Expert Systems', 'M.Tech Artificial Intelligence', 6, 11 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'A.Vijay', 'Assistant Professor', 'vijay@kongu.ac.in', '+91-XXXXXXXXXX', 'Mobile Application Development', 'M.E Computer Science', 4, 12 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'S.Varshini', 'Assistant Professor', 'varshini@kongu.ac.in', '+91-XXXXXXXXXX', 'IoT, Embedded Systems', 'M.E Embedded Systems', 3, 13 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'B.Sathiyapriya', 'Assistant Professor', 'sathiyapriya@kongu.ac.in', '+91-XXXXXXXXXX', 'Big Data Analytics', 'M.Tech Data Science', 3, 14 FROM departments WHERE code = 'MSCSS';

INSERT INTO faculty (department_id, name, designation, email, phone, specialization, qualifications, experience_years, display_order)
SELECT id, 'A.Srithar', 'Assistant Professor', 'srithar@kongu.ac.in', '+91-XXXXXXXXXX', 'Cloud Technologies, DevOps', 'M.E Computer Science', 2, 15 FROM departments WHERE code = 'MSCSS';
