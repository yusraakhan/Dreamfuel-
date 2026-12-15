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
  Hinglish: "en-IN",
  Hindi: "hi-IN",
  Urdu: "ur-PK",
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

const CUTE_THOUGHTS = [
  { tag: "Sparking ideas", text: "Every big founder started with one tiny step—let's map yours ✨" },
  { tag: "Budget check", text: "Stretching every rupee so your wallet stays happy 💸" },
  { tag: "Time magic", text: "Fitting startup hustle neatly around classes & chai breaks ☕" },
  { tag: "Trend radar", text: "Scouting what real customers actually love right now 🔍" },
  { tag: "Fueling up", text: "Polishing your 8-week blueprint—almost ready to launch 🚀" },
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
    setMsgIndex(0);

    const timer = setInterval(
      () => setMsgIndex((i) => (i + 1) % CUTE_THOUGHTS.length),
      2200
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
    const current = CUTE_THOUGHTS[msgIndex];
    const progress = Math.min(95, (msgIndex + 1) * 19);

    return (
      <div className="mx-auto mt-8 max-w-md rounded-3xl border border-[#D8CBDD] bg-white p-7 text-center shadow-xl sm:mt-12">
        <div className="relative mx-auto mb-4 h-20 w-20">
          <span className="absolute inset-0 animate-ping rounded-full bg-orange-200 opacity-50" />
          <img
            src="/fuel.png"
            alt="Fuel crafting your roadmap"
            className="relative h-20 w-20 rounded-full border-2 border-[#641E35] bg-orange-50 object-cover shadow"
          />
        </div>

        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#F1ECF6] px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-[#641E35]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-orange-500" />
          {current.tag}
        </span>

        <p className="mt-3 text-base font-bold text-slate-900 sm:text-lg transition-all duration-300">
          {current.text}
        </p>

        <div className="mt-5 h-2 w-full overflow-hidden rounded-full bg-[#F1ECF6]">
          <div
            className="h-full rounded-full bg-gradient-to-r from-[#641E35] to-orange-500 transition-all duration-500"
            style={{ width: `${progress}%` }}
          />
        </div>

        <p className="mt-2.5 text-xs text-slate-500">
          Crafting your {language} plan — hang tight!
        </p>
      </div>
    );
  }

  return (
    <form
      onSubmit={onSubmit}
      className="mx-auto w-full max-w-2xl space-y-6 px-1 sm:space-y-7 sm:px-0"
    >
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-extrabold sm:text-3xl">
            Tell us about you
          </h1>
          <p className="mt-2 text-sm text-slate-600 sm:text-base">
            The more honest you are, the better your roadmap.
          </p>
        </div>

        <div>
          <label className="mb-1 block text-xs font-bold uppercase text-slate-500" htmlFor="lang">
            Language
          </label>
          <select
            id="lang"
            value={language}
            onChange={(e) => setLanguage(e.target.value as LangKey)}
            className="rounded-xl border border-[#D8CBDD] bg-white px-3 py-2 text-sm font-semibold text-[#641E35] focus:outline-none focus:ring-2 focus:ring-[#641E35]"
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
            onChange={(e) =>
              setForm({ ...form, name: e.target.value })
            }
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
            onChange={(e) =>
              setForm({ ...form, age: e.target.value })
            }
          />
        </div>
      </div>

      {/* Skills */}
      <div>
        <span className="label">
          Skills and hobbies (pick up to 8)
        </span>

        <div className="flex flex-wrap gap-2">
          {SKILL_OPTIONS.map((s) => {
            const on = form.skills.includes(s);

            return (
              <button
                type="button"
                key={s}
                onClick={() => toggleSkill(s)}
                className={`rounded-full border px-3 py-2.5 text-sm font-semibold transition sm:px-4 ${
                  on
                    ? "border-[#641E35] bg-[#641E35] text-white"
                    : "border-[#D8CBDD] bg-[#F1ECF6] text-[#641E35] hover:border-[#641E35]"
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
                : "bg-[#F1ECF6] text-[#641E35] ring-1 ring-[#D8CBDD] hover:bg-[#641E35] hover:text-white"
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
          placeholder="e.g. I make anime fan art and want to sell prints to my classmates"
          value={form.extra}
          onChange={(e) =>
            setForm({ ...form, extra: e.target.value })
          }
        />
      </div>

      {/* Budget */}
      <div>
        <span className="label">Starting budget</span>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
          {(Object.keys(BUDGET_LABELS) as UserInput["budget"][]).map(
            (b) => (
              <label
                key={b}
                className={`flex min-w-0 cursor-pointer items-start rounded-xl border p-3 text-sm font-semibold transition ${
                  form.budget === b
                    ? "border-[#641E35] bg-[#F1ECF6] text-[#641E35]"
                    : "border-[#D8CBDD] bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="budget"
                  className="mr-2 mt-0.5 accent-[#641E35]"
                  checked={form.budget === b}
                  onChange={() => setForm({ ...form, budget: b })}
                />
                <span>{BUDGET_LABELS[b]}</span>
              </label>
            )
          )}
        </div>
      </div>

      {/* Weekly Hours */}
      <div>
        <label className="label" htmlFor="hours">
          Free hours per week for this:{" "}
          <span className="text-[#641E35]">
            {form.hoursPerWeek}
          </span>
        </label>

        <input
          id="hours"
          type="range"
          min={1}
          max={30}
          className="w-full accent-[#641E35]"
          value={form.hoursPerWeek}
          onChange={(e) =>
            setForm({
              ...form,
              hoursPerWeek: Number(e.target.value),
            })
          }
        />

        <p className="text-xs text-slate-500">
          Be realistic. Keep time for study, rest and friends.
        </p>
      </div>

      {/* Goal */}
      <div>
        <span className="label">Your goal</span>

        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {(Object.keys(GOAL_LABELS) as UserInput["goal"][]).map(
            (g) => (
              <label
                key={g}
                className={`flex min-w-0 cursor-pointer items-start rounded-xl border p-3 text-sm font-semibold transition ${
                  form.goal === g
                    ? "border-[#641E35] bg-[#F1ECF6] text-[#641E35]"
                    : "border-[#D8CBDD] bg-white"
                }`}
              >
                <input
                  type="radio"
                  name="goal"
                  className="mr-2 mt-0.5 accent-[#641E35]"
                  checked={form.goal === g}
                  onChange={() => setForm({ ...form, goal: g })}
                />
                <span>{GOAL_LABELS[g]}</span>
              </label>
            )
          )}
        </div>
      </div>

      {/* Error */}
      {error && (
        <p className="rounded-xl bg-red-50 p-3 text-sm font-semibold text-red-700">
          {error}
        </p>
      )}

      {/* Submit */}
      <button
        type="submit"
        className="btn-primary w-full text-base sm:text-lg"
      >
        Generate my roadmap →
      </button>
    </form>
  );
}