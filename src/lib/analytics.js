// Lightweight browser-side analytics tracker.
// Always saves to localStorage for instant preview in /analytics, and also
// forwards events to Supabase `page_events` table when `.env.local` is configured.

import {
  getValidAccessToken,
  isSupabaseConfigured,
  supabaseInsert,
  supabaseSelect,
} from "./supabaseClient";

const EVENTS_KEY = "smile_analytics_events_v1";
const MAX_EVENTS = 150;

export function trackEvent(eventName, path = "/", meta = {}) {
  if (typeof window === "undefined") return;
  try {
    const raw = window.localStorage.getItem(EVENTS_KEY);
    const events = raw ? JSON.parse(raw) : [];
    const next = [
      {
        id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`,
        eventName,
        path,
        meta,
        createdAt: new Date().toISOString(),
      },
      ...events,
    ].slice(0, MAX_EVENTS);
    window.localStorage.setItem(EVENTS_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage errors in private/restricted browsers
  }

  if (isSupabaseConfigured) {
    supabaseInsert(
      "page_events",
      { event_name: eventName, path, meta },
      { returnRow: false }
    ).catch(() => {
      // Fail silently so navigation is never interrupted
    });
  }
}

export function loadAnalyticsEvents() {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(EVENTS_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function clearAnalyticsEvents() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(EVENTS_KEY);
}

// Fetches live analytics events from Supabase (requires signed-in admin/teacher JWT).
export async function fetchAnalyticsEventsCloud(limit = 100) {
  if (!isSupabaseConfigured) return { rows: null, mode: "local" };
  const token = await getValidAccessToken();
  if (!token) return { rows: null, mode: "unauthenticated" };

  try {
    const rows = await supabaseSelect(
      "page_events",
      `select=id,event_name,path,meta,created_at&order=created_at.desc&limit=${limit}`,
      { accessToken: token }
    );
    if (!Array.isArray(rows)) return { rows: [], mode: "supabase" };
    return {
      rows: rows.map((r) => ({
        id: String(r.id),
        eventName: r.event_name,
        path: r.path,
        meta: r.meta || {},
        createdAt: r.created_at,
      })),
      mode: "supabase",
    };
  } catch (err) {
    return { rows: null, mode: "forbidden", error: err?.message || "Access denied" };
  }
}
