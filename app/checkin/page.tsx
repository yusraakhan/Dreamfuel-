"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import WeeklyCheckin from "@/components/WeeklyCheckin";
import { getProgress, listRoadmaps } from "@/lib/storage";
import type { Roadmap, SavedRoadmap } from "@/lib/types";

export default function CheckinPage() {
  const [latest, setLatest] = useState<SavedRoadmap | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      try {
        const list = await listRoadmaps();
        if (list.length > 0) {
          const first = list[0];
          setLatest(first);
          setDone(await getProgress(first.id));
        }
      } finally {
        setLoading(false);
      }
    })();
  }, []);

  function handleUpdated(nextResult: Roadmap) {
    if (!latest) return;
    setLatest({ ...latest, result: nextResult });
    setDone([]);
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 pb-16 text-[#2C2220]">
      <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Toolkit · Study-Safe Pacing
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[#590907]">
          Weekly Adaptive Check-In
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#3D312E]">
          Tell Fuel what you completed or if you have exams coming up—your roadmap automatically
          adjusts next week&apos;s workload.
        </p>
      </div>

      {loading ? (
        <p className="py-12 text-center text-sm text-[#3D312E]">Loading your latest roadmap...</p>
      ) : latest ? (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#A5A79B]/70 bg-white px-5 py-3 text-sm">
            <span>
              Adapting roadmap:{" "}
              <strong className="text-[#590907]">
                {latest.input.skills.join(", ") || "Custom Plan"}
              </strong>
            </span>
            <Link
              href={`/roadmap?id=${latest.id}`}
              className="text-xs font-bold text-[#590907] underline"
            >
              Open Full Roadmap →
            </Link>
          </div>
          <WeeklyCheckin saved={latest} done={done} onUpdated={handleUpdated} />
        </div>
      ) : (
        <div className="rounded-3xl border border-[#A5A79B]/70 bg-white p-8 text-center shadow-sm">
          <h2 className="font-serif text-xl font-bold text-[#590907]">No Saved Roadmap Yet</h2>
          <p className="mx-auto mt-2 max-w-md text-sm text-[#3D312E]">
            Build your first custom roadmap so Fuel can adapt your weekly tasks around your school or
            college schedule.
          </p>
          <Link href="/onboarding" className="btn-primary mt-5">
            Build My Custom Roadmap →
          </Link>
        </div>
      )}
    </main>
  );
}
