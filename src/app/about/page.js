import Link from "next/link";
import { INSTITUTE_INFO, RESULT_HIGHLIGHTS } from "../../lib/coachingData";

const TEACHING_PILLARS = [
  {
    icon: "💡",
    title: "Concept-First Teaching",
    desc: "We explain the 'why' behind every formula and chapter instead of encouraging rote memorization.",
  },
  {
    icon: "👩‍🏫",
    title: "Small Batch Attention",
    desc: "Limited seats per batch ensure every student feels comfortable asking doubts openly.",
  },
  {
    icon: "📝",
    title: "Weekly Tests & Feedback",
    desc: "Regular unit tests, answer-writing checks, and revision sheets build steady exam readiness.",
  },
  {
    icon: "🤝",
    title: "Parent Partnership",
    desc: "Transparent updates on attendance, homework consistency, and academic progress.",
  },
];

const FACULTY = [
  { name: "Ms. Smile Ma'am", role: "Founder & Mathematics Faculty", exp: "Class 5th – 12th Maths", icon: "📐" },
  { name: "Mr. Rahul Sir", role: "Science & Physics Faculty", exp: "Physics & General Science", icon: "🔬" },
  { name: "Ms. Priya Ma'am", role: "English & Humanities", exp: "Grammar & Writing Skills", icon: "📖" },
  { name: "Mr. Vivek Sir", role: "Commerce & Social Science", exp: "Accounts, Business & SST", icon: "📊" },
];

export default function About() {
  return (
    <div className="min-h-screen bg-pink-50">
      {/* Hero Banner */}
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-pink-500 font-semibold text-sm tracking-wide">
            ABOUT US
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
            About {INSTITUTE_INFO.name}
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-3xl mx-auto leading-8">
            A student-focused coaching institute in Gwalior helping Class 5th to
            12th learners build strong fundamentals, discipline, and confidence.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        {/* Story & What We Offer */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="bg-white p-8 rounded-2xl shadow-sm border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Who We Are
            </h2>
            <p className="text-gray-600 leading-7">
              {INSTITUTE_INFO.name} was started with a simple belief: every
              student can excel when concepts are explained patiently and
              learning feels encouraging rather than stressful.
            </p>
            <p className="text-gray-600 leading-7 mt-4">
              From foundational school subjects in Classes 5th–10th to
              specialized streams (PCM, BCM, Commerce, Arts &amp; Agriculture) in
              Classes 11th–12th, we guide learners step by step toward board
              success and lifelong curiosity.
            </p>
          </div>

          <div className="bg-white p-8 rounded-2xl shadow-sm border border-pink-100">
            <h2 className="text-2xl font-bold text-gray-800 mb-4">
              Why Families Trust Us
            </h2>
            <ul className="space-y-3.5 text-gray-600">
              <li className="flex items-center gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                Structured NCERT &amp; MP/CBSE Board syllabus coverage
              </li>
              <li className="flex items-center gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                Small batches for genuine personal attention
              </li>
              <li className="flex items-center gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                Weekly tests, worksheets, and doubt-clearing classes
              </li>
              <li className="flex items-center gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                Safe, positive, and disciplined classroom environment
              </li>
              <li className="flex items-center gap-3">
                <span className="text-pink-500 font-bold">✓</span>
                Regular progress discussions with parents
              </li>
            </ul>
          </div>
        </div>

        {/* Numbers */}
        <div className="mt-10 bg-white rounded-2xl border border-pink-100 shadow-sm p-7 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {RESULT_HIGHLIGHTS.map((item) => (
            <div key={item.label}>
              <p className="text-2xl md:text-3xl font-bold text-pink-500">
                {item.value}
              </p>
              <p className="text-sm font-semibold text-gray-800 mt-1">
                {item.label}
              </p>
              <p className="text-xs text-gray-500 mt-0.5">{item.detail}</p>
            </div>
          ))}
        </div>

        {/* Teaching Pillars */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <p className="text-pink-500 font-semibold text-sm tracking-wide">
              OUR APPROACH
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              How We Help Students Succeed
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {TEACHING_PILLARS.map((item) => (
              <div
                key={item.title}
                className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm hover:shadow-md transition"
              >
                <div className="w-12 h-12 rounded-xl bg-pink-50 flex items-center justify-center text-2xl mb-4">
                  {item.icon}
                </div>
                <h3 className="font-bold text-gray-800">{item.title}</h3>
                <p className="text-sm text-gray-600 mt-2 leading-6">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Faculty */}
        <div className="mt-16">
          <div className="text-center mb-10">
            <p className="text-pink-500 font-semibold text-sm tracking-wide">
              OUR TEACHERS
            </p>
            <h2 className="text-3xl font-bold text-gray-800 mt-2">
              Dedicated &amp; Caring Faculty
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {FACULTY.map((member) => (
              <div
                key={member.name}
                className="bg-white p-6 rounded-2xl border border-pink-100 shadow-sm text-center"
              >
                <div className="w-14 h-14 mx-auto rounded-full bg-gradient-to-r from-pink-200 to-rose-200 flex items-center justify-center text-2xl mb-4">
                  {member.icon}
                </div>
                <h3 className="font-bold text-gray-800">{member.name}</h3>
                <p className="text-xs font-semibold text-pink-500 mt-1">
                  {member.role}
                </p>
                <p className="text-xs text-gray-500 mt-2">{member.exp}</p>
              </div>
            ))}
          </div>
          <p className="text-center text-xs text-gray-400 mt-4">
            Note: Update teacher names and photos here anytime with your real faculty details.
          </p>
        </div>

        {/* Mission CTA */}
        <div className="mt-14 bg-gradient-to-r from-pink-400 to-rose-400 text-white p-10 rounded-2xl text-center shadow-md">
          <h2 className="text-2xl md:text-3xl font-bold">Our Mission</h2>
          <p className="mt-3 max-w-3xl mx-auto leading-7 text-white/95">
            To make quality education personal, clear, and joyful—empowering
            every child to learn with curiosity, grow with confidence, and
            succeed in school and beyond.
          </p>
          <div className="mt-6 flex justify-center gap-3 flex-wrap">
            <Link
              href="/services"
              className="bg-white text-pink-600 px-6 py-3 rounded-xl font-semibold hover:shadow-lg transition"
            >
              View Courses
            </Link>
            <Link
              href="/contact"
              className="border border-white/70 text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/10 transition"
            >
              Book a Demo Class
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
