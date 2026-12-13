"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabase";
import type { Roadmap, SavedRoadmap } from "@/lib/types";

export default function WeeklyCheckin({
  saved,
  done,
  onUpdated,
}: {
  saved: SavedRoadmap;
  done: number[];
  onUpdated: (nextResult: Roadmap) => void;
}) {
  const [reflection, setReflection] = useState("");
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState("");
  const [error, setError] = useState("");

  async function submit(e: React.FormEvent) {
    e.preventDefault();
    if (!reflection.trim() || busy) return;

    setBusy(true);
    setMsg("");
    setError("");

    try {
      const doneSteps = done
        .map((idx) => saved.result.action_roadmap[idx])
        .filter(Boolean);

      const res = await fetch("/api/checkin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          input: saved.input,
          result: saved.result,
          doneSteps,
          reflection: reflection.trim(),
        }),
      });

      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not update the plan.");

      if (supabase) {
        const { data: authData } = await supabase.auth.getUser();
        const userId = authData.user?.id;

        if (userId) {
          const { count } = await supabase
            .from("roadmap_versions")
            .select("*", { count: "exact", head: true })
            .eq("roadmap_id", saved.id);

          await supabase.from("roadmap_versions").insert({
            roadmap_id: saved.id,
            user_id: userId,
            week_number: (count ?? 0) + 1,
            reflection: reflection.trim(),
            content: data.result,
          });
        }

        await supabase
          .from("roadmaps")
          .update({ result: data.result })
          .eq("id", saved.id);
      }

      setReflection("");
      setMsg("Your plan for next week is ready and saved!");
      onUpdated(data.result);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="card border-orange-200 bg-orange-50/70 space-y-3">
      <div>
        <h3 className="font-bold text-indigo-950">Weekly adaptive check-in</h3>
        <p className="text-sm text-slate-700">
          How did this week go? Tell Fuel what you finished or if you were busy—your roadmap will adapt for next week.
        </p>
      </div>

      <form onSubmit={submit} className="space-y-2.5">
        <textarea
          value={reflection}
          onChange={(e) => setReflection(e.target.value)}
          rows={3}
          maxLength={500}
          className="w-full rounded-xl border border-orange-200 bg-white p-3 text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
          placeholder="e.g. I had college exams this week, so I only finished Week 1. Make next week lighter."
        />
        <button
          type="submit"
          disabled={busy || !reflection.trim()}
          className="btn-primary disabled:opacity-50"
        >
          {busy ? "Adapting your plan..." : "Update my plan for next week"}
        </button>
      </form>

      {msg && <p className="rounded-xl bg-emerald-100 p-3 text-sm font-semibold text-emerald-900">{msg}</p>}
      {error && <p className="rounded-xl bg-amber-100 p-3 text-sm font-semibold text-amber-900">{error}</p>}
    </div>
  );
}