"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { BADGES, levelFromXp } from "@/lib/gamification";

export default function ProgressCard({ userId, refreshKey }: { userId?: string; refreshKey?: any }) {
  const [prog, setProg] = useState({ xp: 0, streak: 0 });
  const [badges, setBadges] = useState<string[]>([]);

  useEffect(() => {
    if (!userId || !supabase) return;

    (async () => {
      const { data: p } = await supabase
        .from("user_progress")
        .select("xp, streak")
        .eq("user_id", userId)
        .maybeSingle();
      if (p) setProg(p);

      const { data: b } = await supabase
        .from("user_badges")
        .select("badge_key")
        .eq("user_id", userId);
      setBadges((b || []).map((x: any) => x.badge_key));
    })();
  }, [userId, refreshKey]);

  if (!userId) return null;

  const level = levelFromXp(prog.xp);
  const pct = prog.xp % 100;

  return (
    <div className="rounded-2xl bg-indigo-950 p-5 text-white shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-indigo-200">Level {level} Founder</p>
          <p className="text-2xl font-bold">{prog.xp} XP</p>
        </div>
        <div className="rounded-full bg-orange-500 px-4 py-2 text-sm font-semibold">
          🔥 {prog.streak}-day streak
        </div>
      </div>

      <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-indigo-800">
        <div className="h-3 rounded-full bg-orange-400 transition-all" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-indigo-200">{100 - pct} XP to Level {level + 1}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(BADGES).map(([key, b]) => (
          <span
            key={key}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              badges.includes(key) ? "bg-white text-indigo-950" : "bg-indigo-900 text-indigo-400 opacity-60"
            }`}
          >
            {b.icon} {b.name}
          </span>
        ))}
      </div>
    </div>
  );
}