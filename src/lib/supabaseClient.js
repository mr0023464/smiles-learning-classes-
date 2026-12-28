// Zero-dependency Supabase REST + Auth helper for static & dynamic Next.js builds.
// Supports both new `sb_publishable_...` keys and legacy `eyJ...` anon JWT keys.

const SUPABASE_URL = process.env.NEXT_PUBLIC_SUPABASE_URL?.replace(/\/+$/, "") || "";
const SUPABASE_ANON_KEY = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY || "";
const AUTH_STORAGE_KEY = "smile_supabase_auth_v1";

export const isSupabaseConfigured = Boolean(SUPABASE_URL && SUPABASE_ANON_KEY);

function getHeaders(accessToken, extra = {}) {
  const headers = {
    apikey: SUPABASE_ANON_KEY,
    "Content-Type": "application/json",
    ...extra,
  };

  // New `sb_publishable_...` keys are NOT JWTs and must not be sent as Bearer tokens.
  if (accessToken) {
    headers.Authorization = `Bearer ${accessToken}`;
  } else if (SUPABASE_ANON_KEY.startsWith("eyJ")) {
    headers.Authorization = `Bearer ${SUPABASE_ANON_KEY}`;
  }

  return headers;
}

function parseErrorMessage(rawText, fallback) {
  if (!rawText) return fallback;
  try {
    const parsed = JSON.parse(rawText);
    return (
      parsed.error_description ||
      parsed.msg ||
      parsed.message ||
      parsed.error ||
      fallback
    );
  } catch {
    return rawText;
  }
}

function persistAuthSession(data) {
  if (typeof window === "undefined") return null;
  if (!data?.access_token) return null;
  const expiresAt = data.expires_at
    ? data.expires_at * 1000
    : Date.now() + (data.expires_in || 3600) * 1000;
  const session = {
    access_token: data.access_token,
    refresh_token: data.refresh_token || null,
    expires_at: expiresAt,
    user: data.user || null,
  };
  window.localStorage.setItem(AUTH_STORAGE_KEY, JSON.stringify(session));
  return session;
}

export function getStoredAuthSession() {
  if (typeof window === "undefined") return null;
  try {
    const raw = window.localStorage.getItem(AUTH_STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch {
    return null;
  }
}

export function clearStoredAuthSession() {
  if (typeof window === "undefined") return;
  window.localStorage.removeItem(AUTH_STORAGE_KEY);
}

export async function supabaseSignIn(email, password) {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Check .env.local.");
  }

  const res = await fetch(
    `${SUPABASE_URL}/auth/v1/token?grant_type=password`,
    {
      method: "POST",
      headers: getHeaders(null),
      body: JSON.stringify({ email, password }),
    }
  );

  const text = await res.text();
  if (!res.ok) {
    throw new Error(parseErrorMessage(text, "Invalid email or password."));
  }

  const data = JSON.parse(text);
  const session = persistAuthSession(data);
  return session;
}

export async function supabaseSignUp(email, password, fullName = "") {
  if (!isSupabaseConfigured) {
    throw new Error("Supabase is not configured. Check .env.local.");
  }

  const res = await fetch(`${SUPABASE_URL}/auth/v1/signup`, {
    method: "POST",
    headers: getHeaders(null),
    body: JSON.stringify({
      email,
      password,
      data: { full_name: fullName.trim() || email.split("@")[0] },
    }),
  });

  const text = await res.text();
  if (!res.ok) {
    throw new Error(parseErrorMessage(text, "Could not create account."));
  }

  const data = JSON.parse(text);
  // If email confirmation is disabled, Supabase returns an access_token immediately.
  if (data?.access_token) {
    return { session: persistAuthSession(data), needsConfirmation: false };
  }
  return { session: null, needsConfirmation: true, user: data?.user || data };
}

export async function supabaseRefreshSession(refreshToken) {
  if (!isSupabaseConfigured || !refreshToken) return null;

  const res = await fetch(
    `${SUPABASE_URL}/auth/v1/token?grant_type=refresh_token`,
    {
      method: "POST",
      headers: getHeaders(null),
      body: JSON.stringify({ refresh_token: refreshToken }),
    }
  );

  if (!res.ok) {
    clearStoredAuthSession();
    return null;
  }

  const data = await res.json();
  return persistAuthSession(data);
}

export async function getValidAccessToken() {
  const session = getStoredAuthSession();
  if (!session?.access_token) return null;

  // Refresh if expiring within 60 seconds
  if (session.expires_at && Date.now() > session.expires_at - 60_000) {
    if (!session.refresh_token) {
      clearStoredAuthSession();
      return null;
    }
    const refreshed = await supabaseRefreshSession(session.refresh_token);
    return refreshed?.access_token || null;
  }

  return session.access_token;
}

export async function supabaseSignOut() {
  const session = getStoredAuthSession();
  clearStoredAuthSession();

  if (!isSupabaseConfigured || !session?.access_token) return;
  try {
    await fetch(`${SUPABASE_URL}/auth/v1/logout`, {
      method: "POST",
      headers: getHeaders(session.access_token),
    });
  } catch {
    // Local session is already cleared
  }
}

export async function supabaseGetMyProfile(accessToken) {
  const token = accessToken || (await getValidAccessToken());
  const session = getStoredAuthSession();
  const userId = session?.user?.id;
  if (!token || !userId) return null;

  try {
    const rows = await supabaseSelect(
      "profiles",
      `id=eq.${encodeURIComponent(userId)}&select=id,full_name,role,class_level,stream,batch_name`,
      { accessToken: token }
    );
    return Array.isArray(rows) && rows.length > 0 ? rows[0] : null;
  } catch {
    return null;
  }
}

export async function supabaseInsert(
  table,
  payload,
  { returnRow = true, accessToken } = {}
) {
  if (!isSupabaseConfigured) return null;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}`, {
    method: "POST",
    headers: getHeaders(accessToken, {
      Prefer: returnRow ? "return=representation" : "return=minimal",
    }),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase insert failed (${res.status}): ${detail}`);
  }

  if (!returnRow) return true;
  const rows = await res.json();
  return Array.isArray(rows) ? rows[0] : rows;
}

export async function supabaseSelect(
  table,
  query = "select=*&order=created_at.desc",
  { accessToken } = {}
) {
  if (!isSupabaseConfigured) return null;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${query}`, {
    method: "GET",
    headers: getHeaders(accessToken),
    cache: "no-store",
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase select failed (${res.status}): ${detail}`);
  }

  return res.json();
}

export async function supabaseUpdate(
  table,
  matchQuery,
  payload,
  { accessToken } = {}
) {
  if (!isSupabaseConfigured) return null;

  const res = await fetch(`${SUPABASE_URL}/rest/v1/${table}?${matchQuery}`, {
    method: "PATCH",
    headers: getHeaders(accessToken, {
      Prefer: "return=representation",
    }),
    body: JSON.stringify(payload),
  });

  if (!res.ok) {
    const detail = await res.text().catch(() => "");
    throw new Error(`Supabase update failed (${res.status}): ${detail}`);
  }

  const rows = await res.json();
  return Array.isArray(rows) ? rows[0] : rows;
}
