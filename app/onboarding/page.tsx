"use client";

import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { saveRoadmap } from "@/lib/storage";
import { useVoice } from "@/lib/useVoice";
import {
  BUDGET_LABELS,
  GOAL_LABELS,
  type Roadmap,
  type UserInput,
} from "@/lib/types";

const LANGS = {
  English: "en-IN",
  Hindi: "hi-IN",
  Urdu: "ur-PK",
  Marathi: "mr-IN",
} as const;

type LangKey = keyof typeof LANGS;

const SKILL_OPTIONS = [
  "Drawing / Art",
  "Graphic design",
  "Video editing",
  "Photography",
  "Coding / Web",
  "Writing",
  "Social media",
  "Music / Singing",
  "Cooking / Baking",
  "Crafts / Handmade",
  "Fitness / Sports",
  "Teaching / Tutoring",
  "Gaming",
  "Public speaking",
];

const LOADING_MESSAGES = [
  "Studying your skills...",
  "Finding the best ideas for you...",
  "Planning your budget...",
  "Building your weekly schedule...",
  "Checking market trends...",
  "Writing your action plan...",
];

export default function Onboarding() {
  const router = useRouter();

  const [language, setLanguage] = useState<LangKey>("English");
  const [form, setForm] = useState({
    name: "",
    age: "",
    skills: [] as string[],
    extra: "",
    budget: "" as UserInput["budget"] | "",
    hoursPerWeek: 5,
    goal: "" as UserInput["goal"] | "",
  });

  const [loading, setLoading] = useState(false);
  const [msgIndex, setMsgIndex] = useState(0);
  const [error, setError] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem("dreamfuel_aptitude");
      if (!raw) return;
      const apt = JSON.parse(raw);
      if (Array.isArray(apt?.recommendedSkills)) {
        const valid = apt.recommendedSkills.filter((s: string) =>
          SKILL_OPTIONS.includes(s)
        );
        if (valid.length > 0) {
          setForm((f) => ({
            ...f,
            skills: f.skills.length > 0 ? f.skills : valid,
            extra: f.extra || `Aptitude Archetype: ${apt.personaTitle}`,
          }));
        }
      }
    } catch {}
  }, []);

  const { start: startVoice, listening } = useVoice((spoken) => {
    setForm((f) => ({
      ...f,
      extra: f.extra ? `${f.extra.trim()} ${spoken}` : spoken,
    }));
  });

  function toggleSkill(s: string) {
    setForm((f) => ({
      ...f,
      skills: f.skills.includes(s)
        ? f.skills.filter((x) => x !== s)
        : [...f.skills, s].slice(0, 8),
    }));
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    if (!form.name.trim()) return setError("Please enter your name.");
    if (!form.age) return setError("Please enter your age.");
    if (form.skills.length === 0 && !form.extra.trim()) {
      return setError("Pick at least one skill or describe your hobby.");
    }
    if (!form.budget) return setError("Please choose a budget.");
    if (!form.goal) return setError("Please choose a goal.");

    setLoading(true);

    const timer = setInterval(
      () => setMsgIndex((i) => (i + 1) % LOADING_MESSAGES.length),
      2500
    );

    try {
      const res = await fetch("/api/roadmap", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, age: Number(form.age), language }),
      });

      const data = await res.json();

      if (!res.ok) throw new Error(data.error || "Something went wrong.");

      const saved = await saveRoadmap(
        data.input as UserInput,
        data.roadmap as Roadmap
      );

      router.push(`/roadmap?id=${saved.id}`);
    } catch (err: any) {
      setError(err.message || "Something went wrong. Please try again.");
      setLoading(false);
    } finally {
      clearInterval(timer);
    }
  }

  if (loading) {
    return (
      <div className="card mx-auto mt-6 max-w-md text-center sm:mt-10">
        <div className="mx-auto mb-4 h-12 w-12 animate-spin rounded-full border-4 border-[var(--sage-light)] border-t-[var(--maroon)]" />
        <p className="text-lg font-semibold text-[var(--foreground)]">
          {LOADING_MESSAGES[msgIndex]}
        </p>
        <p className="mt-1 text-sm text-[var(--grey-warm)]">
          This usually takes 15 to 40 seconds.
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="card mx-auto w-full max-w-2xl space-y-6 sm:space-y-7"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="font-serif text-2xl font-extrabold text-[var(--maroon)] sm:text-3xl">
            Tell us about you
          </h1>
          <p className="mt-2 text-sm text-[var(--grey-warm)] sm:text-base">
            The more honest you are, the better your roadmap.
          </p>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase text-[var(--grey-warm)]" htmlFor="lang">
            Language
          </label>
          <select
            id="lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LangKey)}
            className="rounded-xl border border-[var(--border)] bg-white px-3 py-2 text-sm font-semibold text-[var(--maroon)] focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]"
          >
            {(Object.keys(LANGS) as LangKey[]).map((l) => (
              <option key={l} value={l}>
                {l}
              </option>
            ))}
          </select>
        </div>
      </div>

      {/* Name and Age */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label className="label" htmlFor="name">
            Your name
          </label>
          <input
            id="name"
            className="input"
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            maxLength={50}
          />
        </div>

        <div className="min-w-0">
          <label className="label" htmlFor="age">
            Age
          </label>
          <input
            id="age"
            type="number"
            min={10}
            max={40}
            className="input"
            value={form.age}
            onChange={(e) => setForm({ ...form, age: e.target.value })}
          />
        </div>
      </div>

      {/* Skills */}
      <div>
        <span className="label">Skills and hobbies (pick up to 8)</span>

        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((s) => {
            const on = form.skills.includes(s);

            return (
              <button
                type="button"
                key={s}
                onClick={() => toggleSkill(s)}
                className={`rounded-full border px-3 py-2 text-sm font-semibold transition sm:px-4 ${
                  on
                    ? "border-[var(--maroon)] bg-[var(--maroon)] text-white"
                    : "border-[var(--sage)] bg-[var(--sage-light)] text-[var(--sage-dark)] hover:border-[var(--maroon)] hover:text-[var(--maroon)]"
                }`}
              >
                {s}
              </button>
            );
          })}
        </div>

        <div className="mt-4 flex items-center justify-between gap-2">
          <label className="label mb-0" htmlFor="extra">
            Anything else? (optional)
          </label>
          <button
            type="button"
            onClick={() => startVoice(LANGS[language])}
            className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-bold transition ${
              listening
                ? "animate-pulse bg-red-600 text-white"
                : "border border-[var(--sage)] bg-[var(--sage-light)] text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-white"
            }`}
          >
            🎤 {listening ? "Listening..." : `Speak (${language})`}
          </button>
        </div>

        <textarea
          id="extra"
          className="input mt-1.5"
          rows={3}
          maxLength={500}
          placeholder="e.g. I paint portraits and want to sell prints and tote bags"
          value={form.extra}
          onChange={(e) => setForm({ ...form, extra: e.target.value })}
        />
      </div>

      {/* Budget */}
      <div>
        <span className="label">Starting budget</span>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.keys(BUDGET_LABELS) as UserInput["budget"][]).map((b) => (
            <label
              key={b}
              className={`flex min-w-0 cursor-pointer items-start rounded-xl border p-3 text-sm font-semibold transition ${
                form.budget === b
                  ? "border-[var(--maroon)] bg-[var(--sage-light)] text-[var(--maroon)]"
                  : "border-[var(--border)] bg-white text-[var(--foreground)]"
              }`}
            >
              <input
                type="radio"
                name="budget"
                className="mr-2 mt-0.5 accent-[var(--maroon)]"
                checked={form.budget === b}
                onChange={() => setForm({ ...form, budget: b })}
              />
              <span>{BUDGET_LABELS[b]}</span>
            </label>
          ))}
        </div>
      </div>

      {/* Weekly Hours */}
      <div>
        <label className="label" htmlFor="hours">
          Free hours per week for this:{" "}
          <span className="text-[var(--maroon)]">{form.hoursPerWeek}</span>
        </label>

        <input
          id="hours"
          type="range"
          min={1}
          max={30}
          className="w-full accent-[var(--maroon)]"
          value={form.hoursPerWeek}
          onChange={(e) =>
            setForm({ ...form, hoursPerWeek: Number(e.target.value) })
          }
        />

        <p className="text-xs text-[var(--grey-warm)]">
          Be realistic. Keep time for study, rest and friends.
        </p>
      </div>

      {/* Goal */}
      <div>
        <span className="label">Your goal</span>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(Object.keys(GOAL_LABELS) as UserInput["goal"][]).map((g) => (
            <label
              key={g}
              className={`flex min-w-0 cursor-pointer items-start rounded-xl border p-3 text-sm font-semibold transition ${
                form.goal === g
                  ? "border-[var(--maroon)] bg-[var(--sage-light)] text-[var(--maroon)]"
                  : "border-[var(--border)] bg-white text-[var(--foreground)]"
              }`}
            >
              <input
                type="radio"
                name="goal"
                className="mr-2 mt-0.5 accent-[var(--maroon)]"
                checked={form.goal === g}
                onChange={() => setForm({ ...form, goal: g })}
              />
              <span>{GOAL_LABELS[g]}</span>
            </label>
          ))}
        </div>
      </div>

      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}

      <button type="submit" className="btn-primary w-full text-base sm:text-lg">
        Generate my roadmap →
      </button>
    </form>
  );
}