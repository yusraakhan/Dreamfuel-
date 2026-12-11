import { createClient } from "@supabase/supabase-js";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const key = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

/**
 * Supabase client for the browser.
 * It is `null` when the env vars are not set, and the app falls back to browser storage,
 * so the team can build everything else before the database is ready.
 */
export const supabase = url && key ? createClient(url, key) : null;
