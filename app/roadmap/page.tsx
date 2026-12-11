"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import RoadmapView from "@/components/RoadmapView";
import MentorChat from "@/components/MentorChat";
import { getProgress, getRoadmap, setStepDone } from "@/lib/storage";
import type { SavedRoadmap } from "@/lib/types";

function RoadmapContent() {
  const id = useSearchParams().get("id");
  const [saved, setSaved] = useState<SavedRoadmap | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [state, setState] = useState<"loading" | "found" | "missing">("loading");

  useEffect(() => {
    if (!id) return setState("missing");
    (async () => {
      const r = await getRoadmap(id);
      if (!r) return setState("missing");
      setSaved(r);
      setDone(await getProgress(id));
      setState("found");
    })();
  }, [id]);

  async function toggle(index: number, value: boolean) {
    if (!saved) return;
    setDone((d) => (value ? [...new Set([...d, index])] : d.filter((x) => x !== index)));
    await setStepDone(saved.id, index, value);
  }

  if (state === "loading") return <p className="py-20 text-center text-slate-500">Loading your roadmap...</p>;

  if (state === "missing" || !saved) {
    return (
      <div className="card mx-auto max-w-md text-center">
        <p className="font-semibold">We could not find that roadmap.</p>
        <p className="mt-1 text-sm text-slate-600">It may have been saved on a different device or browser. Log in to sync across devices.</p>
        <Link href="/onboarding" className="btn-primary mt-4">Create a new roadmap</Link>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">{saved.input.name}&apos;s roadmap</h1>
          <p className="text-sm text-slate-500">Created {new Date(saved.created_at).toLocaleDateString()}</p>
        </div>
        <div className="flex gap-2">
          <button onClick={() => window.print()} className="btn-secondary">Print / Save PDF</button>
          <Link href="/onboarding" className="btn-secondary">New roadmap</Link>
        </div>
      </div>
      <RoadmapView roadmap={saved.result} done={done} onToggle={toggle} />
      <MentorChat saved={saved} percent={Math.round((done.length / Math.max(saved.result.action_roadmap.length, 1)) * 100)} />
    </div>
  );
}

export default function RoadmapPage() {
  return (
    <Suspense fallback={<p className="py-20 text-center text-slate-500">Loading...</p>}>
      <RoadmapContent />
    </Suspense>
  );
}
