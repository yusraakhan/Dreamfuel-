"use client";

import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { Suspense, useEffect, useState } from "react";
import RoadmapView from "@/components/RoadmapView";
import PitchSnapshot from "@/components/PitchSnapshot";
import MentorChat from "@/components/MentorChat";
import WeeklyCheckin from "@/components/WeeklyCheckin";
import OrdersTracker from "@/components/OrdersTracker";
import { getProgress, getRoadmap, setStepDone } from "@/lib/storage";
import { awardStepXp, BADGES } from "@/lib/gamification";
import { supabase } from "@/lib/supabase";
import type { Roadmap, SavedRoadmap } from "@/lib/types";
import SafetyChecklist from "@/components/SafetyChecklist";

function RoadmapContent() {
  const id = useSearchParams().get("id");
  const [saved, setSaved] = useState<SavedRoadmap | null>(null);
  const [done, setDone] = useState<number[]>([]);
  const [state, setState] = useState<"loading" | "found" | "missing">("loading");
  const [toast, setToast] = useState<string | null>(null);
  const [isPublic, setIsPublic] = useState(false);
  const [sharingBusy, setSharingBusy] = useState(false);

  useEffect(() => {
    if (!id) return setState("missing");
    (async () => {
      const r = await getRoadmap(id);
      if (!r) return setState("missing");
      setSaved(r);
      setDone(await getProgress(id));
      if (supabase) {
        const { data } = await supabase
          .from("roadmaps")
          .select("is_public")
          .eq("id", id)
          .maybeSingle();
        if (data?.is_public) setIsPublic(true);
      }
      setState("found");
    })();
  }, [id]);

  async function toggle(index: number, value: boolean) {
    if (!saved) return;
    const nextDone = value ? [...new Set([...done, index])] : done.filter((x) => x !== index);
    setDone(nextDone);
    await setStepDone(saved.id, index, value);

    if (value && supabase) {
      const { data } = await supabase.auth.getUser();
      const userId = data.user?.id;
      if (userId) {
        const totalSteps = saved.result.action_roadmap.length;
        const allDone = totalSteps > 0 && nextDone.length === totalSteps;
        const res = await awardStepXp(userId, `${saved.id}:${index}`, allDone);
        if (res.awarded > 0) {
          const badgeNames = res.newBadges
            .map((k) => `${BADGES[k]?.icon ?? ""} ${BADGES[k]?.name ?? k}`)
            .join(", ");
          setToast(
            `+${res.awarded} XP! (${res.streak}-day streak)${badgeNames ? ` · New Badge: ${badgeNames}` : ""}`
          );
          setTimeout(() => setToast(null), 4000);
        }
      }
    }
  }

  async function handleShare() {
    if (!saved || !supabase || sharingBusy) return;
    const ok = window.confirm("Anyone with this link can view your roadmap (without your email). Continue?");
    if (!ok) return;

    setSharingBusy(true);
    await supabase.from("roadmaps").update({ is_public: true }).eq("id", saved.id);
    setIsPublic(true);
    const link = `${window.location.origin}/r/${saved.id}`;
    await navigator.clipboard.writeText(link);
    setToast(`Public link copied: ${link}`);
    setTimeout(() => setToast(null), 4500);
    setSharingBusy(false);
  }

  async function handleUnshare() {
    if (!saved || !supabase || sharingBusy) return;
    setSharingBusy(true);
    await supabase.from("roadmaps").update({ is_public: false }).eq("id", saved.id);
    setIsPublic(false);
    setToast("Roadmap set back to private.");
    setTimeout(() => setToast(null), 3500);
    setSharingBusy(false);
  }

  function handlePlanUpdated(nextResult: Roadmap) {
    if (!saved) return;
    setSaved({ ...saved, result: nextResult });
    setDone([]);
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

  const completedWeeks = Math.max(1, done.length);

  return (
    <div className="space-y-5">
      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-indigo-950 px-5 py-3 text-sm font-semibold text-white shadow-lg">
          {toast}
        </div>
      )}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-3xl font-extrabold">{saved.input.name}&apos;s roadmap</h1>
          <p className="text-sm text-slate-500">Created {new Date(saved.created_at).toLocaleDateString()}</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={handleShare} disabled={sharingBusy} className="btn-secondary">
            {isPublic ? "Copy Share Link" : "Share Roadmap"}
          </button>
          {isPublic && (
            <button type="button" onClick={handleUnshare} disabled={sharingBusy} className="btn-secondary text-rose-600">
              Unshare
            </button>
          )}
          {done.length > 0 && (
            <Link
              href={`/certificate?name=${encodeURIComponent(saved.input.name || "Young Founder")}&week=${completedWeeks}`}
              className="btn-secondary"
            >
              View Certificate
            </Link>
          )}
          <button onClick={() => window.print()} className="btn-secondary">Print / Save PDF</button>
          <Link href="/onboarding" className="btn-secondary">New roadmap</Link>
        </div>
      </div>
      <PitchSnapshot
        saved={saved}
        percent={Math.round(
          (done.length / Math.max(saved.result.action_roadmap.length, 1)) * 100
        )}
      />
      <RoadmapView roadmap={saved.result} done={done} onToggle={toggle} input={saved.input} />
      <OrdersTracker />
<SafetyChecklist />
      <WeeklyCheckin saved={saved} done={done} onUpdated={handlePlanUpdated} />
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