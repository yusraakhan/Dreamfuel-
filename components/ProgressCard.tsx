"use client";

import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";
import { BADGES, levelFromXp } from "@/lib/gamification";

export default function ProgressCard({ userId, refreshKey }: { userId?: string; refreshKey?: any }) {
  const [prog, setProg] = useState({ xp: 0, streak: 0 });
  const [badges, setBadges] = useState<string[]>([]);

  useEffect(() => {
    if (!userId || !supabase) return;
    const sb = supabase;

    (async () => {
      const { data: p } = await sb
        .from("user_progress")
        .select("xp, streak")
        .eq("user_id", userId)
        .maybeSingle();
      if (p) setProg(p);

      const { data: b } = await sb
        .from("user_badges")
        .select("badge_key")
        .eq("user_id", userId);
      setBadges((b || []).map((x: { badge_key: string }) => x.badge_key));
    })();
  }, [userId, refreshKey]);

  if (!userId) return null;

  const level = levelFromXp(prog.xp);
  const pct = prog.xp % 100;

  return (
    <div className="rounded-2xl bg-[var(--maroon)] p-5 text-[var(--surface)] shadow">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm text-[#E8D2B5]">Level {level} Founder</p>
          <p className="text-2xl font-bold">{prog.xp} XP</p>
        </div>
        <div className="rounded-full bg-[#E8D2B5] px-4 py-2 text-sm font-semibold text-[var(--maroon)]">
          🔥 {prog.streak}-day streak
        </div>
      </div>

      <div className="mt-4 h-3 w-full overflow-hidden rounded-full bg-[var(--maroon-dark)]">
        <div className="h-3 rounded-full bg-[var(--sage)] transition-all" style={{ width: `${pct}%` }} />
      </div>
      <p className="mt-1 text-xs text-[#E8D2B5]">{100 - pct} XP to Level {level + 1}</p>

      <div className="mt-4 flex flex-wrap gap-2">
        {Object.entries(BADGES).map(([key, b]) => (
          <span
            key={key}
            className={`rounded-lg px-3 py-1 text-xs font-semibold ${
              badges.includes(key)
                ? "bg-[var(--surface)] text-[var(--maroon)]"
                : "bg-[var(--maroon-dark)] text-[#E8D2B5] opacity-60"
            }`}
          >
            {b.icon} {b.name}
          </span>
        ))}
      </div>
    </div>
  );
}