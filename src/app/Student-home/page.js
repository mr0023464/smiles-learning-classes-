"use client";

import { useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CLASS_SCHEDULE,
  PRACTICE_QUIZ,
  STUDENT_COURSES,
  STUDENT_NOTICES,
  STUDY_MATERIALS,
  clearSession,
  loadSession,
} from "../../lib/coachingData";
import { supabaseSignOut } from "../../lib/supabaseClient";

const TABS = [
  { id: "overview", label: "Overview", icon: "🏠" },
  { id: "courses", label: "My Courses", icon: "📚" },
  { id: "materials", label: "Study Material", icon: "📝" },
  { id: "schedule", label: "Schedule", icon: "📅" },
  { id: "quiz", label: "Quick Quiz", icon: "⚡" },
  { id: "notices", label: "Notices", icon: "📢" },
];

const subscribeNoop = () => () => {};

export default function StudentHome() {
  const router = useRouter();
  const [activeTab, setActiveTab] = useState("overview");
  const studentName = useSyncExternalStore(
    subscribeNoop,
    () => loadSession()?.username || "Student",
    () => "Student"
  );
  const [selectedAnswers, setSelectedAnswers] = useState({});
  const [quizSubmitted, setQuizSubmitted] = useState(false);

  const handleLogout = async () => {
    await supabaseSignOut();
    clearSession();
    router.push("/");
  };

  const avgProgress = Math.round(
    STUDENT_COURSES.reduce((sum, c) => sum + c.progress, 0) /
      STUDENT_COURSES.length
  );

  const quizScore = PRACTICE_QUIZ.reduce(
    (sum, item, idx) => (selectedAnswers[idx] === item.answer ? sum + 1 : sum),
    0
  );

  return (
    <div className="min-h-screen bg-pink-50">
      {/* Banner */}
      <section className="bg-gradient-to-r from-pink-400 to-rose-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-6">
          <div>
            <p className="text-white/90 text-sm font-medium">
              Welcome Back 👋 • Demo Student Portal
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              Hello, {studentName}!
            </h1>
            <p className="text-white/90 mt-2 max-w-2xl text-sm md:text-base">
              Track your courses, download revision notes, review your weekly
              schedule, and practice quick MCQs.
            </p>
          </div>
          <div className="flex gap-3 flex-wrap">
            <Link
              href="/analytics"
              className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/40 text-white text-sm font-semibold hover:bg-white/25 transition"
            >
              View Admin Analytics
            </Link>
            <button
              type="button"
              onClick={handleLogout}
              className="px-5 py-2.5 rounded-xl bg-white text-pink-600 text-sm font-semibold shadow-sm hover:bg-pink-50 transition cursor-pointer"
            >
              Logout
            </button>
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">
        {/* Quick Stats */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-5 border border-pink-100 shadow-sm">
            <p className="text-xs text-gray-500 font-medium">Enrolled Subjects</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">
              {STUDENT_COURSES.length}
            </p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-pink-100 shadow-sm">
            <p className="text-xs text-gray-500 font-medium">Overall Progress</p>
            <p className="text-2xl font-bold text-pink-500 mt-1">{avgProgress}%</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-pink-100 shadow-sm">
            <p className="text-xs text-gray-500 font-medium">Attendance Rate</p>
            <p className="text-2xl font-bold text-emerald-600 mt-1">94%</p>
          </div>
          <div className="bg-white rounded-2xl p-5 border border-pink-100 shadow-sm">
            <p className="text-xs text-gray-500 font-medium">Pending Notices</p>
            <p className="text-2xl font-bold text-gray-800 mt-1">
              {STUDENT_NOTICES.length}
            </p>
          </div>
        </div>

        {/* Navigation Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-pink-100 shadow-sm mb-8">
          {TABS.map((tab) => (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveTab(tab.id)}
              className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                activeTab === tab.id
                  ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm"
                  : "text-gray-600 hover:bg-pink-50 hover:text-pink-600"
              }`}
            >
              <span>{tab.icon}</span>
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Tab Views */}
        {activeTab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            <div className="lg:col-span-2 bg-white rounded-2xl shadow-sm border border-pink-100 p-7">
              <p className="text-pink-500 font-semibold text-xs tracking-wide">
                KEEP LEARNING
              </p>
              <h2 className="text-2xl font-bold text-gray-800 mt-1">
                Continue Your Subjects
              </h2>

              <div className="mt-6 space-y-4">
                {STUDENT_COURSES.map((course) => (
                  <div
                    key={course.id}
                    className="bg-pink-50/70 rounded-xl p-5 border border-pink-100"
                  >
                    <div className="flex justify-between items-center gap-3">
                      <div>
                        <h3 className="font-bold text-gray-800">
                          {course.title}
                        </h3>
                        <p className="text-xs text-gray-500 mt-0.5">
                          Next: {course.nextTopic} • {course.teacher}
                        </p>
                      </div>
                      <span className="text-pink-600 font-bold text-sm">
                        {course.progress}%
                      </span>
                    </div>

                    <div className="w-full bg-pink-100 rounded-full h-2 mt-3.5">
                      <div
                        className="bg-gradient-to-r from-pink-400 to-rose-400 h-2 rounded-full transition-all"
                        style={{ width: `${course.progress}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <div className="bg-gradient-to-br from-pink-400 to-rose-400 rounded-2xl shadow-sm p-7 text-white">
                <div className="text-3xl">📢</div>
                <h2 className="text-2xl font-bold mt-3">Next Important Update</h2>
                <p className="font-semibold text-white mt-3">
                  {STUDENT_NOTICES[0].title}
                </p>
                <p className="text-white/90 text-sm mt-2 leading-6">
                  {STUDENT_NOTICES[0].detail}
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("notices")}
                  className="mt-5 bg-white text-pink-600 px-5 py-2.5 rounded-xl text-sm font-semibold cursor-pointer hover:bg-pink-50 transition"
                >
                  View All Notices →
                </button>
              </div>

              <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-6 text-center">
                <div className="text-3xl">⚡</div>
                <h3 className="font-bold text-gray-800 mt-2">
                  Daily Practice Quiz
                </h3>
                <p className="text-xs text-gray-500 mt-1.5">
                  Test your concept clarity with 3 quick questions.
                </p>
                <button
                  type="button"
                  onClick={() => setActiveTab("quiz")}
                  className="mt-4 w-full py-2.5 rounded-xl bg-pink-50 text-pink-600 font-semibold text-sm hover:bg-pink-100 transition cursor-pointer"
                >
                  Start Quick Quiz →
                </button>
              </div>
            </div>
          </div>
        )}

        {activeTab === "courses" && (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {STUDENT_COURSES.map((course) => (
              <div
                key={course.id}
                className="bg-white rounded-2xl p-7 border border-pink-100 shadow-sm"
              >
                <div className="flex justify-between items-start gap-2">
                  <div>
                    <h3 className="text-xl font-bold text-gray-800">
                      {course.title}
                    </h3>
                    <p className="text-sm text-pink-500 mt-1">
                      Faculty: {course.teacher}
                    </p>
                  </div>
                  <span className="px-3 py-1 rounded-full bg-pink-50 text-pink-600 text-xs font-bold">
                    {course.progress}%
                  </span>
                </div>
                <p className="text-sm text-gray-600 mt-4">
                  Lessons completed:{" "}
                  <span className="font-semibold text-gray-800">
                    {course.lessonsDone} / {course.totalLessons}
                  </span>
                </p>
                <p className="text-sm text-gray-600 mt-1">
                  Up next:{" "}
                  <span className="font-semibold text-gray-800">
                    {course.nextTopic}
                  </span>
                </p>
                <div className="w-full bg-pink-100 rounded-full h-2.5 mt-4">
                  <div
                    className="bg-gradient-to-r from-pink-400 to-rose-400 h-2.5 rounded-full"
                    style={{ width: `${course.progress}%` }}
                  />
                </div>
                <button
                  type="button"
                  onClick={() => setActiveTab("materials")}
                  className="mt-5 px-4 py-2 rounded-xl bg-pink-50 text-pink-600 text-sm font-semibold hover:bg-pink-100 transition cursor-pointer"
                >
                  Open Study Notes →
                </button>
              </div>
            ))}
          </div>
        )}

        {activeTab === "materials" && (
          <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
            <h2 className="text-xl font-bold text-gray-800">
              Notes, Worksheets &amp; Sample Papers
            </h2>
            <p className="text-xs text-gray-500 mt-1">
              Connect Supabase Storage or Google Drive links to serve live PDF downloads.
            </p>
            <div className="mt-6 divide-y divide-pink-100">
              {STUDY_MATERIALS.map((mat) => (
                <div
                  key={mat.id}
                  className="py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
                >
                  <div>
                    <h3 className="font-semibold text-gray-800">{mat.title}</h3>
                    <p className="text-xs text-gray-500 mt-1">
                      {mat.subject} • {mat.type} • {mat.size} • Updated {mat.updated}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() =>
                      alert(
                        `Demo preview: "${mat.title}" will download once cloud storage (e.g. Supabase Storage) is connected.`
                      )
                    }
                    className="px-4 py-2 rounded-xl border border-pink-200 text-pink-600 text-sm font-semibold hover:bg-pink-50 transition cursor-pointer shrink-0"
                  >
                    Download PDF
                  </button>
                </div>
              ))}
            </div>
          </div>
        )}

        {activeTab === "schedule" && (
          <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7 overflow-x-auto">
            <h2 className="text-xl font-bold text-gray-800 mb-5">
              Weekly Class Schedule
            </h2>
            <table className="w-full text-sm text-left min-w-[540px]">
              <thead>
                <tr className="border-b border-pink-100 text-gray-500">
                  <th className="py-3 pr-4 font-semibold">Days</th>
                  <th className="py-3 pr-4 font-semibold">Time</th>
                  <th className="py-3 pr-4 font-semibold">Subject</th>
                  <th className="py-3 pr-4 font-semibold">Room</th>
                  <th className="py-3 font-semibold">Teacher</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-pink-50">
                {CLASS_SCHEDULE.map((row) => (
                  <tr key={`${row.day}-${row.subject}`}>
                    <td className="py-3.5 pr-4 font-medium text-gray-800">
                      {row.day}
                    </td>
                    <td className="py-3.5 pr-4 text-gray-600">{row.time}</td>
                    <td className="py-3.5 pr-4 text-pink-600 font-semibold">
                      {row.subject}
                    </td>
                    <td className="py-3.5 pr-4 text-gray-600">{row.room}</td>
                    <td className="py-3.5 text-gray-600">{row.teacher}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}

        {activeTab === "quiz" && (
          <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7 max-w-3xl">
            <h2 className="text-xl font-bold text-gray-800">
              Quick Concept Practice Quiz
            </h2>
            <p className="text-sm text-gray-500 mt-1">
              Answer all 3 questions and check your score instantly.
            </p>

            <div className="mt-6 space-y-6">
              {PRACTICE_QUIZ.map((item, idx) => (
                <div
                  key={item.q}
                  className="p-5 rounded-xl bg-pink-50/70 border border-pink-100"
                >
                  <p className="font-semibold text-gray-800 text-sm">
                    {idx + 1}. {item.q}
                  </p>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 mt-3">
                    {item.options.map((opt, optIdx) => {
                      const picked = selectedAnswers[idx] === optIdx;
                      const isCorrect = optIdx === item.answer;
                      let btnStyle = "bg-white border-pink-200 text-gray-700 hover:border-pink-400";
                      if (quizSubmitted) {
                        if (isCorrect) {
                          btnStyle = "bg-emerald-50 border-emerald-400 text-emerald-800";
                        } else if (picked && !isCorrect) {
                          btnStyle = "bg-rose-50 border-rose-400 text-rose-800";
                        }
                      } else if (picked) {
                        btnStyle = "bg-pink-100 border-pink-400 text-pink-700";
                      }

                      return (
                        <button
                          key={opt}
                          type="button"
                          onClick={() => {
                            if (quizSubmitted) return;
                            setSelectedAnswers((prev) => ({
                              ...prev,
                              [idx]: optIdx,
                            }));
                          }}
                          className={`text-left px-4 py-2.5 rounded-xl border text-sm font-medium transition cursor-pointer ${btnStyle}`}
                        >
                          {opt}
                        </button>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center gap-4 flex-wrap">
              {!quizSubmitted ? (
                <button
                  type="button"
                  onClick={() => setQuizSubmitted(true)}
                  className="px-6 py-2.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white text-sm font-semibold shadow-sm cursor-pointer"
                >
                  Check Score
                </button>
              ) : (
                <>
                  <div className="px-4 py-2 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 font-semibold text-sm">
                    Score: {quizScore} / {PRACTICE_QUIZ.length} 🎉
                  </div>
                  <button
                    type="button"
                    onClick={() => {
                      setSelectedAnswers({});
                      setQuizSubmitted(false);
                    }}
                    className="px-5 py-2 rounded-xl border border-pink-200 text-pink-600 text-sm font-semibold hover:bg-pink-50 cursor-pointer"
                  >
                    Try Again
                  </button>
                </>
              )}
            </div>
          </div>
        )}

        {activeTab === "notices" && (
          <div className="space-y-4 max-w-3xl">
            {STUDENT_NOTICES.map((notice) => (
              <div
                key={notice.id}
                className="bg-white rounded-2xl p-6 border border-pink-100 shadow-sm"
              >
                <div className="flex items-center justify-between gap-3 flex-wrap">
                  <span className="px-3 py-1 rounded-full bg-pink-50 text-pink-600 text-xs font-semibold">
                    {notice.category}
                  </span>
                  <span className="text-xs text-gray-500">{notice.date}</span>
                </div>
                <h3 className="text-lg font-bold text-gray-800 mt-3">
                  {notice.title}
                </h3>
                <p className="text-sm text-gray-600 mt-2 leading-6">
                  {notice.detail}
                </p>
              </div>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}
