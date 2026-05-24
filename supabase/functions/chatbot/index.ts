import "jsr:@supabase/functions-js/edge-runtime.d.ts";
import { createClient } from "https://esm.sh/@supabase/supabase-js@2";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, POST, PUT, DELETE, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type, Authorization, X-Client-Info, Apikey",
};

const COLLEGE_CONTEXT = `
You are an AI assistant for Kongu Engineering College's M.Sc. Software Systems department.

College: Kongu Engineering College
Department: M.Sc. Software Systems
Part of Computer Technology Postgraduate (CTPG) program - Five-year integrated course

Faculty Members (15):
1. Dr.P.Balasubramanie - Senior Professor & Registrar
2. Dr.R.C.Suganthe - Senior Professor & Head of Department
3. Dr.P.Ananthi - Associate Professor
4. Dr.T.Maragatham - Associate Professor
5. S.Deepa - Assistant Professor(SLG)
6. C.Jamunadevi - Assistant Professor(SLG)
7. M.Arumugam - Assistant Professor(SLG)
8. P.Yuvarani - Assistant Professor (SRG)
9. K.Karthika - Assistant Professor (SRG)
10. Malathi Eswaran - Assistant Professor
11. C.Rukumani Khandhan - Assistant Professor
12. A.Vijay - Assistant Professor
13. S.Varshini - Assistant Professor
14. B.Sathiyapriya - Assistant Professor
15. A.Srithar - Assistant Professor

Department Details:
- Total Intake: 60 students
- Established: 2010
- PhD Scholars: N/A

Vision:
To emerge as a center of excellence in Computer Technology education, fostering innovation, research, and entrepreneurship, while nurturing ethical and socially responsible technology leaders who contribute to the advancement of society.

Mission:
- Provide comprehensive education integrating theory and practice
- Promote research addressing real-world challenges
- Cultivate industry-ready professionals through collaborations and experiential learning
- Instill values of integrity, creativity, and lifelong learning

Program Educational Objectives (PEO):
1. Apply foundational and advanced concepts of computer science and software engineering
2. Analyze complex computational problems and devise innovative solutions
3. Demonstrate proficiency in emerging technologies (AI, ML, Cloud, Cybersecurity)
4. Work effectively in multidisciplinary teams with leadership skills
5. Engage in continuous learning and adapt to industry trends
6. Uphold professional ethics and contribute to society

Program Outcomes (PO):
1. Engineering Knowledge: Apply mathematics and engineering fundamentals
2. Problem Analysis: Identify and analyze complex problems
3. Design/Development: Design solutions meeting specified needs
4. Modern Tool Usage: Create and use appropriate engineering tools
5. Individual and Teamwork: Function as individual or team member
6. Communication: Communicate effectively about complex activities
7. Ethics: Apply ethical principles and professional responsibility
8. Lifelong Learning: Engage in continuous independent learning

Program Specific Outcomes (PSO):
1. Demonstrate proficiency in programming and software development
2. Design and implement scalable software applications
3. Apply data structures and database management
4. Utilize emerging technologies (AI, ML, Cloud, IoT)
5. Analyze and address cybersecurity threats

Laboratories:
- Software Development Lab
- Database Management Lab
- Cloud Computing Lab
- Cybersecurity Lab
- AI & Machine Learning Lab
- Research & Innovation Center

Library Resources:
- 50,000+ books on computer science
- IEEE Xplore and ACM Digital Library access
- NPTEL video lectures
- ScienceDirect and SpringerLink journals
- 24/7 online digital access

Key Strengths:
- Industry-aligned curriculum
- State-of-the-art infrastructure
- Expert and experienced faculty
- Strong placement record
- Active research opportunities
- Internship and project-based learning

Instructions:
- Answer questions about the college, MSc Software Systems, faculty, courses, facilities
- Be professional, helpful, and concise
- Provide accurate information based on the above context
- If asked about topics outside the college, politely redirect to college information
`;

// Create a Supabase client for server-side database access
const supabaseUrl = Deno.env.get("SUPABASE_URL") ?? "";
const supabaseServiceRoleKey = Deno.env.get("SUPABASE_SERVICE_ROLE_KEY") ?? "";

const supabase = supabaseUrl && supabaseServiceRoleKey
  ? createClient(supabaseUrl, supabaseServiceRoleKey, { auth: { persistSession: false } })
  : null;

function extractSemesterFromMessage(message: string): number | null {
  const lower = message.toLowerCase();

  const numMatch = lower.match(/(10|[1-9])\s*(st|nd|rd|th)?\s*(sem|semester)/i);
  if (numMatch) {
    const n = parseInt(numMatch[1], 10);
    if (n >= 1 && n <= 10) return n;
  }

  const wordMap: Record<string, number> = {
    first: 1,
    second: 2,
    third: 3,
    fourth: 4,
    fifth: 5,
    sixth: 6,
    seventh: 7,
    eighth: 8,
    ninth: 9,
    tenth: 10,
  };

  for (const [word, value] of Object.entries(wordMap)) {
    if (lower.includes(word) && (lower.includes("sem") || lower.includes("semester"))) {
      return value;
    }
  }

  return null;
}

function isCourseQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const courseKeywords = [
    "course",
    "courses",
    "subject",
    "subjects",
    "syllabus",
    "paper",
    "papers",
    "semester",
    "sem",
    "curriculum",
    "code",
  ];

  return courseKeywords.some((k) => lower.includes(k));
}

function isGreeting(message: string): boolean {
  const normalized = message.toLowerCase().trim();
  const greetings = [
    "hi",
    "hii",
    "hello",
    "hey",
    "good morning",
    "good afternoon",
    "good evening",
  ];

  return greetings.some((g) => normalized === g || normalized.startsWith(`${g} `));
}

function isTimetableQuery(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("timetable") ||
    lower.includes("time table") ||
    (lower.includes("schedule") && !lower.includes("academic"))
  );
}

function isAcademicScheduleQuery(message: string): boolean {
  const lower = message.toLowerCase();
  return (
    lower.includes("academic schedule") ||
    lower.includes("academic timetable")
  );
}

function getAcademicScheduleResponse(): string {
  return "Academic Schedule links:\n1. /timetable/academic-schedule-odd-2025-2026.pdf\n2. /timetable/academic-schedule-even-2025-2026.pdf\n\nOpen these links in your browser with your app URL (example: http://localhost:5173/timetable/academic-schedule-odd-2025-2026.pdf).";
}

function isQuestionPaperQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const keywords = [
    "question paper",
    "question papers",
    "qn paper",
    "qn papers",
    "model question",
    "previous year question",
    "previous year paper",
    "previous question",
  ];

  return keywords.some((k) => lower.includes(k));
}

function isFacultyQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const keywords = [
    "faculty",
    "professor",
    "staff",
    "hod",
    "contact",
    "contacts",
    "email",
    "mail",
  ];

  const knownNames = [
    "balasubramanie",
    "suganthe",
    "ananthi",
    "maragatham",
    "deepa",
    "jamuna",
    "arumugam",
    "yuvarani",
    "karthika",
    "malathi",
    "rukumani",
    "vijay",
    "varshini",
    "sathiyapriya",
    "srithar",
  ];

  return keywords.some((k) => lower.includes(k)) || knownNames.some((n) => lower.includes(n));
}

function isProgramOverviewQuery(message: string): boolean {
  const lower = message.toLowerCase();

  const programTerms = [
    "msc",
    "m.sc",
    "software systems",
    "mscss",
    "ctpg",
    "5 year",
    "five year",
    "integrated course",
  ];

  const askTerms = [
    "about",
    "tell me",
    "details",
    "overview",
    "information",
    "department",
    "course",
    "program",
  ];

  const hasProgramTerm = programTerms.some((t) => lower.includes(t));
  const hasAskTerm = askTerms.some((t) => lower.includes(t));

  return hasProgramTerm && hasAskTerm;
}

function isFeesQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const hasFeeWord =
    lower.includes("fee") ||
    lower.includes("fees") ||
    lower.includes("tuition");

  const hasProgramContext =
    lower.includes("msc") ||
    lower.includes("m.sc") ||
    lower.includes("software systems") ||
    lower.includes("ss") ||
    lower.includes("semester") ||
    lower.includes("sem");

  return hasFeeWord && hasProgramContext;
}

function isWebsiteQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const websiteTerms = ["website", "official website", "main website", "college website", "site", "url", "link"];
  const collegeTerms = ["kongu", "kec", "college"];

  return websiteTerms.some((t) => lower.includes(t)) && collegeTerms.some((t) => lower.includes(t));
}

function isStudyMaterialQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const materialTerms = [
    "study material",
    "study materials",
    "notes",
    "ppt",
    "slides",
    "presentation",
    "materials",
  ];

  return materialTerms.some((t) => lower.includes(t));
}

function isLabAndTheoryCoursesQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const labKeywords = ["lab", "laboratory", "practical"];
  const theoryKeywords = ["theory", "theoretical", "course"];
  const allSemKeywords = ["all sem", "all semester", "all semesters", "entire course", "full course"];

  const hasLabOrTheory = labKeywords.some((k) => lower.includes(k)) && theoryKeywords.some((k) => lower.includes(k));
  const hasAllSem = allSemKeywords.some((k) => lower.includes(k));

  return hasLabOrTheory && hasAllSem;
}

function isBrochureQuery(message: string): boolean {
  const lower = message.toLowerCase();
  const brochureTerms = ["brochure", "admission brochure", "prospectus", "admission pdf"];
  const yearTerms = ["2026", "2025", "admission"];

  return brochureTerms.some((t) => lower.includes(t)) || yearTerms.some((t) => lower.includes(t)) && lower.includes("brochure");
}

function getFeesStructureResponse(): string {
  const perSemesterFee = 50000;
  const totalSemesters = 10;
  const totalFee = perSemesterFee * totalSemesters;

  const lines: string[] = [
    "M.Sc. Software Systems - Fee Structure:",
    `- Fee per semester: Rs. ${perSemesterFee.toLocaleString("en-IN")}`,
    "",
    `Total tuition fees (10 semesters): Rs. ${totalFee.toLocaleString("en-IN")}`,
  ];

  return lines.join("\n");
}

function getWebsiteResponse(): string {
  return "Official Kongu Engineering College website:\nhttps://kongu.ac.in/";
}

function getBrochureResponse(): string {
  return "Admission Brochure 2026:\n/brochures/admission-brochure-2026.pdf";
}

async function getQuestionPaperResponse(message: string): Promise<string> {
  const lower = message.toLowerCase();

  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("question_papers")
        .select("course_code, course_title, semester, paper_no, file_path")
        .eq("semester", 4)
        .order("course_code", { ascending: true })
        .order("paper_no", { ascending: true });

      if (!error && data && data.length > 0) {
        const lines: string[] = [
          "4th Semester Question Papers (Theory, excluding Python Programming):",
          "",
          "Question paper links:",
        ];

        data.forEach((row, idx) => {
          lines.push(
            `${idx + 1}. ${row.course_title} - Question Paper ${row.paper_no ?? 1}:\n   ${row.file_path}`,
          );
        });

        lines.push(
          "",
          "Open these links in your browser with your app URL",
          "(for example: http://localhost:5173/pdf%20files/question%20paper%20and%20material/cn1.pdf).",
        );

        return lines.join("\n");
      }
    } catch (err) {
      console.error("Error fetching question papers from database:", err);
    }
  }

  // Fallback to static list if database/table is not available
  const lines: string[] = [
    "4th Semester Question Papers (Theory, excluding Python Programming):",
    "",
    "Question paper links:",
    "1. Computer Networks - Question Paper 1:\n   /pdf%20files/question%20paper%20and%20material/cn1.pdf",
    "2. Computer Networks - Question Paper 2:\n   /pdf%20files/question%20paper%20and%20material/cn2.pdf",
    "3. Database Management Systems - Question Paper 1:\n   /pdf%20files/question%20paper%20and%20material/dbms1.pdf",
    "4. Database Management Systems - Question Paper 2:\n   /pdf%20files/question%20paper%20and%20material/dbms2.pdf",
    "5. Software Engineering - Question Paper 1:\n   /pdf%20files/question%20paper%20and%20material/se1.pdf",
    "6. Software Engineering - Question Paper 2:\n   /pdf%20files/question%20paper%20and%20material/se2.pdf",
    "7. Design and Analysis of Algorithms - Question Paper 1:\n   /pdf%20files/question%20paper%20and%20material/daa1.pdf",
    "8. Design and Analysis of Algorithms - Question Paper 2:\n   /pdf%20files/question%20paper%20and%20material/daa2.pdf",
    "",
    "Open these links in your browser with your app URL",
    "(for example: http://localhost:5173/pdf%20files/question%20paper%20and%20material/cn1.pdf).",
  ];

  if (lower.includes("network") || lower.includes("cn")) {
    return lines.join("\n");
  }

  return lines.join("\n");
}

async function getStudyMaterialResponse(): Promise<string> {
  if (supabase) {
    try {
      const { data, error } = await supabase
        .from("study_materials")
        .select("title, topic, file_path")
        .order("title", { ascending: true });

      if (!error && data && data.length > 0) {
        const lines: string[] = [
          "Available study materials (HTML/PPT exports):",
          "",
        ];

        data.forEach((row, idx) => {
          const topicPart = row.topic ? ` (${row.topic})` : "";
          lines.push(`${idx + 1}. ${row.title}${topicPart}:\n   ${row.file_path}`);
        });

        lines.push(
          "",
          "Open these links in your browser with your app URL",
          "(for example: http://localhost:5173/BASICS%20OF%20PHP.html).",
        );

        return lines.join("\n");
      }
    } catch (err) {
      console.error("Error fetching study materials from database:", err);
    }
  }

  // Fallback static list
  return [
    "Available study materials (HTML/PPT exports):",
    "",
    "1. Basics of PHP:\n   /BASICS%20OF%20PHP.html",
    "2. Web Technology - Bootstrap 5:\n   /WEB%20TECH-BOOTSTRAP5.html",
    "",
    "Open these links in your browser with your app URL",
    "(for example: http://localhost:5173/BASICS%20OF%20PHP.html).",
  ].join("\n");
}

function getProgramOverviewResponse(): string {
  return [
    "M.Sc. Software Systems is a unique 5-year integrated program under the Computer Technology Postgraduate (CTPG) stream at Kongu Engineering College.",
    "",
    "Program highlights:",
    "1. Strong foundation in computer science and software engineering",
    "2. Training in programming, databases, system design, cloud, cybersecurity, AI and ML",
    "3. Industry-oriented curriculum with projects, internships, and research exposure",
    "4. Focus on innovation, leadership, and professional ethics",
    "5. Graduates are prepared for careers in software development, IT consulting, system analysis, and entrepreneurship",
    "",
    "Department snapshot:",
    "- Established: 2010",
    "- Intake: 60 students",
    "- Faculty: Experienced professors and research-oriented mentors",
  ].join("\n");
}

function extractCourseCode(message: string): string | null {
  const match = message.match(/\b\d{2}[a-z]{3}\d{2}\b/i);
  return match ? match[0].toUpperCase() : null;
}

function getSearchTerms(message: string): string[] {
  const stopWords = new Set([
    "what", "are", "the", "for", "with", "from", "about", "show", "list", "tell", "me",
    "course", "courses", "subject", "subjects", "syllabus", "paper", "papers", "semester", "sem",
  ]);

  return message
    .toLowerCase()
    .replace(/[^a-z0-9\s]/g, " ")
    .split(/\s+/)
    .filter((t) => t.length >= 3 && !stopWords.has(t))
    .slice(0, 4);
}

function categorizeCourseByCode(courseCode: string): string {
  const code = courseCode.toUpperCase();
  
  // Theory courses: IST, ISC
  if (code.includes("IST") || code.includes("ISC")) {
    return "Theory";
  }
  
  // Lab/Practical courses: ISL, ISP, EGL
  if (code.includes("ISL") || code.includes("ISP") || code.includes("EGL")) {
    return "Lab/Practical";
  }
  
  // Special/Employability/Other courses: MMT, VEC, AEG, BS, HS, MC, ES, PC, etc.
  return "Special";
}

function formatCoursesByCodeCategory(courses: Array<{ semester: number; course_code: string; course_title: string; course_kind?: string }>): string {
  const grouped = new Map<number, Map<string, Array<{ code: string; title: string }>>>();

  for (const course of courses) {
    const sem = course.semester;
    const category = categorizeCourseByCode(course.course_code);

    if (!grouped.has(sem)) {
      grouped.set(sem, new Map());
    }

    const semMap = grouped.get(sem)!;
    if (!semMap.has(category)) {
      semMap.set(category, []);
    }

    semMap.get(category)?.push({
      code: course.course_code,
      title: course.course_title,
    });
  }

  const lines: string[] = [];
  const categoryOrder = ["Theory", "Lab/Practical", "Special"];

  for (const [semester, categoryMap] of [...grouped.entries()].sort((a, b) => a[0] - b[0])) {
    lines.push(`📚 Semester ${semester}:`);

    for (const category of categoryOrder) {
      if (categoryMap.has(category)) {
        const courseList = categoryMap.get(category) || [];
        lines.push(`\n  ${category}:`);
        for (const c of courseList) {
          lines.push(`    - ${c.code}: ${c.title}`);
        }
      }
    }
    lines.push("");
  }

  return lines.join("\n").trim();
}

function formatCoursesBySemester(courses: Array<{ semester: number; course_code: string; course_title: string; course_kind?: string }>): string {
  return formatCoursesByCodeCategory(courses);
}

async function searchCoursesForQuery(message: string): Promise<Array<{ semester: number; course_code: string; course_title: string; course_kind?: string }> | null> {
  if (!supabase) return null;

  const courseCode = extractCourseCode(message);
  if (courseCode) {
    const { data, error } = await supabase
      .from("courses")
      .select("semester, course_code, course_title")
      .eq("course_code", courseCode)
      .limit(10);

    if (!error && data) return data;
  }

  // Search by course title and find related lab/theory versions
  const terms = getSearchTerms(message);
  if (terms.length > 0) {
    for (const term of terms) {
      const safeTerm = term.replace(/[%_,]/g, "");
      if (safeTerm.length < 2) continue;
      
      const { data, error } = await supabase
        .from("courses")
        .select("semester, course_code, course_title")
        .ilike("course_title", `%${safeTerm}%`)
        .order("semester", { ascending: true })
        .limit(30);

      if (!error && data && data.length > 0) {
        // For each course found, also fetch related theory/lab versions
        const allMatches = [...data];
        for (const course of data) {
          const titleBase = course.course_title.replace(/ Laboratory$| Lab$/, "").replace(/^Laboratory|^Lab/, "").trim();
          if (titleBase.length < 3) continue;
          
          const { data: relatedData, error: relatedError } = await supabase
            .from("courses")
            .select("semester, course_code, course_title")
            .ilike("course_title", `%${titleBase}%`)
            .neq("course_code", course.course_code)
            .eq("semester", course.semester)
            .limit(10);
          
          if (!relatedError && relatedData) {
            // Add related courses that aren't already in results
            for (const related of relatedData) {
              if (!allMatches.some(m => m.course_code === related.course_code)) {
                allMatches.push(related);
              }
            }
          }
        }
        return allMatches;
      }
    }
  }

  // If the user asked very generally for courses/subjects (e.g. "courses" button),
  // return all courses grouped by semester so we avoid going to Gemini.
  const lower = message.toLowerCase().trim();
  if (
    lower === "course" ||
    lower === "courses" ||
    lower === "subject" ||
    lower === "subjects" ||
    lower.includes("all courses") ||
    lower.includes("all subjects") ||
    lower.includes("full syllabus")
  ) {
    const { data, error } = await supabase
      .from("courses")
      .select("semester, course_code, course_title")
      .order("semester", { ascending: true })
      .order("course_code", { ascending: true })
      .limit(120);

    if (!error && data && data.length > 0) {
      return data;
    }
  }

  // Fallback: if no course title match found, return null
  return null;
}

async function getLabAndTheoryCoursesBySemester(): Promise<string> {
  if (!supabase) {
    return "Unable to fetch courses. Please try again later.";
  }

  try {
    const { data, error } = await supabase
      .from("courses")
      .select("semester, course_code, course_title")
      .order("semester", { ascending: true })
      .order("course_code", { ascending: true });

    if (error || !data || data.length === 0) {
      console.error("Error fetching lab/theory courses:", error);
      return "No courses found in the database.";
    }

    // Group by semester and then by code category
    const grouped = new Map<number, Map<string, Array<{ code: string; title: string }>>>();

    for (const course of data) {
      const sem = course.semester;
      const category = categorizeCourseByCode(course.course_code);

      if (!grouped.has(sem)) {
        grouped.set(sem, new Map());
      }

      const semMap = grouped.get(sem)!;
      if (!semMap.has(category)) {
        semMap.set(category, []);
      }

      semMap.get(category)!.push({
        code: course.course_code,
        title: course.course_title,
      });
    }

    // Format output
    const lines: string[] = ["📚 Lab and Theory Courses for All Semesters:\n"];

    for (const [semester, categoryMap] of [...grouped.entries()].sort((a, b) => a[0] - b[0])) {
      lines.push(`\nSemester ${semester}:`);

      // Display in order: Theory, Lab/Practical, Special
      const categoryOrder = ["Theory", "Lab/Practical", "Special"];
      for (const category of categoryOrder) {
        if (categoryMap.has(category)) {
          const courses = categoryMap.get(category) || [];
          lines.push(`\n  ${category}:`);
          for (const c of courses) {
            lines.push(`    - ${c.code}: ${c.title}`);
          }
        }
      }
    }

    return lines.join("\n");
  } catch (err) {
    console.error("Exception in getLabAndTheoryCoursesBySemester:", err);
    return "An error occurred while fetching courses. Please try again.";
  }
}

async function searchFacultyForQuery(message: string): Promise<Array<{ name: string; designation: string; email: string }> | null> {
  if (!supabase) return null;

  const lower = message.toLowerCase();

  if (lower.includes("all faculty") || lower.includes("faculty list") || lower.includes("faculty details")) {
    const { data, error } = await supabase
      .from("faculty")
      .select("name, designation, email")
      .order("display_order", { ascending: true })
      .limit(40);

    if (!error && data) return data;
  }

  const terms = getSearchTerms(message);
  for (const term of terms) {
    const safeTerm = term.replace(/[%_,]/g, "");
    const { data, error } = await supabase
      .from("faculty")
      .select("name, designation, email")
      .or(`name.ilike.%${safeTerm}%,email.ilike.%${safeTerm}%`)
      .order("display_order", { ascending: true })
      .limit(20);

    if (!error && data && data.length > 0) {
      return data;
    }
  }

  const { data, error } = await supabase
    .from("faculty")
    .select("name, designation, email")
    .order("display_order", { ascending: true })
    .limit(20);

  if (!error && data) return data;
  return null;
}

function formatFacultyResponse(faculty: Array<{ name: string; designation: string; email: string }>): string {
  const lines = faculty.map((f, idx) => `${idx + 1}. ${f.name} - ${f.designation}\n   Email: ${f.email || "Not available"}`);
  return `Faculty contact details:\n${lines.join("\n")}`;
}

async function getSemesterCoursesContext(semester: number): Promise<string | null> {
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("courses")
    .select("course_code, course_title, semester")
    .eq("semester", semester)
    .order("course_code", { ascending: true });

  if (error || !data || data.length === 0) {
    console.error("Error fetching courses:", error);
    return null;
  }

  const lines = data.map((c) => `- ${c.course_code} - ${c.course_title}`).join("\n");
  return `Semester ${semester} courses (from database):\n${lines}`;
}

function mapGeminiErrorToUserMessage(errorText: string): string {
  const text = errorText.toLowerCase();

  if (text.includes("quota") || text.includes("rate") || text.includes("limit")) {
    return "I couldn't understand that question right now. Please ask about faculty, courses, semesters, timetable, fees, brochures, or general details about the M.Sc. Software Systems department.";
  }

  if (text.includes("api key") || text.includes("unauthorized") || text.includes("permission")) {
    return "I'm currently unable to answer this using AI. You can still ask me about faculty contacts, course details, semester-wise subjects, timetable links, fees, brochures, or program overview.";
  }

  if (text.includes("model") && text.includes("not found")) {
    return "I'm not able to generate an answer at the moment. Please try a different question about the department, such as courses, faculty, timetable, or fees.";
  }

  return "Sorry, I am unable to answer that. Please ask about faculty, courses, semester subjects, timetable, fees, admission brochure, or the M.Sc. Software Systems program.";
}

Deno.serve(async (req: Request) => {
  if (req.method === "OPTIONS") {
    return new Response(null, {
      status: 200,
      headers: corsHeaders,
    });
  }

  try {
    const { message } = await req.json();

    if (isGreeting(message)) {
      return new Response(
        JSON.stringify({
          message:
            "Hello! I can help with M.Sc Software Systems information. You can ask: \n1. What are 3rd sem subjects?\n2. Show all courses\n3. Tell me about Python Programming course\n4. Faculty details",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isAcademicScheduleQuery(message)) {
      return new Response(
        JSON.stringify({
          message: getAcademicScheduleResponse(),
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isTimetableQuery(message)) {
      return new Response(
        JSON.stringify({
          message:
            "Timetable links:\n1. /timetable/2nd-sem-timetable.pdf\n2. /timetable/3rd-sem-timetable.pdf\n3. /timetable/4th-sem-timetable.pdf\n4. /timetable/academic-schedule-odd-2025-2026.pdf\n5. /timetable/academic-schedule-even-2025-2026.pdf\n\nOpen these links in your browser with your app URL (example: http://localhost:5173/timetable/3rd-sem-timetable.pdf).",
        }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isQuestionPaperQuery(message)) {
      const qpMessage = await getQuestionPaperResponse(message);
      return new Response(
        JSON.stringify({ message: qpMessage }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isFeesQuery(message)) {
      return new Response(
        JSON.stringify({ message: getFeesStructureResponse() }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isWebsiteQuery(message)) {
      return new Response(
        JSON.stringify({ message: getWebsiteResponse() }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isStudyMaterialQuery(message)) {
      const smMessage = await getStudyMaterialResponse();
      return new Response(
        JSON.stringify({ message: smMessage }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isLabAndTheoryCoursesQuery(message)) {
      const labTheoryResponse = await getLabAndTheoryCoursesBySemester();
      return new Response(
        JSON.stringify({ message: labTheoryResponse }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    if (isBrochureQuery(message)) {
      return new Response(
        JSON.stringify({ message: getBrochureResponse() }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    // Handle common department/program overview questions without Gemini dependency.
    if (isProgramOverviewQuery(message)) {
      return new Response(
        JSON.stringify({ message: getProgramOverviewResponse() }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    // Faculty query path from database.
    if (isFacultyQuery(message)) {
      const facultyData = await searchFacultyForQuery(message);
      if (facultyData && facultyData.length > 0) {
        return new Response(
          JSON.stringify({ message: formatFacultyResponse(facultyData) }),
          {
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          },
        );
      }
    }

    // Fast path: answer semester-subject queries directly from database
    // so core course Q&A works even when Gemini quota is exhausted.
    const semester = extractSemesterFromMessage(message);
    if (semester !== null && supabase) {
      const { data: semesterCourses, error: semesterCoursesError } = await supabase
        .from("courses")
        .select("course_code, course_title")
        .eq("semester", semester)
        .order("course_code", { ascending: true });

      if (!semesterCoursesError && semesterCourses && semesterCourses.length > 0) {
        // Group by category based on course code prefix
        const grouped = new Map<string, Array<{ code: string; title: string }>>();
        
        for (const course of semesterCourses) {
          const category = categorizeCourseByCode(course.course_code);
          if (!grouped.has(category)) {
            grouped.set(category, []);
          }
          grouped.get(category)?.push({
            code: course.course_code,
            title: course.course_title,
          });
        }

        // Format output with theory, lab, and special separated
        const lines: string[] = [`📚 Semester ${semester} Courses:\n`];
        const categoryOrder = ["Theory", "Lab/Practical", "Special"];
        
        for (const category of categoryOrder) {
          if (grouped.has(category)) {
            const courses = grouped.get(category) || [];
            lines.push(`${category}:`);
            for (const course of courses) {
              lines.push(`  - ${course.code}: ${course.title}`);
            }
            lines.push("");
          }
        }

        return new Response(
          JSON.stringify({
            message: lines.join("\n").trim(),
          }),
          {
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          },
        );
      } else if (!semesterCoursesError && semesterCourses && semesterCourses.length === 0) {
        // No courses found for that semester in the database – return a clear
        // message instead of falling back to Gemini.
        return new Response(
          JSON.stringify({
            message: `No course records were found in the database for Semester ${semester}. Please check later or ask about another semester.`,
          }),
          {
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          },
        );
      } else if (semesterCoursesError) {
        console.error("Error fetching semester courses:", semesterCoursesError);
        return new Response(
          JSON.stringify({
            message: `I couldn't fetch the course list for Semester ${semester} right now. Please try again later or ask about a specific course name.`,
          }),
          {
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          },
        );
      }
    }

    // Generic course/syllabus query path from database.
    if (isCourseQuery(message)) {
      const matchedCourses = await searchCoursesForQuery(message);
      if (matchedCourses && matchedCourses.length > 0) {
        return new Response(
          JSON.stringify({ message: formatCoursesBySemester(matchedCourses) }),
          {
            headers: {
              ...corsHeaders,
              "Content-Type": "application/json",
            },
          },
        );
      }
    }

    const geminiApiKey = Deno.env.get("GEMINI_API_KEY");
    if (!geminiApiKey) {
      throw new Error("Gemini API key not configured");
    }

    // Optionally enrich context with semester course information
    let dynamicContext = "";
    if (semester !== null) {
      const courseContext = await getSemesterCoursesContext(semester);
      if (courseContext) {
        dynamicContext = `\n\n${courseContext}`;
      }
    }

    const response = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-2.0-flash:generateContent?key=${geminiApiKey}`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: `${COLLEGE_CONTEXT}${dynamicContext}\n\nUser Query: ${message}\n\nIf the user asks about semester subjects or courses, use the semester course list provided above as the source of truth. Otherwise, answer based on the college context. Provide a helpful, concise response about the college, department, or related information.`
                }
              ]
            }
          ],
          generationConfig: {
            temperature: 0.7,
            maxOutputTokens: 500,
          }
        }),
      }
    );

    if (!response.ok) {
      const error = await response.json();
      const errorText = error.error?.message || "Gemini API request failed";
      const userMessage = mapGeminiErrorToUserMessage(errorText);

      return new Response(
        JSON.stringify({ message: userMessage }),
        {
          headers: {
            ...corsHeaders,
            "Content-Type": "application/json",
          },
        },
      );
    }

    const data = await response.json();
    const assistantMessage = data.candidates?.[0]?.content?.parts?.[0]?.text ||
      "Sorry, I couldn't process that request. Please try again.";

    return new Response(
      JSON.stringify({ message: assistantMessage }),
      {
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  } catch (error) {
    console.error("Error:", error);
    return new Response(
      JSON.stringify({
        error: error.message || "An error occurred processing your request"
      }),
      {
        status: 500,
        headers: {
          ...corsHeaders,
          "Content-Type": "application/json",
        },
      }
    );
  }
});
