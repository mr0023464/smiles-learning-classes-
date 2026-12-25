import React from "react";
import Link from "next/link";

function Header() {
  return (
    <header className="bg-white shadow-md sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-11 h-11 rounded-xl bg-gradient-to-r from-pink-300 to-rose-400 flex items-center justify-center shadow-lg"
            >
              <span className="text-white text-xl font-bold">S</span>
            </Link>

            <div>
              <Link href="/" className="block">
                <h1 className="text-xl font-bold text-gray-900">
                  Smile&apos;s Learning Classes
                </h1>
              </Link>

              <div className="text-xs font-medium">
                <Link
                  href="/learn"
                  className="text-pink-400 hover:text-rose-500 transition"
                >
                  Learn
                </Link>
                <span className="text-gray-400"> • </span>
                <Link
                  href="/grow"
                  className="text-pink-400 hover:text-rose-500 transition"
                >
                  Grow
                </Link>
                <span className="text-gray-400"> • </span>
                <Link
                  href="/succeed"
                  className="text-pink-400 hover:text-rose-500 transition"
                >
                  Succeed
                </Link>
              </div>
            </div>
          </div>

          {/* Navigation */}
          <nav className="hidden md:flex items-center gap-8">
            <Link
              href="/"
              className="relative text-gray-700 font-medium hover:text-pink-500 transition group"
            >
              Home
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/about"
              className="relative text-gray-700 font-medium hover:text-pink-500 transition group"
            >
              About
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/services"
              className="relative text-gray-700 font-medium hover:text-pink-500 transition group"
            >
              Courses
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/projects"
              className="relative text-gray-700 font-medium hover:text-pink-500 transition group"
            >
              Results
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300"></span>
            </Link>

            <Link
              href="/contact"
              className="relative text-gray-700 font-medium hover:text-pink-500 transition group"
            >
              Contact
              <span className="absolute left-0 -bottom-2 w-0 h-0.5 bg-pink-400 group-hover:w-full transition-all duration-300"></span>
            </Link>
          </nav>

          {/* CTA Button */}
          <div className="hidden md:block">
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-300 to-rose-400 text-white font-semibold shadow-md hover:shadow-xl hover:scale-105 transition-all duration-300"
            >
              Join Now
              <span>→</span>
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button className="md:hidden p-2 rounded-lg hover:bg-pink-50 transition">
            <span className="text-2xl text-pink-500">☰</span>
          </button>
        </div>
      </div>
    </header>
  );
}

export default Header;
