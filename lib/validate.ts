import type { Roadmap, UserInput } from "./types";

const BUDGETS = ["0", "under_5000", "5000_25000", "above_25000"];
const GOALS = ["side_income", "full_business", "learn"];

/** Check the form data coming from the browser. Never trust the client. */
export function validateInput(raw: unknown): { ok: true; data: UserInput } | { ok: false; error: string } {
  if (!raw || typeof raw !== "object") return { ok: false, error: "Invalid request." };
  const r = raw as Record<string, unknown>;

  const name = String(r.name ?? "").trim().slice(0, 50);
  const age = Number(r.age);
  const hours = Number(r.hoursPerWeek);
  const skills = Array.isArray(r.skills)
    ? r.skills.map((s) => String(s).trim().slice(0, 40)).filter(Boolean).slice(0, 8)
    : [];
  const extra = String(r.extra ?? "").trim().slice(0, 500);
  const budget = String(r.budget ?? "");
  const goal = String(r.goal ?? "");

  if (!name) return { ok: false, error: "Please enter your name." };
  if (!Number.isFinite(age) || age < 10 || age > 40) return { ok: false, error: "Age must be between 10 and 40." };
  if (skills.length === 0 && !extra) return { ok: false, error: "Add at least one skill or hobby." };
  if (!Number.isFinite(hours) || hours < 1 || hours > 60) return { ok: false, error: "Hours per week must be 1 to 60." };
  if (!BUDGETS.includes(budget)) return { ok: false, error: "Pick a budget." };
  if (!GOALS.includes(goal)) return { ok: false, error: "Pick a goal." };

  return {
    ok: true,
    data: { name, age, skills, extra, hoursPerWeek: hours, budget: budget as UserInput["budget"], goal: goal as UserInput["goal"] },
  };
}

/** Check the AI's answer has everything the UI needs. Returns a list of problems (empty = good). */
export function validateRoadmap(x: unknown): string[] {
  const problems: string[] = [];
  if (!x || typeof x !== "object") return ["Response is not an object"];
  const r = x as Record<string, any>;

  if (typeof r.summary !== "string") problems.push("summary");
  for (const key of ["ideas", "weekly_schedule", "marketing_steps", "action_roadmap", "safety_notes"]) {
    if (!Array.isArray(r[key]) || r[key].length === 0) problems.push(key);
  }
  if (!r.budget_plan || !Array.isArray(r.budget_plan.breakdown)) problems.push("budget_plan");
  if (!r.target_audience || typeof r.target_audience.primary !== "string") problems.push("target_audience");
  if (!r.trends || typeof r.trends.headline !== "string") problems.push("trends");
  return problems;
}

/** Fill in small gaps so the UI never crashes on a missing array. */
export function normalizeRoadmap(r: any): Roadmap {
  r.budget_plan.funding_tips ??= [];
  r.target_audience.where_to_find ??= [];
  r.target_audience.pain_points ??= [];
  r.trends.growing ??= [];
  r.trends.risks ??= [];
  r.trends.opportunities ??= [];
  return r as Roadmap;
}
