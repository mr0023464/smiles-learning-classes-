"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { saveSession } from "../lib/coachingData";
import { trackEvent } from "../lib/analytics";
import {
  isSupabaseConfigured,
  supabaseGetMyProfile,
  supabaseSignIn,
  supabaseSignUp,
} from "../lib/supabaseClient";

export default function QuickLoginCard({ defaultMode = "signin" }) {
  const router = useRouter();
  const [mode, setMode] = useState(defaultMode); // "signin" | "signup"
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [info, setInfo] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setInfo("");

    if (!email.trim() || !password.trim()) {
      setError("Please enter both email and password.");
      return;
    }

    if (mode === "signup" && password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    // Fallback demo mode if Supabase env keys aren't set
    if (!isSupabaseConfigured) {
      saveSession({
        username: fullName.trim() || email.split("@")[0],
        email: email.trim(),
        role: "student",
        loggedInAt: new Date().toISOString(),
        authProvider: "demo",
      });
      trackEvent("login", "/", { role: "demo" });
      router.push("/Student-home");
      return;
    }

    setLoading(true);
    try {
      if (mode === "signup") {
        const result = await supabaseSignUp(
          email.trim(),
          password,
          fullName.trim()
        );
        if (result.needsConfirmation) {
          setInfo(
            "Account created! Please check your email inbox to confirm your account, then sign in."
          );
          setMode("signin");
          return;
        }

        const displayName =
          fullName.trim() ||
          result.session?.user?.user_metadata?.full_name ||
          email.split("@")[0];

        saveSession({
          username: displayName,
          email: email.trim(),
          role: "student",
          loggedInAt: new Date().toISOString(),
          authProvider: "supabase",
        });
        trackEvent("signup", "/login", { role: "student" });
        router.push("/Student-home");
        return;
      }

      // Sign in with real Supabase Auth
      const session = await supabaseSignIn(email.trim(), password);
      const profile = await supabaseGetMyProfile(session?.access_token);
      const role = profile?.role || "student";
      const displayName =
        profile?.full_name ||
        session?.user?.user_metadata?.full_name ||
        email.split("@")[0];

      saveSession({
        username: displayName,
        email: session?.user?.email || email.trim(),
        role,
        loggedInAt: new Date().toISOString(),
        authProvider: "supabase",
      });
      trackEvent("login", "/login", { role });

      if (role === "admin" || role === "teacher") {
        router.push("/analytics");
      } else {
        router.push("/Student-home");
      }
    } catch (err) {
      setError(err?.message || "Authentication failed. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-xl p-8 max-w-md mx-auto w-full border border-pink-100">
      <div className="flex justify-center mb-4">
        <div className="w-16 h-16 rounded-2xl bg-gradient-to-r from-pink-400 to-rose-400 flex items-center justify-center shadow-lg">
          <span className="text-white text-2xl font-bold">S</span>
        </div>
      </div>

      <h2 className="text-2xl font-bold text-gray-800 text-center">
        {mode === "signup" ? "Create Student Account" : "Portal Login"}
      </h2>
      <p className="text-gray-500 text-sm text-center mt-1.5">
        {mode === "signup"
          ? "Register to access courses, notes & quizzes"
          : "Sign in as Student, Teacher, or Admin"}
      </p>

      {/* Sign In / Sign Up Switcher */}
      <div className="mt-5 grid grid-cols-2 gap-1.5 bg-pink-50 p-1 rounded-xl">
        <button
          type="button"
          onClick={() => {
            setMode("signin");
            setError("");
            setInfo("");
          }}
          className={`py-2 text-sm font-semibold rounded-lg transition cursor-pointer ${
            mode === "signin"
              ? "bg-white text-pink-600 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Sign In
        </button>
        <button
          type="button"
          onClick={() => {
            setMode("signup");
            setError("");
            setInfo("");
          }}
          className={`py-2 text-sm font-semibold rounded-lg transition cursor-pointer ${
            mode === "signup"
              ? "bg-white text-pink-600 shadow-sm"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Student Sign Up
        </button>
      </div>

      <form onSubmit={handleSubmit} className="mt-5 space-y-4">
        {mode === "signup" && (
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">
              Full Name
            </label>
            <input
              type="text"
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder="e.g. Ananya Sharma"
              className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300 text-gray-800"
            />
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Email Address
          </label>
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="you@example.com"
            autoComplete="email"
            className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300 text-gray-800"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1.5">
            Password
          </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder={
              mode === "signup" ? "Minimum 6 characters" : "Enter your password"
            }
            autoComplete={
              mode === "signup" ? "new-password" : "current-password"
            }
            className="w-full px-4 py-3 border border-pink-200 rounded-xl outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300 text-gray-800"
          />
        </div>

        {error && (
          <p className="text-sm text-rose-600 bg-rose-50 border border-rose-200 rounded-lg px-3 py-2">
            {error}
          </p>
        )}

        {info && (
          <p className="text-sm text-emerald-700 bg-emerald-50 border border-emerald-200 rounded-lg px-3 py-2">
            {info}
          </p>
        )}

        <button
          type="submit"
          disabled={loading}
          className="block w-full text-center bg-gradient-to-r from-pink-400 to-rose-400 text-white py-3 rounded-xl font-semibold shadow-md hover:shadow-lg hover:scale-[1.01] transition cursor-pointer disabled:opacity-60"
        >
          {loading
            ? "Please wait..."
            : mode === "signup"
            ? "Create Account →"
            : "Sign In →"}
        </button>
      </form>

      <p className="text-center text-xs text-gray-400 mt-4">
        {isSupabaseConfigured
          ? "Secured by Supabase Auth • Admins open Analytics automatically."
          : "Demo mode: Supabase keys not configured."}
      </p>
    </div>
  );
}
