"use client";

import Link from "next/link";
import { useEffect, useState } from "react";

type DayBlock = {
  day: string;
  studyBlock: string;
  ventureSlot: string;
  hours: number;
};

const STORAGE_KEY = "dreamfuel_weekly_schedule_v1";

const DEFAULT_WEEK: DayBlock[] = [
  { day: "Mon", studyBlock: "Classes & Homework", ventureSlot: "Rest / Light Idea Notes", hours: 0 },
  { day: "Tue", studyBlock: "Classes & Revision", ventureSlot: "Film 1 short process clip (30m)", hours: 0.5 },
  { day: "Wed", studyBlock: "Classes & Labs", ventureSlot: "Rest / Study Priority", hours: 0 },
  { day: "Thu", studyBlock: "Classes & Assignment", ventureSlot: "Reply to inquiries & plan offer", hours: 1 },
  { day: "Fri", studyBlock: "Classes & Quiz Prep", ventureSlot: "Prep weekend materials", hours: 0.5 },
  { day: "Sat", studyBlock: "Morning Study (2 hrs)", ventureSlot: "Main Creation / Client Delivery", hours: 2 },
  { day: "Sun", studyBlock: "Evening Revision", ventureSlot: "Weekly Check-In & Next Week Prep", hours: 1 },
];

export default function SchedulePage() {
  const [week, setWeek] = useState<DayBlock[]>(DEFAULT_WEEK);
  const [examMode, setExamMode] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed?.week)) setWeek(parsed.week);
        if (typeof parsed?.examMode === "boolean") setExamMode(parsed.examMode);
      }
    } catch {}
  }, []);

  function save(nextWeek: DayBlock[], nextExam = examMode) {
    setWeek(nextWeek);
    setExamMode(nextExam);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify({ week: nextWeek, examMode: nextExam }));
    } catch {}
  }

  function updateDay(idx: number, patch: Partial<DayBlock>) {
    save(week.map((d, i) => (i === idx ? { ...d, ...patch } : d)));
  }

  const totalVentureHours = week.reduce((sum, d) => sum + (Number(d.hours) || 0), 0);

  return (
    <main className="mx-auto max-w-5xl space-y-6 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div>
            <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
              Study-Safe Weekly Schedule
            </span>
            <h1 className="mt-2 font-serif text-2xl font-extrabold text-[#590907] sm:text-3xl">
              Protect Your Classes &amp; Exams First
            </h1>
            <p className="mt-1 text-sm text-[#3D312E]">
              Block your school/college priorities first, then slot realistic venture sprints around them.
            </p>
          </div>
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => save(week, !examMode)}
              className={`rounded-xl px-4 py-2.5 text-xs font-extrabold transition ${
                examMode
                  ? "bg-[#590907] text-[#FAF6F0] shadow-sm"
                  : "border border-[#A5A79B] bg-white text-[#590907]"
              }`}
            >
              {examMode ? "📚 Exam Week Mode: ON" : "📚 Exam Week Mode: OFF"}
            </button>
            <div className="rounded-xl border border-[#A5A79B] bg-white px-4 py-2 text-center">
              <p className="text-[10px] font-bold uppercase text-[#3D312E]">Venture / Wk</p>
              <p className="text-base font-extrabold text-[#590907]">{totalVentureHours} hrs</p>
            </div>
          </div>
        </div>
      </section>

      {examMode && (
        <div className="rounded-2xl border border-[#590907] bg-[#E8D2B5]/55 p-4 text-sm font-semibold text-[#590907]">
          📚 Exam Week Mode is active: Pause new client outreach and keep only 15–30 min weekend maintenance.
        </div>
      )}

      <section className="space-y-3">
        {week.map((item, idx) => (
          <div
            key={item.day}
            className="grid items-center gap-3 rounded-2xl border border-[#A5A79B]/70 bg-white p-4 shadow-sm sm:grid-cols-[70px_1fr_1fr_90px]"
          >
            <span className="font-serif text-lg font-extrabold text-[#590907]">{item.day}</span>
            <div>
              <label className="block text-[10px] font-bold uppercase text-[#3D312E]">
                Study / Priority Block
              </label>
              <input
                value={item.studyBlock}
                onChange={(e) => updateDay(idx, { studyBlock: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-3 py-2 text-xs font-semibold focus:border-[#590907] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-[#3D312E]">
                Hobby / Venture Slot
              </label>
              <input
                value={item.ventureSlot}
                onChange={(e) => updateDay(idx, { ventureSlot: e.target.value })}
                className="mt-1 w-full rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-3 py-2 text-xs font-semibold focus:border-[#590907] focus:outline-none"
              />
            </div>
            <div>
              <label className="block text-[10px] font-bold uppercase text-[#3D312E]">Hours</label>
              <input
                type="number"
                min={0}
                max={8}
                step={0.5}
                value={item.hours}
                onChange={(e) => updateDay(idx, { hours: Number(e.target.value) })}
                className="mt-1 w-full rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-3 py-2 text-xs font-bold text-[#590907] focus:border-[#590907] focus:outline-none"
              />
            </div>
          </div>
        ))}
      </section>

      <div className="flex justify-between text-xs font-bold text-[#590907]">
        <Link href="/timers" className="underline">
          Run a Sprint in Focus Timers →
        </Link>
        <Link href="/checkin" className="underline">
          Adjust Roadmap in Weekly Check-In →
        </Link>
      </div>
    </main>
  );
}
