import Link from "next/link";
import { INSTITUTE_INFO } from "../lib/coachingData";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-pink-50 to-white text-gray-700 mt-auto border-t border-pink-100">
      <div className="max-w-7xl mx-auto px-6 py-14">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* About */}
          <div>
            <div className="flex items-center gap-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-bold">S</span>
              </div>
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  {INSTITUTE_INFO.shortName}
                </h2>
                <p className="text-xs text-pink-500 font-medium">Classes</p>
              </div>
            </div>

            <p className="text-gray-600 mt-5 leading-7 text-sm">
              Dedicated to quality education, personal attention, and a positive
              learning environment where every student can learn, grow, and
              achieve their academic goals.
            </p>

            <p className="text-pink-500 font-semibold mt-4 text-sm">
              {INSTITUTE_INFO.tagline}
            </p>

            <div className="flex gap-3 mt-5">
              <a
                href={`https://wa.me/${INSTITUTE_INFO.whatsappNumber}`}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 text-sm font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                W
              </a>
              <a
                href={`tel:${INSTITUTE_INFO.phone.replace(/\s+/g, "")}`}
                aria-label="Call us"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 text-sm font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                C
              </a>
              <a
                href={`mailto:${INSTITUTE_INFO.email}`}
                aria-label="Email us"
                className="w-9 h-9 flex items-center justify-center rounded-full bg-pink-100 text-pink-600 text-sm font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                @
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-5">Quick Links</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/" className="text-gray-600 hover:text-pink-500 transition">
                  Home
                </Link>
              </li>
              <li>
                <Link href="/about" className="text-gray-600 hover:text-pink-500 transition">
                  About Us
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-pink-500 transition">
                  Courses &amp; Batches
                </Link>
              </li>
              <li>
                <Link href="/projects" className="text-gray-600 hover:text-pink-500 transition">
                  Results &amp; Toppers
                </Link>
              </li>
              <li>
                <Link href="/analytics" className="text-gray-600 hover:text-pink-500 transition">
                  Admin Analytics
                </Link>
              </li>
              <li>
                <Link href="/contact" className="text-gray-600 hover:text-pink-500 transition">
                  Admission Enquiry
                </Link>
              </li>
            </ul>
          </div>

          {/* Courses */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-5">Our Courses</h3>
            <ul className="space-y-3 text-sm">
              <li>
                <Link href="/services" className="text-gray-600 hover:text-pink-500 transition">
                  Class 5th - 8th (Foundation)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-pink-500 transition">
                  Class 9th - 10th (All Subjects)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-pink-500 transition">
                  Class 11th - 12th (PCM)
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-pink-500 transition">
                  BCM &amp; Commerce
                </Link>
              </li>
              <li>
                <Link href="/services" className="text-gray-600 hover:text-pink-500 transition">
                  Arts &amp; Agriculture
                </Link>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-lg font-bold text-gray-800 mb-5">Get In Touch</h3>
            <ul className="space-y-4 text-sm">
              <li className="flex gap-3">
                <span className="text-pink-500">📍</span>
                <span className="text-gray-600">{INSTITUTE_INFO.location}</span>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500">📞</span>
                <a
                  href={`tel:${INSTITUTE_INFO.phone.replace(/\s+/g, "")}`}
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  {INSTITUTE_INFO.phone}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500">📧</span>
                <a
                  href={`mailto:${INSTITUTE_INFO.email}`}
                  className="text-gray-600 hover:text-pink-500 transition break-all"
                >
                  {INSTITUTE_INFO.email}
                </a>
              </li>
              <li className="flex gap-3">
                <span className="text-pink-500">🕒</span>
                <span className="text-gray-600">{INSTITUTE_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        {/* Parent Trust Section */}
        <div className="mt-12 bg-white border border-pink-100 rounded-2xl shadow-sm p-7">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div>
              <div className="text-3xl mb-2">👩‍🏫</div>
              <h4 className="font-bold text-gray-800">Caring Guidance</h4>
              <p className="text-sm text-gray-500 mt-2">
                Supportive teachers who focus on every student&apos;s learning.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">📖</div>
              <h4 className="font-bold text-gray-800">Strong Foundation</h4>
              <p className="text-sm text-gray-500 mt-2">
                Concept-based learning to build strong academic basics.
              </p>
            </div>
            <div>
              <div className="text-3xl mb-2">🌟</div>
              <h4 className="font-bold text-gray-800">Student Growth</h4>
              <p className="text-sm text-gray-500 mt-2">
                Regular practice and feedback to track real progress.
              </p>
            </div>
          </div>
        </div>

        {/* Admission CTA */}
        <div className="mt-10 bg-gradient-to-r from-pink-400 to-rose-400 rounded-2xl p-8 text-center shadow-md">
          <h3 className="text-2xl font-bold text-white">
            Give Your Child the Right Learning Environment
          </h3>
          <p className="text-white/90 mt-2">
            Start your child&apos;s learning journey with {INSTITUTE_INFO.name}.
          </p>
          <Link
            href="/contact"
            className="inline-block mt-5 bg-white text-pink-600 px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition"
          >
            Enquire About Admission →
          </Link>
        </div>

        {/* Bottom Footer */}
        <div className="border-t border-pink-100 mt-10 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 text-sm text-center">
              © 2026 {INSTITUTE_INFO.name}. All rights reserved.
            </p>
            <div className="flex flex-wrap justify-center gap-5 text-sm">
              <Link href="/privacy" className="text-gray-500 hover:text-pink-500 transition">
                Privacy Policy
              </Link>
              <Link href="/terms" className="text-gray-500 hover:text-pink-500 transition">
                Terms &amp; Conditions
              </Link>
              <Link href="/login" className="text-gray-500 hover:text-pink-500 transition">
                Student Login
              </Link>
              <Link href="/analytics" className="text-gray-500 hover:text-pink-500 transition">
                Admin Analytics
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
