"use client";

import { useState } from "react";
import Link from "next/link";
import { COURSES } from "../../lib/coachingData";
import { trackEvent } from "../../lib/analytics";

const FILTERS = ["All Courses", "Class 5th - 10th", "Class 11th - 12th"];

export default function CoursesPage() {
  const [selectedFilter, setSelectedFilter] = useState("All Courses");

  const visibleCourses =
    selectedFilter === "All Courses"
      ? COURSES
      : COURSES.filter((course) => course.category === selectedFilter);

  return (
    <div className="min-h-screen bg-pink-50">
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100 py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <p className="text-pink-500 font-semibold text-sm tracking-wide">
            OUR COURSES &amp; BATCHES
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
            Structured Coaching for Class 5th to 12th
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Explore subject-wise batches, timings, and highlights designed for
            strong fundamentals and top board results.
          </p>

          {/* Filter Tabs */}
          <div className="mt-8 inline-flex flex-wrap justify-center gap-2 bg-white p-1.5 rounded-2xl shadow-sm border border-pink-100">
            {FILTERS.map((tab) => (
              <button
                key={tab}
                type="button"
                onClick={() => {
                  setSelectedFilter(tab);
                  trackEvent("course_filter", "/services", { filter: tab });
                }}
                className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                  selectedFilter === tab
                    ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm"
                    : "text-gray-600 hover:bg-pink-50 hover:text-pink-600"
                }`}
              >
                {tab}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {visibleCourses.map((course) => (
            <div
              key={course.id}
              className="bg-white rounded-2xl p-7 shadow-sm border border-pink-100 hover:shadow-lg transition flex flex-col"
            >
              <div className="flex items-start justify-between gap-3">
                <div className="w-12 h-12 rounded-xl bg-pink-100 flex items-center justify-center text-2xl shrink-0">
                  {course.icon}
                </div>
                <span className="text-xs font-semibold px-3 py-1 rounded-full bg-pink-50 text-pink-600">
                  {course.category}
                </span>
              </div>

              <h2 className="text-xl font-bold text-gray-800 mt-5">
                {course.title}
              </h2>
              <p className="text-sm font-medium text-pink-500 mt-1">
                {course.subtitle}
              </p>
              <p className="text-gray-600 text-sm mt-3 leading-6">
                {course.description}
              </p>

              {/* Subjects */}
              <div className="flex flex-wrap gap-1.5 mt-4">
                {course.subjects.map((subject) => (
                  <span
                    key={subject}
                    className="bg-rose-50 text-rose-600 px-2.5 py-1 rounded-lg text-xs font-medium"
                  >
                    {subject}
                  </span>
                ))}
              </div>

              {/* Meta */}
              <div className="mt-5 pt-4 border-t border-pink-50 space-y-2 text-xs text-gray-600">
                <p>
                  <span className="font-semibold text-gray-700">🕒 Timing:</span>{" "}
                  {course.timing}
                </p>
                <p>
                  <span className="font-semibold text-gray-700">👥 Batch:</span>{" "}
                  {course.batchSize} ({course.mode})
                </p>
                <p>
                  <span className="font-semibold text-gray-700">💳 Fees:</span>{" "}
                  {course.feeNote}
                </p>
              </div>

              {/* Highlights */}
              <ul className="mt-4 space-y-1.5 text-xs text-gray-600">
                {course.highlights.map((h) => (
                  <li key={h} className="flex items-center gap-2">
                    <span className="text-pink-500 font-bold">✓</span>
                    {h}
                  </li>
                ))}
              </ul>

              <div className="mt-auto pt-6">
                <Link
                  href={`/contact?course=${encodeURIComponent(course.title)}`}
                  onClick={() =>
                    trackEvent("course_enquire_click", "/services", {
                      course: course.title,
                    })
                  }
                  className="block w-full text-center py-2.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white text-sm font-semibold shadow-sm hover:shadow-md transition"
                >
                  Enquire for This Batch →
                </Link>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-14 bg-gradient-to-r from-pink-400 to-rose-400 text-white p-10 rounded-2xl text-center shadow-md">
          <h2 className="text-2xl md:text-3xl font-bold">
            Not Sure Which Batch Fits Best?
          </h2>
          <p className="mt-3 text-white/95 max-w-2xl mx-auto">
            Attend a free counseling &amp; demo session at our Gwalior center to
            discuss subject combinations, study plans, and timings.
          </p>
          <Link
            href="/contact"
            className="inline-block mt-6 bg-white text-pink-600 px-7 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition"
          >
            Book Free Demo Session →
          </Link>
        </div>
      </section>
    </div>
  );
}
