"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type HabitRow = {
  id: string;
  title: string;
  source: "Skill Lab" | "Focus Timer" | "Custom";
  days: boolean[]; // 7 days (Mon - Sun)
};

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const STORAGE_KEY = "dreamfuel_7day_habits_v1";

const DEFAULT_HABITS: HabitRow[] = [
  {
    id: "h_focus",
    title: "Complete 1 Focus Timer Sprint (25m / 52m)",
    source: "Focus Timer",
    days: [false, false, false, false, false, false, false],
  },
  {
    id: "h_skill",
    title: "Practice Skill Lab 7-Day Challenge (15m)",
    source: "Skill Lab",
    days: [false, false, false, false, false, false, false],
  },
  {
    id: "h_outreach",
    title: "Share progress or message 1 potential customer",
    source: "Custom",
    days: [false, false, false, false, false, false, false],
  },
];

export default function HabitsPage() {
  const [habits, setHabits] = useState<HabitRow[]>(DEFAULT_HABITS);
  const [newHabit, setNewHabit] = useState("");
  const [source, setSource] = useState<HabitRow["source"]>("Custom");
  const [timerStreak, setTimerStreak] = useState(0);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setHabits(parsed);
      }
      const timerRaw = localStorage.getItem("dreamfuel_timers_stats_v1");
      if (timerRaw) {
        const stats = JSON.parse(timerRaw);
        if (typeof stats?.streak === "number") setTimerStreak(stats.streak);
      }
    } catch {}
  }, []);

  function save(next: HabitRow[]) {
    setHabits(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function toggleDay(habitId: string, dayIdx: number) {
    save(
      habits.map((h) =>
        h.id === habitId
          ? { ...h, days: h.days.map((d, i) => (i === dayIdx ? !d : d)) }
          : h
      )
    );
  }

  function addHabit(e: React.FormEvent) {
    e.preventDefault();
    const title = newHabit.trim();
    if (!title) return;
    save([
      ...habits,
      {
        id: `h_${Date.now()}`,
        title,
        source,
        days: [false, false, false, false, false, false, false],
      },
    ]);
    setNewHabit("");
  }

  function removeHabit(id: string) {
    save(habits.filter((h) => h.id !== id));
  }

  const totalChecks = habits.reduce((acc, h) => acc + h.days.filter(Boolean).length, 0);
  const maxChecks = Math.max(habits.length * 7, 1);
  const weeklyPercent = Math.round((totalChecks / maxChecks) * 100);

  return (
    <main className="mx-auto max-w-5xl space-y-6 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
              7-Day Habit &amp; Challenge Tracker
            </span>
            <h1 className="mt-2 font-serif text-2xl font-extrabold text-[#590907] sm:text-3xl">
              Build Consistency Without Burnout
            </h1>
            <p className="mt-1 text-sm text-[#3D312E]">
              Connects your Skill Lab challenges and Focus Timer sprints into one weekly grid.
            </p>
          </div>
          <div className="flex gap-3">
            <div className="rounded-2xl border border-[#A5A79B]/70 bg-white px-4 py-2.5 text-center">
              <p className="text-[11px] font-bold uppercase text-[#3D312E]">Weekly Score</p>
              <p className="text-xl font-extrabold text-[#590907]">{weeklyPercent}%</p>
            </div>
            <div className="rounded-2xl border border-[#A5A79B]/70 bg-white px-4 py-2.5 text-center">
              <p className="text-[11px] font-bold uppercase text-[#3D312E]">Timer Streak</p>
              <p className="text-xl font-extrabold text-[#590907]">🔥 {timerStreak}</p>
            </div>
          </div>
        </div>
      </section>

      {/* 7-Day Interactive Grid */}
      <section className="overflow-x-auto rounded-3xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm sm:p-6">
        <table className="w-full min-w-[600px] text-left text-sm">
          <thead>
            <tr className="border-b border-[#A5A79B]/60 text-xs font-extrabold uppercase text-[#590907]">
              <th className="pb-3 pr-4">Habit / Challenge</th>
              {DAYS.map((d) => (
                <th key={d} className="pb-3 text-center">
                  {d}
                </th>
              ))}
              <th className="pb-3 text-right">Done</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#A5A79B]/30">
            {habits.map((h) => {
              const count = h.days.filter(Boolean).length;
              return (
                <tr key={h.id}>
                  <td className="py-3.5 pr-4">
                    <div className="flex items-start justify-between gap-2">
                      <div>
                        <span className="inline-block rounded-md bg-[#E8D2B5]/60 px-2 py-0.5 text-[10px] font-extrabold text-[#590907]">
                          {h.source}
                        </span>
                        <p className="mt-1 font-bold text-[#2C2220]">{h.title}</p>
                      </div>
                      <button
                        type="button"
                        onClick={() => removeHabit(h.id)}
                        className="text-xs text-[#6E625E] hover:text-[#590907]"
                        title="Remove habit"
                      >
                        ✕
                      </button>
                    </div>
                  </td>
                  {h.days.map((checked, idx) => (
                    <td key={idx} className="py-3.5 text-center">
                      <button
                        type="button"
                        onClick={() => toggleDay(h.id, idx)}
                        className={`h-8 w-8 rounded-xl border text-xs font-extrabold transition ${
                          checked
                            ? "border-[#590907] bg-[#590907] text-[#FAF6F0] shadow-sm"
                            : "border-[#A5A79B]/70 bg-[#FAF6F0] text-transparent hover:border-[#590907]"
                        }`}
                      >
                        ✓
                      </button>
                    </td>
                  ))}
                  <td className="py-3.5 text-right text-xs font-extrabold text-[#590907]">
                    {count}/7
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </section>

      {/* Add New Habit */}
      <form
        onSubmit={addHabit}
        className="flex flex-wrap items-center gap-3 rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-5 shadow-sm"
      >
        <input
          value={newHabit}
          onChange={(e) => setNewHabit(e.target.value)}
          placeholder="Add a daily habit or Skill Lab challenge..."
          maxLength={100}
          className="min-w-[220px] flex-1 rounded-xl border border-[#A5A79B] bg-white px-4 py-2.5 text-sm font-medium focus:border-[#590907] focus:outline-none"
        />
        <select
          value={source}
          onChange={(e) => setSource(e.target.value as HabitRow["source"])}
          className="rounded-xl border border-[#A5A79B] bg-white px-3 py-2.5 text-sm font-bold text-[#590907]"
        >
          <option value="Custom">Custom</option>
          <option value="Skill Lab">Skill Lab</option>
          <option value="Focus Timer">Focus Timer</option>
        </select>
        <button type="submit" className="btn-primary !py-2.5 text-sm">
          + Add Habit
        </button>
      </form>

      <div className="flex flex-wrap justify-between gap-3 text-xs font-bold text-[#590907]">
        <Link href="/fun" className="underline">
          ← Pick a 7-Day Challenge in Skill Lab
        </Link>
        <Link href="/timers" className="underline">
          Start a Focus Sprint in Focus Timers →
        </Link>
      </div>
    </main>
  );
}
