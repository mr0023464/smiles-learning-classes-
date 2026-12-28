import Link from "next/link";
import { INSTITUTE_INFO } from "../../lib/coachingData";

export default function PrivacyPage() {
  return (
    <div className="min-h-screen bg-pink-50 py-16 px-6">
      <div className="max-w-3xl mx-auto bg-white rounded-2xl p-8 md:p-10 shadow-sm border border-pink-100">
        <p className="text-pink-500 font-semibold text-sm">LEGAL</p>
        <h1 className="text-3xl font-bold text-gray-800 mt-2">Privacy Policy</h1>
        <p className="text-xs text-gray-400 mt-2">Last updated: December 2026</p>

        <div className="mt-6 space-y-5 text-gray-600 text-sm leading-7">
          <p>
            At {INSTITUTE_INFO.name}, we respect the privacy of students,
            parents, and website visitors.
          </p>
          <p>
            <strong>Information We Collect:</strong> When you submit an
            admission enquiry, we collect your name, phone number, email
            (optional), class/stream preference, and message solely to respond
            to your request.
          </p>
          <p>
            <strong>Local Demo Storage:</strong> In this preview build, demo
            login sessions, submitted enquiries, and page view counts are stored
            locally in your browser (<code>localStorage</code>) and are not sent
            to any third-party server.
          </p>
          <p>
            <strong>Contact:</strong> For privacy questions, reach us at{" "}
            <a
              href={`mailto:${INSTITUTE_INFO.email}`}
              className="text-pink-600 hover:underline"
            >
              {INSTITUTE_INFO.email}
            </a>
            .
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
