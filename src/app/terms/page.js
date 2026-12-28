import Link from "next/link";
import { INSTITUTE_INFO } from "../../lib/coachingData";

export default function TermsPage() {
  return (
    <div className="min-h-screen bg-pink-50 py-16 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-pink-100">
        <p className="text-pink-500 font-semibold text-sm">LEGAL</p>
        <h1 className="text-3xl font-bold text-gray-800 mt-2">
          Terms &amp; Conditions
        </h1>
        <p className="text-xs text-gray-400 mt-2">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-gray-600 text-sm leading-7">
          <p>
            By accessing the {INSTITUTE_INFO.name} website, you agree to use
            study materials, notices, and portal features responsibly for
            personal educational purposes.
          </p>
          <p>
            <strong>Admissions &amp; Fees:</strong> Batch timings, syllabus
            schedules, and fee plans are confirmed directly at the Gwalior
            center upon admission.
          </p>
          <p>
            <strong>Student Conduct:</strong> Regular attendance, respectful
            classroom behavior, and timely test participation are expected from
            all enrolled students.
          </p>
          <p>
            <strong>Demo Portal Notice:</strong> Sample progress data, results,
            and analytics charts shown in this preview are illustrative until
            connected to a live backend database.
          </p>
        </div>

        <Link
          href="/"
          className="inline-block mt-8 text-pink-600 font-semibold hover:underline"
        >
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}
