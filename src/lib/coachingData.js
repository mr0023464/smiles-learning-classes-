// Shared data and persistence layer for Smile's Learning Classes.
// Uses Supabase PostgreSQL automatically when `.env.local` is configured,
// and falls back cleanly to browser localStorage in demo mode.

import {
  getValidAccessToken,
  isSupabaseConfigured,
  supabaseInsert,
  supabaseSelect,
  supabaseUpdate,
} from "./supabaseClient";

export const INSTITUTE_INFO = {
  name: "Smile's Learning Classes",
  shortName: "Smile's Learning",
  tagline: "Learn • Grow • Succeed",
  location: "Gwalior, Madhya Pradesh, India",
  phone: "+91 98765 43210",
  whatsappNumber: "919876543210",
  email: "info@smileslearningclasses.com",
  hours: "Mon - Sat: 8:00 AM - 7:00 PM",
};

export const COURSES = [
  {
    id: "foundation-5-8",
    category: "Class 5th - 10th",
    title: "Class 5th to 8th (Foundation)",
    subtitle: "All Subjects • Concept Building",
    timing: "4:00 PM - 5:30 PM",
    batchSize: "Max 20 students",
    mode: "Offline Classroom",
    feeNote: "Monthly & Quarterly plans available",
    icon: "📘",
    description:
      "Strong academic fundamentals with homework support, regular revision worksheets, and caring personal guidance.",
    subjects: ["Mathematics", "Science", "English", "Hindi", "Social Science"],
    highlights: [
      "Daily concept revision",
      "Weekly mini-tests",
      "Dedicated doubt sessions",
    ],
  },
  {
    id: "board-9-10",
    category: "Class 5th - 10th",
    title: "Class 9th & 10th (Board Prep)",
    subtitle: "All Subjects • Board Focus",
    timing: "5:30 PM - 7:00 PM",
    batchSize: "Max 25 students",
    mode: "Offline Classroom",
    feeNote: "Scholarships for meritorious students",
    icon: "📚",
    description:
      "Focused preparation for school and board exams with NCERT mastery, past paper practice, and exam writing skills.",
    subjects: ["Mathematics", "Science", "English", "Hindi", "Social Science"],
    highlights: [
      "Chapter-wise board tests",
      "Sample paper marathons",
      "Parent progress updates",
    ],
  },
  {
    id: "senior-pcm",
    category: "Class 11th - 12th",
    title: "Class 11th & 12th (PCM)",
    subtitle: "Physics • Chemistry • Mathematics",
    timing: "8:00 AM - 10:30 AM",
    batchSize: "Max 25 students",
    mode: "Offline Classroom",
    feeNote: "Subject-wise or full stream enrollment",
    icon: "⚗️",
    description:
      "In-depth concept clarity, numerical problem-solving, and structured board exam readiness for Science students.",
    subjects: ["Physics", "Chemistry", "Mathematics", "English"],
    highlights: [
      "Numerical practice sheets",
      "Practical & viva preparation",
      "Full-syllabus mock exams",
    ],
  },
  {
    id: "senior-bcm",
    category: "Class 11th - 12th",
    title: "Class 11th & 12th (BCM & Commerce)",
    subtitle: "Biology / Maths • Accountancy • Business",
    timing: "10:30 AM - 12:30 PM",
    batchSize: "Max 25 students",
    mode: "Offline Classroom",
    feeNote: "Subject-wise or full stream enrollment",
    icon: "📊",
    description:
      "Clear theory explanations, diagram/accounting practice, and regular assessments tailored to Commerce and Bio streams.",
    subjects: ["Accountancy", "Business Studies", "Economics", "Biology / Maths"],
    highlights: [
      "Step-by-step ledger practice",
      "Case-study discussions",
      "Monthly mock assessments",
    ],
  },
  {
    id: "senior-arts",
    category: "Class 11th - 12th",
    title: "Class 11th & 12th (Arts)",
    subtitle: "Humanities • Structured Writing",
    timing: "3:00 PM - 4:30 PM",
    batchSize: "Max 20 students",
    mode: "Offline Classroom",
    feeNote: "Affordable monthly fee options",
    icon: "🎨",
    description:
      "Strong conceptual understanding and answer-writing coaching for Humanities subjects to score higher in boards.",
    subjects: ["History", "Political Science", "Geography", "Hindi / English"],
    highlights: [
      "Note-making & map work",
      "Board answer framing",
      "Regular revision tests",
    ],
  },
  {
    id: "senior-agri",
    category: "Class 11th - 12th",
    title: "Class 11th & 12th (Agriculture)",
    subtitle: "Specialized Agriculture Stream",
    timing: "4:30 PM - 6:00 PM",
    batchSize: "Max 20 students",
    mode: "Offline Classroom",
    feeNote: "Complete syllabus & test series",
    icon: "🌾",
    description:
      "Dedicated coaching covering core Agriculture theory, crop science basics, practical records, and exam revision.",
    subjects: ["Crop Production", "Animal Husbandry", "Elements of Science", "English / Hindi"],
    highlights: [
      "Easy-to-learn summary notes",
      "Diagram & practical help",
      "Focused exam revision",
    ],
  },
];

export const TOPPERS = [
  {
    name: "Ananya Sharma",
    classLabel: "Class 12th • PCM",
    score: "96.4%",
    year: "2026",
    badge: "School Topper",
    quote: "Weekly tests and doubt sessions helped me gain full confidence in Physics and Maths.",
    tone: "rose",
  },
  {
    name: "Rohan Verma",
    classLabel: "Class 10th • All Subjects",
    score: "95.2%",
    year: "2026",
    badge: "Board Merit",
    quote: "Concepts were explained so clearly that revision before boards felt calm and easy.",
    tone: "pink",
  },
  {
    name: "Priya Gupta",
    classLabel: "Class 12th • Commerce",
    score: "94.8%",
    year: "2026",
    badge: "Accountancy 98/100",
    quote: "Regular ledger practice and personal feedback boosted my Accountancy score tremendously.",
    tone: "fuchsia",
  },
  {
    name: "Kunal Rajak",
    classLabel: "Class 12th • Agriculture",
    score: "93.6%",
    year: "2025",
    badge: "Stream Topper",
    quote: "Simple notes and practical guidance made every chapter easy to remember.",
    tone: "rose",
  },
  {
    name: "Sneha Yadav",
    classLabel: "Class 10th • All Subjects",
    score: "92.8%",
    year: "2025",
    badge: "Maths 97/100",
    quote: "I used to fear Mathematics, but consistent practice here turned it into my strongest subject.",
    tone: "pink",
  },
  {
    name: "Amit Patel",
    classLabel: "Class 12th • Arts",
    score: "91.5%",
    year: "2025",
    badge: "Distinction",
    quote: "Answer-writing practice and supportive teachers helped me perform well across every subject.",
    tone: "fuchsia",
  },
];

export const TESTIMONIALS = [
  {
    name: "Mrs. Sunita Sharma",
    role: "Parent of Class 10th Student",
    text: "Teachers genuinely care about every child. My daughter's confidence and test scores improved within just two months.",
  },
  {
    name: "Mr. Rajesh Verma",
    role: "Parent of Class 12th Student",
    text: "Regular updates on attendance and test performance gave us complete peace of mind throughout the board year.",
  },
  {
    name: "Neha Dubey",
    role: "Class 12th Commerce Student",
    text: "The friendly classroom environment makes it easy to ask doubts without hesitation. Truly the best learning place!",
  },
];

export const RESULT_HIGHLIGHTS = [
  { label: "Board Pass Rate", value: "100%", detail: "2024 – 2026 Batches" },
  { label: "Students Scored 90%+", value: "42+", detail: "Across Class 10th & 12th" },
  { label: "Average Improvement", value: "+18%", detail: "Within 1 academic term" },
  { label: "Happy Families", value: "250+", detail: "In Gwalior, MP" },
];

export const STUDENT_COURSES = [
  { id: "math", title: "Mathematics", teacher: "Ms. Smile Ma'am", progress: 72, lessonsDone: 18, totalLessons: 25, nextTopic: "Quadratic Equations" },
  { id: "sci", title: "Science", teacher: "Mr. Rahul Sir", progress: 64, lessonsDone: 16, totalLessons: 25, nextTopic: "Light: Reflection & Refraction" },
  { id: "eng", title: "English", teacher: "Ms. Priya Ma'am", progress: 85, lessonsDone: 17, totalLessons: 20, nextTopic: "Formal Letter Writing" },
  { id: "sst", title: "Social Science", teacher: "Mr. Vivek Sir", progress: 55, lessonsDone: 11, totalLessons: 20, nextTopic: "Nationalism in India" },
];

export const STUDY_MATERIALS = [
  { id: "m1", title: "NCERT Chapter 4 — Quadratic Equations Notes", subject: "Mathematics", type: "PDF Notes", size: "1.4 MB", updated: "2 days ago" },
  { id: "m2", title: "Science Formula & Diagram Revision Sheet", subject: "Science", type: "Cheat Sheet", size: "980 KB", updated: "4 days ago" },
  { id: "m3", title: "English Grammar Practice Worksheet #7", subject: "English", type: "Worksheet", size: "640 KB", updated: "1 week ago" },
  { id: "m4", title: "Board Sample Paper Set (2026–27)", subject: "All Subjects", type: "Mock Paper", size: "2.1 MB", updated: "1 week ago" },
];

export const CLASS_SCHEDULE = [
  { day: "Mon / Wed / Fri", time: "4:00 PM - 5:00 PM", subject: "Mathematics", room: "Room A", teacher: "Ms. Smile Ma'am" },
  { day: "Mon / Wed / Fri", time: "5:00 PM - 6:00 PM", subject: "Science", room: "Room A", teacher: "Mr. Rahul Sir" },
  { day: "Tue / Thu / Sat", time: "4:00 PM - 5:00 PM", subject: "English", room: "Room B", teacher: "Ms. Priya Ma'am" },
  { day: "Tue / Thu / Sat", time: "5:00 PM - 6:00 PM", subject: "Social Science & Doubt Session", room: "Room B", teacher: "Mr. Vivek Sir" },
];

export const STUDENT_NOTICES = [
  { id: "n1", title: "Weekly Unit Test — Mathematics & Science", date: "Saturday, 2 Jan 2027", category: "Exam", detail: "Chapters 3 & 4 will be covered. Please bring your practice notebook." },
  { id: "n2", title: "Winter Revision Worksheet Uploaded", date: "25 Dec 2026", category: "Material", detail: "Download the updated worksheet from the Study Material tab before Monday's class." },
  { id: "n3", title: "Parent-Teacher Progress Meeting", date: "10 Jan 2027", category: "Notice", detail: "Timings: 10:00 AM – 1:00 PM at the Gwalior center to review mid-term progress." },
];

export const PRACTICE_QUIZ = [
  {
    q: "If x² - 5x + 6 = 0, what are the roots of the equation?",
    options: ["1 and 6", "2 and 3", "-2 and -3", "2 and -3"],
    answer: 1,
  },
  {
    q: "Which mirror is commonly used as a rear-view mirror in vehicles?",
    options: ["Plane mirror", "Concave mirror", "Convex mirror", "Cylindrical mirror"],
    answer: 2,
  },
  {
    q: "What is the SI unit of electric current?",
    options: ["Volt", "Ohm", "Watt", "Ampere"],
    answer: 3,
  },
];

// Demo analytics dataset for the Admin & Analytics Dashboard
export const ANALYTICS_SAMPLE = {
  monthlyFunnel: [
    { month: "Jul", enquiries: 28, admissions: 14 },
    { month: "Aug", enquiries: 35, admissions: 19 },
    { month: "Sep", enquiries: 31, admissions: 17 },
    { month: "Oct", enquiries: 42, admissions: 24 },
    { month: "Nov", enquiries: 38, admissions: 21 },
    { month: "Dec", enquiries: 46, admissions: 28 },
  ],
  streamDistribution: [
    { label: "Class 5th–8th", students: 38, color: "bg-pink-400" },
    { label: "Class 9th–10th", students: 52, color: "bg-rose-400" },
    { label: "11th–12th PCM", students: 29, color: "bg-fuchsia-400" },
    { label: "11th–12th BCM & Commerce", students: 24, color: "bg-pink-300" },
    { label: "Arts & Agriculture", students: 19, color: "bg-rose-300" },
  ],
  subjectScores: [
    { subject: "English", avgScore: 86 },
    { subject: "Mathematics", avgScore: 79 },
    { subject: "Science", avgScore: 82 },
    { subject: "Social Science", avgScore: 84 },
    { subject: "Accountancy", avgScore: 81 },
    { subject: "Agriculture", avgScore: 88 },
  ],
  attendanceRate: 92,
  feePaidPercent: 88,
  pendingFeesCount: 19,
  totalFeeCollected: "₹1,84,500",
};

export const DEFAULT_ENQUIRIES = [
  {
    id: "enq-101",
    name: "Aarav Mishra",
    phone: "98260 11223",
    email: "aarav.m@example.com",
    studentClass: "Class 10th (All Subjects)",
    message: "Looking for evening batch timings and fee details.",
    status: "New",
    createdAt: "2026-12-26T10:15:00.000Z",
    source: "Sample Seed",
  },
  {
    id: "enq-102",
    name: "Kavya Tiwari",
    phone: "97551 44556",
    email: "kavya.t@example.com",
    studentClass: "Class 12th (PCM)",
    message: "Interested in Physics and Mathematics mock test batch.",
    status: "Contacted",
    createdAt: "2026-12-24T14:40:00.000Z",
    source: "Sample Seed",
  },
  {
    id: "enq-103",
    name: "Devansh Kushwah",
    phone: "94251 88990",
    email: "devansh.k@example.com",
    studentClass: "Class 11th (Commerce)",
    message: "Want to schedule a demo class this week.",
    status: "Enrolled",
    createdAt: "2026-12-21T09:00:00.000Z",
    source: "Sample Seed",
  },
];

export const DB_SCHEMA_BLUEPRINT = [
  {
    table: "profiles",
    purpose: "Students, teachers, and admins linked to auth users.",
    columns: "id (uuid PK), full_name, role (student|teacher|admin), phone, class_level, stream, batch_id, created_at",
  },
  {
    table: "courses",
    purpose: "Available classes (5th–12th) and subject streams.",
    columns: "id (uuid PK), title, category, stream, subjects (text[]), monthly_fee, timing, is_active",
  },
  {
    table: "enrollments",
    purpose: "Links students to courses/batches and tracks admission status.",
    columns: "id (uuid PK), student_id (FK profiles), course_id (FK courses), status, enrolled_on",
  },
  {
    table: "enquiries",
    purpose: "Leads captured from the Contact / Admission form.",
    columns: "id (uuid PK), name, phone, email, student_class, message, status (New|Contacted|Enrolled), source, created_at",
  },
  {
    table: "attendance",
    purpose: "Daily batch attendance per student.",
    columns: "id (uuid PK), student_id (FK profiles), course_id (FK courses), date, status (present|absent|late)",
  },
  {
    table: "test_results",
    purpose: "Weekly/unit test scores used for student progress & analytics.",
    columns: "id (uuid PK), student_id (FK profiles), subject, test_name, marks_obtained, max_marks, test_date",
  },
  {
    table: "study_materials",
    purpose: "Notes, worksheets, and board mock papers stored in cloud storage.",
    columns: "id (uuid PK), title, subject, class_level, file_url, uploaded_by (FK profiles), created_at",
  },
  {
    table: "payments",
    purpose: "Fee collection history, dues, and receipts.",
    columns: "id (uuid PK), student_id (FK profiles), amount, month_label, status (paid|pending), paid_at, receipt_no",
  },
  {
    table: "page_events",
    purpose: "Custom website analytics events (views, course clicks, logins).",
    columns: "id (bigserial PK), event_name, path, meta (jsonb), created_at",
  },
];

const ENQUIRIES_KEY = "smile_enquiries_v1";
const SESSION_KEY = "smile_session_v1";

export function loadEnquiries() {
  if (typeof window === "undefined") return DEFAULT_ENQUIRIES;
  try {
    const raw = window.localStorage.getItem(ENQUIRIES_KEY);
    if (!raw) return DEFAULT_ENQUIRIES;
    const parsed = JSON.parse(raw);
    return Array.isArray(parsed) && parsed.length > 0 ? parsed : DEFAULT_ENQUIRIES;
  } catch {
    return DEFAULT_ENQUIRIES;
  }
}

export function saveEnquiry(entry) {
  if (typeof window === "undefined") return entry;
  const current = loadEnquiries();
  const newItem = {
    id: `enq-${Date.now()}`,
    name: entry.name,
    phone: entry.phone,
    email: entry.email || "",
    studentClass: entry.studentClass || "Not specified",
    message: entry.message || "",
    status: "New",
    createdAt: new Date().toISOString(),
    source: "Website Form",
  };
  window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify([newItem, ...current]));
  return newItem;
}

// Sends enquiry to Supabase `enquiries` table when configured, while also
// keeping a local browser backup so /analytics always updates immediately.
export async function submitEnquiry(entry) {
  const localItem = saveEnquiry(entry);
  if (!isSupabaseConfigured) {
    return { item: localItem, savedTo: "local" };
  }

  try {
    await supabaseInsert(
      "enquiries",
      {
        name: entry.name,
        phone: entry.phone,
        email: entry.email || null,
        student_class: entry.studentClass || "Not specified",
        message: entry.message || null,
        status: "New",
        source: "Website Form",
      },
      { returnRow: false }
    );
    return { item: localItem, savedTo: "supabase" };
  } catch (err) {
    console.warn("Supabase enquiry insert failed; kept in localStorage:", err);
    return { item: localItem, savedTo: "local", error: err?.message || "Sync failed" };
  }
}

export function updateEnquiryStatus(id, status) {
  if (typeof window === "undefined") return [];
  const next = loadEnquiries().map((item) =>
    item.id === id ? { ...item, status } : item
  );
  window.localStorage.setItem(ENQUIRIES_KEY, JSON.stringify(next));
  return next;
}

// Fetches all live enquiries from Supabase (requires signed-in admin/teacher JWT).
export async function fetchEnquiriesCloud() {
  if (!isSupabaseConfigured) return { rows: null, mode: "local" };
  const token = await getValidAccessToken();
  if (!token) return { rows: null, mode: "unauthenticated" };

  try {
    const rows = await supabaseSelect(
      "enquiries",
      "select=id,name,phone,email,student_class,message,status,source,created_at&order=created_at.desc",
      { accessToken: token }
    );
    if (!Array.isArray(rows)) return { rows: [], mode: "supabase" };
    return {
      rows: rows.map((r) => ({
        id: r.id,
        name: r.name,
        phone: r.phone,
        email: r.email || "",
        studentClass: r.student_class || "Not specified",
        message: r.message || "",
        status: r.status || "New",
        source: r.source || "Website Form",
        createdAt: r.created_at,
      })),
      mode: "supabase",
    };
  } catch (err) {
    return { rows: null, mode: "forbidden", error: err?.message || "Access denied" };
  }
}

export async function updateEnquiryStatusCloud(id, status) {
  if (!isSupabaseConfigured) return { ok: false, mode: "local" };
  const token = await getValidAccessToken();
  if (!token) return { ok: false, mode: "unauthenticated" };

  await supabaseUpdate(
    "enquiries",
    `id=eq.${encodeURIComponent(id)}`,
    { status },
    { accessToken: token }
  );
  return { ok: true, mode: "supabase" };
}

export function loadSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(SESSION_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function saveSession(session) {
  if (typeof window === "undefined") return;
  window.localStorage.setItem(SESSION_KEY, JSON.stringify(session));
}

export function clearSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(SESSION_KEY);
}
