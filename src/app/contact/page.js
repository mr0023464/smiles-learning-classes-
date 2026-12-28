"use client";

import { Suspense, useState } from "react";
import { useSearchParams } from "next/navigation";
import Link from "next/link";
import { INSTITUTE_INFO, submitEnquiry } from "../../lib/coachingData";
import { trackEvent } from "../../lib/analytics";

const CLASS_OPTIONS = [
  "Class 5th to 8th (Foundation)",
  "Class 9th & 10th (Board Prep)",
  "Class 11th & 12th (PCM)",
  "Class 11th & 12th (BCM & Commerce)",
  "Class 11th & 12th (Arts)",
  "Class 11th & 12th (Agriculture)",
];

function ContactForm() {
  const searchParams = useSearchParams();
  const preselectedCourse = searchParams.get("course");
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [studentClass, setStudentClass] = useState(() =>
    preselectedCourse && CLASS_OPTIONS.includes(preselectedCourse)
      ? preselectedCourse
      : CLASS_OPTIONS[1]
  );
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(null);
  const [savedTo, setSavedTo] = useState(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) {
      setError("Please enter student/parent name and phone number.");
      return;
    }

    setError("");
    setSubmitting(true);
    try {
      const result = await submitEnquiry({
        name: name.trim(),
        phone: phone.trim(),
        email: email.trim(),
        studentClass,
        message: message.trim(),
      });
      trackEvent("enquiry_submitted", "/contact", { studentClass });
      setSubmitted(result.item);
      setSavedTo(result.savedTo);
      setName("");
      setPhone("");
      setEmail("");
      setMessage("");
    } finally {
      setSubmitting(false);
    }
  };

  const whatsappText = encodeURIComponent(
    `Hello Smile's Learning Classes! I want to enquire about ${studentClass}.`
  );

  return (
    <div className="bg-white p-8 rounded-2xl shadow-sm border border-pink-100">
      <h2 className="text-2xl font-bold text-gray-800">Admission Enquiry Form</h2>
      <p className="text-sm text-gray-500 mt-1.5">
        Fill out the form below — saved enquiries appear live in the{" "}
        <Link href="/analytics" className="text-pink-600 font-semibold underline">
          Analytics Dashboard
        </Link>
        .
      </p>

      {submitted && (
        <div className="mt-5 p-4 rounded-xl bg-emerald-50 border border-emerald-200 text-emerald-800 text-sm">
          <p className="font-bold">Thank you, {submitted.name}! 🎉</p>
          <p className="mt-1">
            Your enquiry for <span className="font-semibold">{submitted.studentClass}</span>{" "}
            has been saved{" "}
            {savedTo === "supabase" ? "to Supabase database" : "in demo browser storage"}.{" "}
            We will contact you shortly on {submitted.phone}.
          </p>
          <Link
            href="/analytics"
            className="inline-block mt-2 text-emerald-700 font-semibold underline"
          >
            View this enquiry in Admin Analytics →
          </Link>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-6 space-y-4">
        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Student / Parent Name *
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Enter full name"
            className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300"
          />
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Phone / WhatsApp Number *
            </label>
            <input
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder="+91 98765 43210"
              className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1.5">
              Email Address (Optional)
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300"
            />
          </div>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Class &amp; Stream
          </label>
          <select
            value={studentClass}
            onChange={(e) => setStudentClass(e.target.value)}
            className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 bg-white text-gray-800"
          >
            {CLASS_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-semibold text-gray-700 mb-1.5">
            Message / Questions
          </label>
          <textarea
            rows={4}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Preferred batch timing, subjects needed, or any questions..."
            className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 resize-none"
          />
        </div>

        {error && (
          <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        <div className="flex flex-col sm:flex-row gap-3 pt-1">
          <button
            type="submit"
            disabled={submitting}
            className="flex-1 bg-gradient-to-r from-pink-400 to-rose-400 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg transition cursor-pointer disabled:opacity-60"
          >
            {submitting ? "Submitting..." : "Submit Enquiry →"}
          </button>
          <a
            href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}?text=${whatsappText}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackEvent("whatsapp_click", "/contact")}
            className="px-5 py-3 rounded-xl bg-emerald-500 text-white font-semibold text-center hover:bg-emerald-600 transition"
          >
            WhatsApp Us
          </a>
        </div>
      </form>
    </div>
  );
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-pink-50">
      <section className="bg-gradient-to-r from-pink-100 via-pink-50 to-rose-100 py-16">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <p className="text-pink-500 font-semibold text-sm tracking-wide">
            CONTACT &amp; ADMISSIONS
          </p>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-800 mt-3">
            Get in Touch With Us
          </h1>
          <p className="mt-4 text-gray-600 text-lg max-w-2xl mx-auto">
            Have questions about admissions, batch timings, fees, or demo
            classes? We&apos;d love to hear from you.
          </p>
        </div>
      </section>

      <section className="max-w-6xl mx-auto px-6 py-16">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8">
          {/* Contact Details */}
          <div className="lg:col-span-2 bg-white p-8 rounded-2xl shadow-sm border border-pink-100 flex flex-col justify-between">
            <div>
              <h2 className="text-2xl font-bold text-gray-800">
                Center Details
              </h2>
              <p className="text-gray-600 mt-3 text-sm leading-7">
                Visit our Gwalior center during class hours for one-on-one
                counseling and demo scheduling.
              </p>

              <div className="mt-8 space-y-6 text-sm">
                <div className="flex gap-3">
                  <span className="text-xl">📍</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Address</h3>
                    <p className="text-gray-600 mt-1">
                      {INSTITUTE_INFO.location}
                    </p>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="text-xl">📞</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Phone</h3>
                    <a
                      href={`tel:${INSTITUTE_INFO.phone.replace(/\s+/g, "")}`}
                      className="text-pink-600 hover:underline mt-1 block"
                    >
                      {INSTITUTE_INFO.phone}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="text-xl">📧</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Email</h3>
                    <a
                      href={`mailto:${INSTITUTE_INFO.email}`}
                      className="text-pink-600 hover:underline mt-1 block break-all"
                    >
                      {INSTITUTE_INFO.email}
                    </a>
                  </div>
                </div>

                <div className="flex gap-3">
                  <span className="text-xl">🕒</span>
                  <div>
                    <h3 className="font-bold text-gray-800">Class Hours</h3>
                    <p className="text-gray-600 mt-1">{INSTITUTE_INFO.hours}</p>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-8 p-5 rounded-xl bg-pink-50 border border-pink-100 text-sm">
              <p className="font-bold text-gray-800">Free Demo Week 🎁</p>
              <p className="text-gray-600 mt-1 leading-6">
                New students can attend up to 2 trial sessions before confirming
                admission.
              </p>
            </div>
          </div>

          {/* Enquiry Form */}
          <div className="lg:col-span-3">
            <Suspense
              fallback={
                <div className="bg-white p-8 rounded-2xl border border-pink-100 text-gray-500">
                  Loading enquiry form...
                </div>
              }
            >
              <ContactForm />
            </Suspense>
          </div>
        </div>
      </section>
    </div>
  );
}
