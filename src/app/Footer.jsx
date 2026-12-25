import React from "react";
import Link from "next/link";

function Footer() {
  return (
    <footer className="bg-gradient-to-b from-pink-50 to-white text-gray-700 mt-auto">

      {/* Main Footer */}
      <div className="max-w-7xl mx-auto px-6 py-14">

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* About */}
          <div>

            <div className="flex items-center gap-3">

              <div className="w-12 h-12 rounded-xl bg-gradient-to-r from-pink-300 to-rose-400 flex items-center justify-center shadow-md">
                <span className="text-white text-xl font-bold">
                  S
                </span>
              </div>

              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Smile&apos;s Learning
                </h2>

                <p className="text-xs text-pink-500 font-medium">
                  Classes
                </p>
              </div>

            </div>

            <p className="text-gray-600 mt-5 leading-7">
              Smile&apos;s Learning Classes is dedicated to providing quality
              education, personal attention and a positive learning
              environment where every student can learn, grow and achieve
              their goals.
            </p>

            <p className="text-pink-500 font-semibold mt-4">
              Learn • Grow • Succeed
            </p>

            {/* Social */}
            <div className="flex gap-3 mt-6">

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-100 text-pink-500 font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                F
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-100 text-pink-500 font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                I
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-100 text-pink-500 font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                Y
              </a>

              <a
                href="#"
                className="w-10 h-10 flex items-center justify-center rounded-full bg-pink-100 text-pink-500 font-semibold hover:bg-pink-400 hover:text-white transition"
              >
                X
              </a>

            </div>

          </div>


          {/* Quick Links */}
          <div>

            <h3 className="text-lg font-bold text-gray-800 mb-5">
              Quick Links
            </h3>

            <ul className="space-y-3">

              <li>
                <Link
                  href="/"
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  Home
                </Link>
              </li>

              <li>
                <a
                  href="/about"
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  About Us
                </a>
              </li>

              <li>
                <a
                  href="/services"
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  Courses
                </a>
              </li>

              <li>
                <a
                  href="/projects"
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  Results
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  Contact Us
                </a>
              </li>

              <li>
                <a
                  href="/contact"
                  className="text-gray-600 hover:text-pink-500 transition"
                >
                  Admission
                </a>
              </li>

            </ul>

          </div>


          {/* Courses */}
          <div>

            <h3 className="text-lg font-bold text-gray-800 mb-5">
              Our Courses
            </h3>

            <ul className="space-y-3">

              <li className="text-gray-600 hover:text-pink-500 transition">
                Class 5th - 10th
              </li>

              <li className="text-gray-600 hover:text-pink-500 transition">
                All Subjects
              </li>

              <li className="text-gray-600 hover:text-pink-500 transition">
                Class 11th - 12th
              </li>

              <li className="text-gray-600 hover:text-pink-500 transition">
                PCM
              </li>

              <li className="text-gray-600 hover:text-pink-500 transition">
                BCM & Commerce
              </li>

              <li className="text-gray-600 hover:text-pink-500 transition">
                Arts & Agriculture
              </li>

            </ul>

          </div>


          {/* Contact */}
          <div>

            <h3 className="text-lg font-bold text-gray-800 mb-5">
              Get In Touch
            </h3>

            <ul className="space-y-4">

              <li className="flex gap-3">
                <span className="text-pink-500">📍</span>
                <span className="text-gray-600">
                  Gwalior, Madhya Pradesh, India
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-pink-500">📞</span>
                <span className="text-gray-600">
                  +91 98765 43210
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-pink-500">📧</span>
                <span className="text-gray-600">
                  info@smileslearningclasses.com
                </span>
              </li>

              <li className="flex gap-3">
                <span className="text-pink-500">🕒</span>
                <span className="text-gray-600">
                  Mon - Sat: 8:00 AM - 7:00 PM
                </span>
              </li>

            </ul>

          </div>

        </div>


        {/* Parent Trust Section */}
        <div className="mt-12 bg-white border border-pink-100 rounded-2xl shadow-sm p-7">

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">

            <div>
              <div className="text-3xl mb-2">
                👩‍🏫
              </div>

              <h4 className="font-bold text-gray-800">
                Caring Guidance
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                Supportive teachers who focus on every student&apos;s learning.
              </p>
            </div>


            <div>
              <div className="text-3xl mb-2">
                📖
              </div>

              <h4 className="font-bold text-gray-800">
                Strong Foundation
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                Concept-based learning to build strong academic basics.
              </p>
            </div>


            <div>
              <div className="text-3xl mb-2">
                🌟
              </div>

              <h4 className="font-bold text-gray-800">
                Student Growth
              </h4>

              <p className="text-sm text-gray-500 mt-2">
                Regular practice and guidance to help students progress.
              </p>
            </div>

          </div>

        </div>


        {/* Admission CTA */}
        <div className="mt-10 bg-gradient-to-r from-pink-300 to-rose-400 rounded-2xl p-8 text-center shadow-md">

          <h3 className="text-2xl font-bold text-white">
            Give Your Child the Right Learning Environment
          </h3>

          <p className="text-white/90 mt-2">
            Start your child&apos;s learning journey with Smile&apos;s Learning Classes.
          </p>

          <a
            href="/contact"
            className="inline-block mt-5 bg-white text-pink-500 px-6 py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-105 transition"
          >
            Enquire About Admission →
          </a>

        </div>


        {/* Bottom Footer */}
        <div className="border-t border-pink-100 mt-10 pt-6">

          <div className="flex flex-col md:flex-row justify-between items-center gap-4">

            <p className="text-gray-500 text-sm text-center">
              © 2026 Smile&apos;s Learning Classes. All rights reserved.
            </p>

            <div className="flex flex-wrap justify-center gap-5 text-sm">

              <a
                href="#"
                className="text-gray-500 hover:text-pink-500 transition"
              >
                Privacy Policy
              </a>

              <a
                href="#"
                className="text-gray-500 hover:text-pink-500 transition"
              >
                Terms & Conditions
              </a>

              <a
                href="#"
                className="text-gray-500 hover:text-pink-500 transition"
              >
                Student Login
              </a>

            </div>

          </div>

        </div>

      </div>

    </footer>
  );
}

export default Footer;





