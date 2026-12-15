/* Supabase client — created from Vite env vars (set in .env.local locally and in
   the host's env at deploy time). The anon key is public and protected by RLS.
   If env is missing (e.g. a bare build with no env), `supabase` is null and the
   data layer degrades gracefully instead of throwing. */
import { createClient } from "@supabase/supabase-js";

// Browser (Vite) reads import.meta.env; Node scripts read process.env — so the
// same db.js layer works in the app and in one-off scripts.
const env = (k) =>
  (typeof import.meta !== "undefined" && import.meta.env?.[k]) ||
  (typeof process !== "undefined" && process.env?.[k]) ||
  undefined;
// Hardcoded fallback so a build can NEVER ship without a database connection, even if
// the .env file is missing at build time (e.g. a wiped CI container). The anon key is
// public by design (it ends up in the client bundle regardless) and is protected by RLS.
const FALLBACK_URL = "https://nnywuqfzfknwxosigwuk.supabase.co";
const FALLBACK_KEY = "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im5ueXd1cWZ6Zmtud3hvc2lnd3VrIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODE1MjYzMzEsImV4cCI6MjA5NzEwMjMzMX0.AhQ9ltYpsL9f-praUrkbLRAuOo5-JRPRJyYdoMCtKfU";
const url = env("VITE_SUPABASE_URL") || FALLBACK_URL;
const key = env("VITE_SUPABASE_ANON_KEY") || FALLBACK_KEY;

export const supabase = url && key ? createClient(url, key) : null;
export const hasSupabase = !!supabase;

if (!supabase && typeof window !== "undefined") {
  // eslint-disable-next-line no-console
  console.warn("Supabase env vars missing — running without persistence.");
}
