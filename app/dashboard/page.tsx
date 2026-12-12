"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { deleteRoadmap, getProgress, isLoggedIn, listRoadmaps, syncLocalToAccount } from "@/lib/storage";
import { levelFor } from "@/lib/levels";
import { supabase } from "@/lib/supabase";
import ProgressCard from "@/components/ProgressCard";
import type { SavedRoadmap } from "@/lib/types";

type Row = SavedRoadmap & { percent: number };

export default function Dashboard() {
  const [rows, setRows] = useState<Row[] | null>(null);
  const [loggedIn, setLoggedIn] = useState(true);
  const [userId, setUserId] = useState<string | undefined>(undefined);
  const [note, setNote] = useState("");

  async function load() {
    const list = await listRoadmaps();
    const withProgress = await Promise.all(
      list.map(async (r) => {
        const done = await getProgress(r.id);
        return { ...r, percent: Math.round((done.length / Math.max(r.result.action_roadmap.length, 1)) * 100) };
      })
    );
    setRows(withProgress);
  }

  useEffect(() => {
    (async () => {
      const n = await syncLocalToAccount();
      if (n > 0) setNote(`${n} roadmap(s) saved to your account.`);
      const ok = await isLoggedIn();
      setLoggedIn(ok);
      if (ok && supabase) {
        const { data } = await supabase.auth.getUser();
        setUserId(data.user?.id);
      }
      load();
    })();
  }, []);

  async function remove(id: string) {
    if (!confirm("Delete this roadmap?")) return;
    await deleteRoadmap(id);
    load();
  }

  if (rows === null) return <p className="py-20 text-center text-slate-500">Loading...</p>;

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="text-3xl font-extrabold">My roadmaps</h1>
        <Link href="/onboarding" className="btn-primary">New roadmap</Link>
      </div>

      {userId && <ProgressCard userId={userId} />}

      {note && <p className="rounded-xl bg-emerald-50 p-3 text-sm font-semibold text-emerald-800">{note}</p>}
      {!loggedIn && (
        <p className="rounded-xl bg-amber-50 p-3 text-sm text-amber-800">
          Roadmaps are saved only in this browser. <Link href="/login" className="font-bold underline">Log in</Link> to keep them safe and open them on any device.
        </p>
      )}

      {rows.length === 0 ? (
        <div className="card text-center">
          <p className="font-semibold">No roadmaps yet.</p>
          <p className="mt-1 text-sm text-slate-600">Create your first one. It takes about two minutes.</p>
          <Link href="/onboarding" className="btn-primary mt-4">Start now</Link>
        </div>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2">
          {rows.map((r) => (
            <div key={r.id} className="card">
              <p className="text-xs text-slate-500">{new Date(r.created_at).toLocaleDateString()}</p>
              <h2 className="mt-1 font-bold">{r.result.ideas[0]?.title ?? "Your roadmap"}</h2>
              <p className="mt-1 line-clamp-2 text-sm text-slate-600">{r.result.summary}</p>
              <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                <div className="h-full bg-indigo-600" style={{ width: `${r.percent}%` }} />
              </div>
              <p className="mt-1 text-xs font-semibold text-slate-500">{r.percent}% complete · Level {levelFor(r.percent).level}: {levelFor(r.percent).name}</p>
              <div className="mt-3 flex gap-2">
                <Link href={`/roadmap?id=${r.id}`} className="btn-primary px-4 py-2 text-sm">Open</Link>
                <button onClick={() => remove(r.id)} className="btn-secondary px-4 py-2 text-sm">Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}