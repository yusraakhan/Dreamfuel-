"use client";

import { supabase } from "./supabase";

export type TrackerKey = "orders" | "safety" | "habits" | "schedule";

/**
 * Saves tracker JSON to localStorage immediately, and syncs to Supabase
 * `user_trackers` table whenever a user is logged in.
 */
export async function saveTrackerState<T>(
  trackerKey: TrackerKey,
  localStorageKey: string,
  payload: T
): Promise<void> {
  try {
    localStorage.setItem(localStorageKey, JSON.stringify(payload));
  } catch {}

  if (!supabase) return;
  try {
    const { data } = await supabase.auth.getUser();
    const uid = data.user?.id;
    if (!uid) return;

    await supabase.from("user_trackers").upsert(
      {
        user_id: uid,
        tracker_key: trackerKey,
        payload,
        updated_at: new Date().toISOString(),
      },
      { onConflict: "user_id,tracker_key" }
    );
  } catch {}
}

export async function loadTrackerState<T>(
  trackerKey: TrackerKey,
  localStorageKey: string,
  fallback: T
): Promise<T> {
  if (supabase) {
    try {
      const { data: auth } = await supabase.auth.getUser();
      const uid = auth.user?.id;
      if (uid) {
        const { data } = await supabase
          .from("user_trackers")
          .select("payload")
          .eq("user_id", uid)
          .eq("tracker_key", trackerKey)
          .maybeSingle();
        if (data?.payload) {
          localStorage.setItem(localStorageKey, JSON.stringify(data.payload));
          return data.payload as T;
        }
      }
    } catch {}
  }

  try {
    const raw = localStorage.getItem(localStorageKey);
    if (raw) return JSON.parse(raw) as T;
  } catch {}

  return fallback;
}
