"use client";

import { useEffect, useState } from "react";
import type { SavedRoadmap } from "@/lib/types";

export default function PitchSnapshot({
  saved,
  percent,
}: {
  saved: SavedRoadmap;
  percent: number;
}) {
  const [open, setOpen] = useState(false);
  const [ordersCount, setOrdersCount] = useState(0);
  const [revenue, setRevenue] = useState(0);
  const [safetyDone, setSafetyDone] = useState(0);
  const [timerStreak, setTimerStreak] = useState(0);

  useEffect(() => {
    try {
      const oRaw = localStorage.getItem("dreamfuel_orders_tracker_v1");
      if (oRaw) {
        const list = JSON.parse(oRaw);
        if (Array.isArray(list)) {
          const confirmed = list.filter((o: any) => o.status === "Paid" || o.status === "Delivered");
          setOrdersCount(confirmed.length);
          setRevenue(confirmed.reduce((sum: number, o: any) => sum + (Number(o.price) || 0), 0));
        }
      }
      const sRaw = localStorage.getItem("dreamfuel_safety_checklist_v1");
      if (sRaw) {
        const sList = JSON.parse(sRaw);
        if (Array.isArray(sList)) setSafetyDone(sList.length);
      }
      const tRaw = localStorage.getItem("dreamfuel_timers_stats_v1");
      if (tRaw) {
        const t = JSON.parse(tRaw);
        if (typeof t?.streak === "number") setTimerStreak(t.streak);
      }
    } catch {}
  }, [open]);

  const topIdea = saved.result.ideas?.[0];

  return (
    <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-5 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
            30-Second Executive Summary
          </span>
          <h3 className="font-serif text-lg font-extrabold text-[#590907]">
            Judge &amp; Mentor Pitch Snapshot
          </h3>
        </div>
        <div className="flex gap-2 print:hidden">
          <button
            type="button"
            onClick={() => setOpen(!open)}
            className="btn-secondary !py-2 text-xs"
          >
            {open ? "Hide Snapshot" : "Open Pitch Snapshot →"}
          </button>
          {open && (
            <button
              type="button"
              onClick={() => window.print()}
              className="btn-primary !py-2 text-xs"
            >
              Print / Save PDF
            </button>
          )}
        </div>
      </div>

      {open && (
        <div className="mt-5 grid gap-4 rounded-2xl border border-[#A5A79B]/70 bg-white p-5 sm:grid-cols-2">
          <div>
            <p className="text-xs font-extrabold uppercase text-[#590907]">Venture &amp; Founder</p>
            <p className="mt-1 text-base font-extrabold text-[#2C2220]">
              {topIdea?.title || "Student Venture"}
            </p>
            <p className="mt-1 text-xs text-[#3D312E]">
              Founder: {saved.input.name} (Age {saved.input.age}) · {saved.input.hoursPerWeek} hrs/week
            </p>
            <p className="mt-2 text-xs leading-relaxed text-[#2C2220]">{saved.result.summary}</p>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3">
              <p className="text-[11px] font-bold uppercase text-[#3D312E]">Start Budget</p>
              <p className="mt-1 text-lg font-extrabold text-[#590907]">
                {saved.result.budget_plan.total_needed}
              </p>
            </div>
            <div className="rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3">
              <p className="text-[11px] font-bold uppercase text-[#3D312E]">Roadmap Progress</p>
              <p className="mt-1 text-lg font-extrabold text-[#590907]">{percent}%</p>
            </div>
            <div className="rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3">
              <p className="text-[11px] font-bold uppercase text-[#3D312E]">First-3-Orders</p>
              <p className="mt-1 text-lg font-extrabold text-[#590907]">
                {ordersCount} (₹{revenue})
              </p>
            </div>
            <div className="rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3">
              <p className="text-[11px] font-bold uppercase text-[#3D312E]">Safety &amp; Streak</p>
              <p className="mt-1 text-sm font-extrabold text-[#590907]">
                🛡️ {safetyDone} checks · 🔥 {timerStreak}d
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
