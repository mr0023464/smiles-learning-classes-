"use client";

import { useCallback, useEffect, useMemo, useState, useSyncExternalStore } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  ANALYTICS_SAMPLE,
  DB_SCHEMA_BLUEPRINT,
  DEFAULT_ENQUIRIES,
  clearSession,
  fetchEnquiriesCloud,
  loadEnquiries,
  updateEnquiryStatus,
  updateEnquiryStatusCloud,
} from "../../lib/coachingData";
import {
  clearAnalyticsEvents,
  fetchAnalyticsEventsCloud,
  loadAnalyticsEvents,
} from "../../lib/analytics";
import {
  getStoredAuthSession,
  isSupabaseConfigured,
  supabaseSignOut,
} from "../../lib/supabaseClient";

const DASHBOARD_TABS = [
  { id: "overview", label: "Overview & Charts" },
  { id: "enquiries", label: "Admission Enquiries" },
  { id: "activity", label: "Live Site Events" },
  { id: "schema", label: "Database Blueprint" },
];

const STATUS_BADGE = {
  New: "bg-pink-100 text-pink-700",
  Contacted: "bg-amber-100 text-amber-700",
  Enrolled: "bg-emerald-100 text-emerald-700",
};

const subscribeNoop = () => () => {};
const EMPTY_ARRAY = [];

export default function AnalyticsDashboardPage() {
  const router = useRouter();
  const [tab, setTab] = useState("overview");
  const [version, setVersion] = useState(0);
  const [cloudEnquiries, setCloudEnquiries] = useState(null);
  const [cloudEvents, setCloudEvents] = useState(null);
  const [syncMode, setSyncMode] = useState("checking"); // checking | supabase | unauthenticated | forbidden | local
  const [statusError, setStatusError] = useState("");
  const [syncing, setSyncing] = useState(false);

  const hydrated = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const authUser = useMemo(() => {
    void version;
    return hydrated ? getStoredAuthSession()?.user || null : null;
  }, [hydrated, version]);

  const loadCloudData = useCallback(async () => {
    if (!isSupabaseConfigured) {
      setSyncMode("local");
      setCloudEnquiries(null);
      setCloudEvents(null);
      return;
    }

    setSyncing(true);
    setStatusError("");
    try {
      const [enqRes, evRes] = await Promise.all([
        fetchEnquiriesCloud(),
        fetchAnalyticsEventsCloud(120),
      ]);

      if (enqRes.mode === "supabase") {
        setCloudEnquiries(enqRes.rows || []);
        setCloudEvents(evRes.mode === "supabase" ? evRes.rows || [] : []);
        setSyncMode("supabase");
      } else if (enqRes.mode === "unauthenticated") {
        setCloudEnquiries(null);
        setCloudEvents(null);
        setSyncMode("unauthenticated");
      } else if (enqRes.mode === "forbidden") {
        setCloudEnquiries(null);
        setCloudEvents(null);
        setSyncMode("forbidden");
      } else {
        setCloudEnquiries(null);
        setCloudEvents(null);
        setSyncMode("local");
      }
    } finally {
      setSyncing(false);
    }
  }, []);

  useEffect(() => {
    let active = true;
    const run = async () => {
      if (!active) return;
      await loadCloudData();
    };
    run();
    return () => {
      active = false;
    };
  }, [loadCloudData, version]);

  const enquiries = useMemo(() => {
    if (syncMode === "supabase" && Array.isArray(cloudEnquiries)) {
      return cloudEnquiries;
    }
    void version;
    return hydrated ? loadEnquiries() : DEFAULT_ENQUIRIES;
  }, [syncMode, cloudEnquiries, hydrated, version]);

  const events = useMemo(() => {
    if (syncMode === "supabase" && Array.isArray(cloudEvents)) {
      return cloudEvents;
    }
    void version;
    return hydrated ? loadAnalyticsEvents() : EMPTY_ARRAY;
  }, [syncMode, cloudEvents, hydrated, version]);

  const totalStudents = useMemo(
    () =>
      ANALYTICS_SAMPLE.streamDistribution.reduce(
        (sum, item) => sum + item.students,
        0
      ),
    []
  );

  const avgTestScore = useMemo(
    () =>
      Math.round(
        ANALYTICS_SAMPLE.subjectScores.reduce(
          (sum, item) => sum + item.avgScore,
          0
        ) / ANALYTICS_SAMPLE.subjectScores.length
      ),
    []
  );

  const maxFunnel = Math.max(
    ...ANALYTICS_SAMPLE.monthlyFunnel.map((m) => m.enquiries)
  );

  const pageViewCounts = useMemo(() => {
    const counts = {};
    for (const ev of events) {
      if (ev.eventName === "page_view") {
        counts[ev.path] = (counts[ev.path] || 0) + 1;
      }
    }
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 6);
  }, [events]);

  const handleStatusChange = async (id, status) => {
    setStatusError("");
    if (syncMode === "supabase") {
      // Optimistically update UI, then persist to Supabase PostgreSQL
      setCloudEnquiries((prev) =>
        Array.isArray(prev)
          ? prev.map((item) => (item.id === id ? { ...item, status } : item))
          : prev
      );
      try {
        await updateEnquiryStatusCloud(id, status);
      } catch (err) {
        setStatusError(err?.message || "Failed to update status in Supabase.");
        await loadCloudData();
      }
      return;
    }

    updateEnquiryStatus(id, status);
    setVersion((v) => v + 1);
  };

  const handleSignOut = async () => {
    await supabaseSignOut();
    clearSession();
    setVersion((v) => v + 1);
    router.push("/login");
  };

  const handleExportCsv = () => {
    const headers = [
      "Name",
      "Phone",
      "Email",
      "Class/Stream",
      "Status",
      "Source",
      "Message",
      "Date",
    ];
    const rows = enquiries.map((e) => [
      e.name,
      e.phone,
      e.email,
      e.studentClass,
      e.status,
      e.source,
      (e.message || "").replaceAll('"', '""'),
      new Date(e.createdAt).toLocaleDateString(),
    ]);
    const csv = [headers, ...rows]
      .map((row) => row.map((cell) => `"${cell ?? ""}"`).join(","))
      .join("\n");

    const blob = new Blob([csv], { type: "text/csv;charset=utf-8;" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = "smiles-learning-enquiries.csv";
    link.click();
    URL.revokeObjectURL(url);
  };

  const newEnquiriesCount = enquiries.filter((e) => e.status === "New").length;
  const enrolledCount = enquiries.filter((e) => e.status === "Enrolled").length;

  return (
    <div className="min-h-screen bg-pink-50">
      {/* Header Banner */}
      <section className="bg-gradient-to-r from-pink-400 to-rose-400 text-white">
        <div className="max-w-7xl mx-auto px-6 py-12 flex flex-col md:flex-row md:items-center md:justify-between gap-5">
          <div>
            <p className="text-white/90 text-xs font-semibold uppercase tracking-wide">
              {syncMode === "supabase"
                ? `Live Supabase Sync • ${authUser?.email || "Admin"}`
                : "Institute Insights • Protected by Supabase Auth"}
            </p>
            <h1 className="text-3xl md:text-4xl font-bold mt-2">
              Analytics &amp; Admin Dashboard
            </h1>
            <p className="text-white/90 text-sm md:text-base mt-2 max-w-2xl">
              Track admissions funnel, batch strength, test performance, fee
              status, and live enquiries submitted from your website.
            </p>
          </div>
          <div className="flex gap-2.5 flex-wrap">
            {syncMode === "supabase" && (
              <button
                type="button"
                onClick={loadCloudData}
                disabled={syncing}
                className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/40 text-white text-sm font-semibold hover:bg-white/25 transition cursor-pointer disabled:opacity-60"
              >
                {syncing ? "Refreshing..." : "Refresh Live Data"}
              </button>
            )}
            <Link
              href="/contact"
              className="px-4 py-2.5 rounded-xl bg-white text-pink-600 text-sm font-semibold shadow-sm hover:bg-pink-50 transition"
            >
              + Add Test Enquiry
            </Link>
            <button
              type="button"
              onClick={handleExportCsv}
              className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/40 text-white text-sm font-semibold hover:bg-white/25 transition cursor-pointer"
            >
              Export CSV
            </button>
            {authUser && (
              <button
                type="button"
                onClick={handleSignOut}
                className="px-4 py-2.5 rounded-xl bg-white/15 border border-white/40 text-white text-sm font-semibold hover:bg-white/25 transition cursor-pointer"
              >
                Sign Out
              </button>
            )}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-6 py-10">
        {/* KPI Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 xl:grid-cols-6 gap-4 mb-8">
          <KpiCard label="Total Students" value={totalStudents} sub="Active batches" />
          <KpiCard
            label="Total Enquiries"
            value={enquiries.length}
            sub={syncMode === "supabase" ? "From Supabase DB" : `${newEnquiriesCount} New`}
            highlight
          />
          <KpiCard
            label="Enrolled Leads"
            value={enrolledCount}
            sub={`${newEnquiriesCount} New pending`}
          />
          <KpiCard
            label="Avg. Attendance"
            value={`${ANALYTICS_SAMPLE.attendanceRate}%`}
            sub="Last 30 days"
          />
          <KpiCard label="Avg. Test Score" value={`${avgTestScore}%`} sub="Across subjects" />
          <KpiCard
            label="Fees Collected"
            value={ANALYTICS_SAMPLE.feePaidPercent + "%"}
            sub={ANALYTICS_SAMPLE.totalFeeCollected}
          />
        </div>

        {/* Auth / Connection Status Banner */}
        <div className="mb-6 px-4 py-3.5 rounded-xl bg-white border border-pink-100 text-xs text-gray-600 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div>
            {syncMode === "supabase" && (
              <>
                <strong className="text-emerald-600">● Live Cloud Mode (Supabase):</strong>{" "}
                Showing real enquiries &amp; page events straight from PostgreSQL.
                Status updates save permanently to Supabase!
              </>
            )}
            {syncMode === "unauthenticated" && (
              <>
                <strong className="text-amber-600">● Admin Sign-In Required for Cloud Data:</strong>{" "}
                Student phone numbers &amp; emails are protected by RLS. Sign in with
                your Admin Supabase account to view &amp; manage all live enquiries here.
              </>
            )}
            {syncMode === "forbidden" && (
              <>
                <strong className="text-rose-600">● Admin Role Required:</strong>{" "}
                You are signed in as <strong>{authUser?.email}</strong>, which does not
                have <code>admin</code> or <code>teacher</code> role in{" "}
                <code>public.profiles</code> yet.
              </>
            )}
            {syncMode === "local" && (
              <>
                <strong className="text-amber-600">● Demo Mode (localStorage):</strong>{" "}
                Add Supabase keys to <code>.env.local</code> to enable cloud sync.
              </>
            )}
            {syncMode === "checking" && (
              <span className="text-gray-500">Checking Supabase connection...</span>
            )}
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {(syncMode === "unauthenticated" || syncMode === "forbidden") && (
              <Link
                href="/login"
                className="px-3.5 py-1.5 rounded-lg bg-gradient-to-r from-pink-400 to-rose-400 text-white font-semibold hover:shadow-sm transition"
              >
                Admin Sign In →
              </Link>
            )}
            <button
              type="button"
              onClick={() => setTab("schema")}
              className="text-pink-600 font-semibold hover:underline cursor-pointer"
            >
              SQL Schema →
            </button>
          </div>
        </div>

        {statusError && (
          <div className="mb-6 px-4 py-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-700 text-xs">
            {statusError}
          </div>
        )}

        {/* Tabs */}
        <div className="flex flex-wrap gap-2 bg-white p-2 rounded-2xl border border-pink-100 shadow-sm mb-8">
          {DASHBOARD_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setTab(item.id)}
              className={`px-4 py-2.5 rounded-xl text-sm font-semibold transition cursor-pointer ${
                tab === item.id
                  ? "bg-gradient-to-r from-pink-400 to-rose-400 text-white shadow-sm"
                  : "text-gray-600 hover:bg-pink-50 hover:text-pink-600"
              }`}
            >
              {item.label}
              {item.id === "enquiries" && newEnquiriesCount > 0 && (
                <span className="ml-2 px-2 py-0.5 text-xs rounded-full bg-white/90 text-pink-600">
                  {newEnquiriesCount}
                </span>
              )}
            </button>
          ))}
        </div>

        {/* OVERVIEW CHARTS */}
        {tab === "overview" && (
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
            {/* Enquiries vs Admissions Chart */}
            <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
              <div className="flex items-start justify-between gap-3 mb-6">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    Monthly Enquiries vs Admissions
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Last 6 months growth funnel (sample chart)
                  </p>
                </div>
                <div className="flex items-center gap-3 text-xs text-gray-600">
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-pink-200 inline-block" />
                    Enquiries
                  </span>
                  <span className="inline-flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-sm bg-rose-400 inline-block" />
                    Admissions
                  </span>
                </div>
              </div>

              <div className="h-56 flex items-end justify-between gap-3 pt-4 border-b border-pink-100">
                {ANALYTICS_SAMPLE.monthlyFunnel.map((item) => {
                  const enqH = Math.round((item.enquiries / maxFunnel) * 100);
                  const admH = Math.round((item.admissions / maxFunnel) * 100);
                  return (
                    <div
                      key={item.month}
                      className="flex-1 flex flex-col items-center h-full justify-end"
                    >
                      <div className="w-full flex items-end justify-center gap-1 h-full">
                        <div
                          title={`${item.month}: ${item.enquiries} enquiries`}
                          className="w-4 sm:w-5 bg-pink-200 rounded-t-md transition-all"
                          style={{ height: `${enqH}%` }}
                        />
                        <div
                          title={`${item.month}: ${item.admissions} admissions`}
                          className="w-4 sm:w-5 bg-rose-400 rounded-t-md transition-all"
                          style={{ height: `${admH}%` }}
                        />
                      </div>
                      <span className="text-xs text-gray-500 mt-2 font-medium">
                        {item.month}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Students by Class & Stream */}
            <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
              <h2 className="text-lg font-bold text-gray-800">
                Students by Class &amp; Stream
              </h2>
              <p className="text-xs text-gray-500 mt-1 mb-6">
                Total enrollment: {totalStudents} students (sample chart)
              </p>

              <div className="space-y-4">
                {ANALYTICS_SAMPLE.streamDistribution.map((row) => {
                  const pct = Math.round((row.students / totalStudents) * 100);
                  return (
                    <div key={row.label}>
                      <div className="flex justify-between text-sm mb-1.5">
                        <span className="font-medium text-gray-700">
                          {row.label}
                        </span>
                        <span className="text-gray-500">
                          <strong className="text-gray-800">{row.students}</strong>{" "}
                          ({pct}%)
                        </span>
                      </div>
                      <div className="w-full h-3 rounded-full bg-pink-50 overflow-hidden">
                        <div
                          className={`h-full rounded-full ${row.color}`}
                          style={{ width: `${pct}%` }}
                        />
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Subject-wise Average Scores */}
            <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
              <h2 className="text-lg font-bold text-gray-800">
                Subject-wise Average Test Scores
              </h2>
              <p className="text-xs text-gray-500 mt-1 mb-6">
                Identify which subjects need extra revision sessions
              </p>
              <div className="space-y-4">
                {ANALYTICS_SAMPLE.subjectScores.map((s) => (
                  <div key={s.subject}>
                    <div className="flex justify-between text-sm mb-1">
                      <span className="font-medium text-gray-700">
                        {s.subject}
                      </span>
                      <span className="font-bold text-pink-600">
                        {s.avgScore}%
                      </span>
                    </div>
                    <div className="w-full h-2.5 bg-pink-50 rounded-full overflow-hidden">
                      <div
                        className="h-full bg-gradient-to-r from-pink-400 to-rose-400 rounded-full"
                        style={{ width: `${s.avgScore}%` }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Fee & Attendance Summary */}
            <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7 flex flex-col justify-between">
              <div>
                <h2 className="text-lg font-bold text-gray-800">
                  Operations Health Summary
                </h2>
                <p className="text-xs text-gray-500 mt-1 mb-6">
                  Monthly fee status &amp; attendance consistency
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="p-5 rounded-xl bg-emerald-50 border border-emerald-100">
                    <p className="text-xs font-semibold text-emerald-700">
                      Fees Collected (This Month)
                    </p>
                    <p className="text-2xl font-bold text-emerald-800 mt-1">
                      {ANALYTICS_SAMPLE.totalFeeCollected}
                    </p>
                    <p className="text-xs text-emerald-700 mt-1">
                      {ANALYTICS_SAMPLE.feePaidPercent}% of students paid
                    </p>
                  </div>
                  <div className="p-5 rounded-xl bg-amber-50 border border-amber-100">
                    <p className="text-xs font-semibold text-amber-700">
                      Pending Fee Reminders
                    </p>
                    <p className="text-2xl font-bold text-amber-800 mt-1">
                      {ANALYTICS_SAMPLE.pendingFeesCount}
                    </p>
                    <p className="text-xs text-amber-700 mt-1">
                      Send WhatsApp reminders
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-6 p-4 rounded-xl bg-pink-50 border border-pink-100 text-xs text-gray-600 leading-5">
                <strong className="text-gray-800">Cloud Security Active:</strong>{" "}
                Only users with <code>role = &apos;admin&apos;</code> or{" "}
                <code>&apos;teacher&apos;</code> in Supabase can read or update
                admission enquiries.
              </div>
            </div>
          </div>
        )}

        {/* ENQUIRIES INBOX */}
        {tab === "enquiries" && (
          <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7 overflow-x-auto">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-5">
              <div>
                <h2 className="text-xl font-bold text-gray-800">
                  Admission Enquiries ({enquiries.length})
                </h2>
                <p className="text-xs text-gray-500 mt-1">
                  {syncMode === "supabase"
                    ? "Live data synced directly with Supabase PostgreSQL."
                    : "Sign in as Admin at /login to load live enquiries from Supabase."}
                </p>
              </div>
              {syncMode === "supabase" && (
                <button
                  type="button"
                  onClick={loadCloudData}
                  className="px-3.5 py-2 rounded-xl border border-pink-200 text-pink-600 text-xs font-semibold hover:bg-pink-50 cursor-pointer self-start"
                >
                  Refresh
                </button>
              )}
            </div>

            {enquiries.length === 0 ? (
              <p className="text-sm text-gray-500 py-8 text-center">
                No enquiries yet. Submit one from{" "}
                <Link href="/contact" className="text-pink-600 underline">
                  /contact
                </Link>
                .
              </p>
            ) : (
              <table className="w-full text-sm text-left min-w-[720px]">
                <thead>
                  <tr className="border-b border-pink-100 text-gray-500">
                    <th className="py-3 pr-4 font-semibold">Name</th>
                    <th className="py-3 pr-4 font-semibold">Phone</th>
                    <th className="py-3 pr-4 font-semibold">Class / Stream</th>
                    <th className="py-3 pr-4 font-semibold">Message</th>
                    <th className="py-3 pr-4 font-semibold">Source</th>
                    <th className="py-3 font-semibold">Status</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-pink-50">
                  {enquiries.map((item) => (
                    <tr key={item.id} className="align-top">
                      <td className="py-4 pr-4">
                        <p className="font-semibold text-gray-800">{item.name}</p>
                        {item.email && (
                          <p className="text-xs text-gray-500">{item.email}</p>
                        )}
                        <p className="text-xs text-gray-400">
                          {new Date(item.createdAt).toLocaleString()}
                        </p>
                      </td>
                      <td className="py-4 pr-4 text-gray-600 whitespace-nowrap">
                        {item.phone}
                      </td>
                      <td className="py-4 pr-4 text-gray-700 font-medium">
                        {item.studentClass}
                      </td>
                      <td className="py-4 pr-4 text-gray-600 max-w-xs">
                        {item.message || "—"}
                      </td>
                      <td className="py-4 pr-4 text-xs text-gray-500 whitespace-nowrap">
                        {item.source}
                      </td>
                      <td className="py-4">
                        <select
                          value={item.status}
                          onChange={(e) =>
                            handleStatusChange(item.id, e.target.value)
                          }
                          className={`px-2.5 py-1.5 rounded-lg text-xs font-semibold outline-none cursor-pointer ${
                            STATUS_BADGE[item.status] || STATUS_BADGE.New
                          }`}
                        >
                          <option value="New">New</option>
                          <option value="Contacted">Contacted</option>
                          <option value="Enrolled">Enrolled</option>
                        </select>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            )}
          </div>
        )}

        {/* LIVE WEBSITE ACTIVITY */}
        {tab === "activity" && (
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
              <h2 className="text-lg font-bold text-gray-800">Top Visited Pages</h2>
              <p className="text-xs text-gray-500 mt-1 mb-5">
                {syncMode === "supabase"
                  ? "Aggregated from Supabase page_events"
                  : "Tracked live in this browser"}
              </p>
              {pageViewCounts.length === 0 ? (
                <p className="text-sm text-gray-500">No page views recorded yet.</p>
              ) : (
                <div className="space-y-3">
                  {pageViewCounts.map(([path, count]) => (
                    <div
                      key={path}
                      className="flex items-center justify-between text-sm bg-pink-50/70 px-4 py-2.5 rounded-xl"
                    >
                      <span className="font-mono text-gray-700 text-xs">{path}</span>
                      <span className="font-bold text-pink-600">{count}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="lg:col-span-2 bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
              <div className="flex items-center justify-between gap-3 mb-5">
                <div>
                  <h2 className="text-lg font-bold text-gray-800">
                    Recent Events Log ({events.length})
                  </h2>
                  <p className="text-xs text-gray-500 mt-1">
                    Page views, course filters, logins, WhatsApp &amp; enquiry clicks
                  </p>
                </div>
                {syncMode !== "supabase" && (
                  <button
                    type="button"
                    onClick={() => {
                      clearAnalyticsEvents();
                      setVersion((v) => v + 1);
                    }}
                    className="px-3.5 py-2 rounded-xl border border-pink-200 text-pink-600 text-xs font-semibold hover:bg-pink-50 cursor-pointer"
                  >
                    Clear Local Log
                  </button>
                )}
              </div>

              {events.length === 0 ? (
                <p className="text-sm text-gray-500">
                  Browse around the site to see live events appear here.
                </p>
              ) : (
                <div className="max-h-96 overflow-y-auto divide-y divide-pink-50">
                  {events.slice(0, 40).map((ev) => (
                    <div
                      key={ev.id}
                      className="py-3 flex items-center justify-between gap-4 text-sm"
                    >
                      <div className="min-w-0">
                        <span className="inline-block px-2 py-0.5 rounded-md bg-pink-50 text-pink-600 font-mono text-xs font-semibold">
                          {ev.eventName}
                        </span>
                        <span className="ml-2 text-gray-700 font-mono text-xs">
                          {ev.path}
                        </span>
                      </div>
                      <span className="text-xs text-gray-400 shrink-0">
                        {new Date(ev.createdAt).toLocaleString()}
                      </span>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}

        {/* DATABASE SCHEMA BLUEPRINT */}
        {tab === "schema" && (
          <div className="bg-white rounded-2xl border border-pink-100 shadow-sm p-7">
            <h2 className="text-xl font-bold text-gray-800">
              Supabase PostgreSQL Schema (9 Live Tables)
            </h2>
            <p className="text-sm text-gray-600 mt-1.5 mb-6">
              All 9 tables are live in your Supabase project with Row Level
              Security enabled.
            </p>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {DB_SCHEMA_BLUEPRINT.map((tbl) => (
                <div
                  key={tbl.table}
                  className="p-5 rounded-xl bg-pink-50/70 border border-pink-100"
                >
                  <p className="font-mono text-sm font-bold text-pink-600">
                    {tbl.table}
                  </p>
                  <p className="text-xs text-gray-700 mt-1.5 font-medium">
                    {tbl.purpose}
                  </p>
                  <p className="text-[11px] font-mono text-gray-500 mt-3 leading-5 break-words">
                    {tbl.columns}
                  </p>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

function KpiCard({ label, value, sub, highlight = false }) {
  return (
    <div
      className={`rounded-2xl p-5 border shadow-sm ${
        highlight
          ? "bg-gradient-to-br from-pink-50 to-rose-50 border-pink-200"
          : "bg-white border-pink-100"
      }`}
    >
      <p className="text-xs font-medium text-gray-500">{label}</p>
      <p
        className={`text-2xl font-bold mt-1.5 ${
          highlight ? "text-pink-600" : "text-gray-800"
        }`}
      >
        {value}
      </p>
      <p className="text-[11px] text-gray-500 mt-1">{sub}</p>
    </div>
  );
}
