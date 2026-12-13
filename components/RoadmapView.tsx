"use client";

import { useState } from "react";
import type { Roadmap, UserInput } from "@/lib/types";
import BreakEven from "./BreakEven";
import StepMentorChat from "./StepMentorChat";
import { LEVELS, levelFor } from "@/lib/levels";

const TABS = [
  { id: "ideas", label: "Ideas" },
  { id: "budget", label: "Budget" },
  { id: "time", label: "Time plan" },
  { id: "marketing", label: "Marketing" },
  { id: "trends", label: "Trends" },
  { id: "steps", label: "Action plan" },
  { id: "calc", label: "Price calculator" },
] as const;

type TabId = (typeof TABS)[number]["id"];

const DIFFICULTY_STYLE: Record<string, string> = {
  easy: "bg-emerald-100 text-emerald-700",
  medium: "bg-amber-100 text-amber-700",
  hard: "bg-rose-100 text-rose-700",
};

function List({ items }: { items: string[] }) {
  return (
    <ul className="list-disc space-y-1 pl-5 text-sm text-slate-700">
      {items.map((x, i) => (
        <li key={i}>{x}</li>
      ))}
    </ul>
  );
}

export default function RoadmapView({
  roadmap,
  done,
  onToggle,
  input,
  readOnly = false,
}: {
  roadmap: Roadmap;
  done: number[];
  onToggle?: (index: number, value: boolean) => void;
  input?: UserInput;
  readOnly?: boolean;
}) {
  const [tab, setTab] = useState<TabId>("ideas");
  const totalHours = roadmap.weekly_schedule.reduce((s, x) => s + (Number(x.hours) || 0), 0);
  const percent = Math.round((done.length / Math.max(roadmap.action_roadmap.length, 1)) * 100);
  const lvl = levelFor(percent);

  return (
    <div className="space-y-5">
      <div className="card border-indigo-200 bg-indigo-50">
        <p className="text-slate-800">{roadmap.summary}</p>
        {!readOnly && (
          <div className="mt-3">
            <div className="mb-1 flex justify-between text-xs font-semibold text-indigo-700">
              <span>Your progress</span>
              <span>{percent}%</span>
            </div>
            <div className="h-2 overflow-hidden rounded-full bg-indigo-100">
              <div className="h-full bg-indigo-600 transition-all" style={{ width: `${percent}%` }} />
            </div>
            <div className="mt-3 flex flex-wrap gap-1.5">
              {LEVELS.map((l) => (
                <span key={l.level} className={`rounded-full px-2.5 py-1 text-xs font-bold ${l.level <= lvl.level ? "bg-indigo-600 text-white" : "bg-white text-slate-500 ring-1 ring-slate-300"}`}>
                  L{l.level} {l.name}
                </span>
              ))}
            </div>
            <p className="mt-2 text-sm text-slate-700"><span className="font-semibold">You are at Level {lvl.level}: {lvl.name}.</span> {lvl.tip}</p>
          </div>
        )}
      </div>

      <div className="-mx-4 flex gap-2 overflow-x-auto px-4 pb-1">
        {TABS.map((t) => (
          <button
            key={t.id}
            onClick={() => setTab(t.id)}
            className={`whitespace-nowrap rounded-full px-4 py-2 text-sm font-semibold ${
              tab === t.id ? "bg-indigo-600 text-white" : "bg-white text-slate-700 ring-1 ring-slate-300 hover:bg-slate-50"
            }`}
          >
            {t.label}
          </button>
        ))}
      </div>

      {tab === "ideas" && (
        <div className="grid gap-4 sm:grid-cols-2">
          {roadmap.ideas.map((idea, i) => (
            <div key={i} className="card">
              <div className="mb-2 flex items-start justify-between gap-2">
                <h3 className="font-bold">{idea.title}</h3>
                <span className={`rounded-full px-2 py-0.5 text-xs font-bold ${DIFFICULTY_STYLE[idea.difficulty] ?? "bg-slate-100"}`}>
                  {idea.difficulty}
                </span>
              </div>
              <p className="text-sm text-slate-700">{idea.description}</p>
              <p className="mt-2 text-sm"><span className="font-semibold">Why it fits you: </span>{idea.why_it_fits}</p>
              <p className="mt-1 text-sm"><span className="font-semibold">Earning potential: </span>{idea.earning_potential}</p>
            </div>
          ))}
        </div>
      )}

      {tab === "budget" && (
        <div className="space-y-4">
          <div className="card">
            <p className="text-sm text-slate-500">Estimated starting cost</p>
            <p className="text-2xl font-extrabold text-indigo-600">{roadmap.budget_plan.total_needed}</p>
          </div>
          <div className="card overflow-x-auto">
            <table className="w-full text-left text-sm">
              <thead>
                <tr className="border-b text-slate-500">
                  <th className="py-2 pr-3">Item</th>
                  <th className="py-2 pr-3">Cost</th>
                  <th className="py-2">Free alternative</th>
                </tr>
              </thead>
              <tbody>
                {roadmap.budget_plan.breakdown.map((b, i) => (
                  <tr key={i} className="border-b last:border-0 align-top">
                    <td className="py-2 pr-3 font-semibold">{b.item}</td>
                    <td className="py-2 pr-3">{b.cost}</td>
                    <td className="py-2">{b.free_alternative}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          {roadmap.budget_plan.funding_tips.length > 0 && (
            <div className="card">
              <h3 className="mb-2 font-bold">Funding and saving tips</h3>
              <List items={roadmap.budget_plan.funding_tips} />
            </div>
          )}
        </div>
      )}

      {tab === "time" && (
        <div className="card">
          <h3 className="mb-3 font-bold">Your week ({totalHours} hours)</h3>
          <div className="space-y-2">
            {roadmap.weekly_schedule.map((s, i) => (
              <div key={i} className="flex items-start gap-3 rounded-xl bg-slate-50 p-3 text-sm">
                <span className="w-12 shrink-0 font-bold text-indigo-600">{s.day}</span>
                <span className="flex-1">{s.activity}</span>
                <span className="shrink-0 font-semibold">{s.hours}h</span>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "marketing" && (
        <div className="space-y-4">
          <div className="card">
            <h3 className="font-bold">Your target audience</h3>
            <p className="mt-1 text-sm text-slate-700">{roadmap.target_audience.primary}</p>
            <div className="mt-3 grid gap-4 sm:grid-cols-2">
              <div>
                <h4 className="mb-1 text-sm font-semibold">Where to find them</h4>
                <List items={roadmap.target_audience.where_to_find} />
              </div>
              <div>
                <h4 className="mb-1 text-sm font-semibold">What they struggle with</h4>
                <List items={roadmap.target_audience.pain_points} />
              </div>
            </div>
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            {roadmap.marketing_steps.map((m, i) => (
              <div key={i} className="card">
                <h3 className="font-bold">{i + 1}. {m.title}</h3>
                <p className="mt-1 text-sm text-slate-700">{m.description}</p>
                <p className="mt-2 text-xs font-semibold text-indigo-600">Free tool: {m.free_tool}</p>
              </div>
            ))}
          </div>
        </div>
      )}

      {tab === "trends" && (
        <div className="space-y-4">
          <div className="card">
            <p className="font-semibold">{roadmap.trends.headline}</p>
            <p className="mt-2 text-xs text-slate-500">
              AI-written overview. Check Google Trends and recent news yourself before making big decisions.
            </p>
          </div>
          <div className="grid gap-4 sm:grid-cols-3">
            <div className="card"><h3 className="mb-2 font-bold text-emerald-700">Growing</h3><List items={roadmap.trends.growing} /></div>
            <div className="card"><h3 className="mb-2 font-bold text-indigo-700">Opportunities</h3><List items={roadmap.trends.opportunities} /></div>
            <div className="card"><h3 className="mb-2 font-bold text-rose-700">Risks</h3><List items={roadmap.trends.risks} /></div>
          </div>
        </div>
      )}

      {tab === "steps" && (
        <div className="space-y-3">
          {roadmap.action_roadmap.map((s, i) => {
            const checked = done.includes(i);
            return (
              <div key={i} className={`card flex items-start gap-3 ${checked ? "bg-emerald-50" : ""}`}>
                {!readOnly && onToggle && (
                  <input
                    type="checkbox"
                    className="mt-1 h-5 w-5 cursor-pointer"
                    checked={checked}
                    onChange={(e) => onToggle(i, e.target.checked)}
                  />
                )}
                <div className="flex-1">
                  <p className="text-xs font-bold uppercase text-indigo-600">Week {s.week}</p>
                  <p className={`font-bold ${checked ? "line-through opacity-60" : ""}`}>{s.title}</p>
                  <p className="text-sm text-slate-700">{s.description}</p>
                  {!readOnly && (
                    <StepMentorChat
                      step={s}
                      input={input}
                      idea={roadmap.ideas[0]?.title}
                    />
                  )}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {tab === "calc" && <BreakEven />}

      <div className="card border-amber-200 bg-amber-50">
        <h3 className="mb-2 font-bold">Stay safe</h3>
        <List items={roadmap.safety_notes} />
      </div>
    </div>
  );
}