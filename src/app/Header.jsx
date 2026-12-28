"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const NAV_LINKS = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About" },
  { href: "/services", label: "Courses" },
  { href: "/projects", label: "Results" },
  { href: "/analytics", label: "Analytics" },
  { href: "/contact", label: "Contact" },
];

export default function Header() {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="bg-white/95 backdrop-blur shadow-sm border-b border-pink-100 sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-3.5">
        <div className="flex items-center justify-between gap-4">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <Link
              href="/"
              className="w-11 h-11 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center shadow-md shrink-0"
            >
              <span className="text-white text-xl font-bold">S</span>
            </Link>

            <div>
              <Link href="/" className="block">
                <span className="block text-lg md:text-xl font-bold text-gray-900 leading-tight">
                  Smile&apos;s Learning Classes
                </span>
              </Link>

              <div className="text-xs font-medium mt-0.5">
                <Link
                  href="/learn"
                  className="text-pink-500 hover:text-rose-600 transition"
                >
                  Learn
                </Link>
                <span className="text-gray-300"> • </span>
                <Link
                  href="/grow"
                  className="text-pink-500 hover:text-rose-600 transition"
                >
                  Grow
                </Link>
                <span className="text-gray-300"> • </span>
                <Link
                  href="/succeed"
                  className="text-pink-500 hover:text-rose-600 transition"
                >
                  Succeed
                </Link>
              </div>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  className={`relative font-medium transition group ${
                    isActive
                      ? "text-pink-600"
                      : "text-gray-700 hover:text-pink-500"
                  }`}
                >
                  {item.label}
                  <span
                    className={`absolute left-0 -bottom-1.5 h-0.5 bg-pink-400 transition-all duration-300 ${
                      isActive ? "w-full" : "w-0 group-hover:w-full"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <Link
              href="/login"
              className="px-4 py-2 rounded-xl border border-pink-200 text-pink-600 text-sm font-semibold hover:bg-pink-50 transition"
            >
              Portal Login
            </Link>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white text-sm font-semibold shadow-md hover:shadow-lg hover:scale-[1.02] transition"
            >
              Join Now
              <span>→</span>
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            onClick={() => setMenuOpen((prev) => !prev)}
            className="lg:hidden p-2 rounded-lg text-pink-500 hover:bg-pink-50 transition cursor-pointer"
          >
            <span className="text-2xl leading-none block">
              {menuOpen ? "✕" : "☰"}
            </span>
          </button>
        </div>

        {/* Mobile Drawer */}
        {menuOpen && (
          <nav className="lg:hidden mt-4 pt-4 border-t border-pink-100 flex flex-col gap-2">
            {NAV_LINKS.map((item) => {
              const isActive =
                item.href === "/"
                  ? pathname === "/"
                  : pathname?.startsWith(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setMenuOpen(false)}
                  className={`px-3 py-2.5 rounded-xl font-medium transition ${
                    isActive
                      ? "bg-pink-50 text-pink-600"
                      : "text-gray-700 hover:bg-pink-50 hover:text-pink-600"
                  }`}
                >
                  {item.label}
                </Link>
              );
            })}

            <div className="grid grid-cols-2 gap-2.5 pt-3 mt-1 border-t border-pink-100">
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="text-center py-2.5 rounded-xl border border-pink-200 text-pink-600 font-semibold hover:bg-pink-50 transition"
              >
                Portal Login
              </Link>
              <Link
                href="/contact"
                onClick={() => setMenuOpen(false)}
                className="text-center py-2.5 rounded-xl bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold shadow-sm"
              >
                Join Now →
              </Link>
            </div>
          </nav>
        )}
      </div>
    </header>
  );
}
