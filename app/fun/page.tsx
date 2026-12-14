"use client";

import { useState } from "react";
import type { FunSkillPick } from "@/lib/types";

const HOBBY_CHIPS = [
  "Storytelling & writing",
  "Logic & problem solving",
  "Design & visual aesthetics",
  "Public speaking & debate",
];

const WEAKNESS_CHIPS = [
  "Confidently bol nahi pata (Low confidence)",
  "Bahut zyada bol dete ho (Over-talking)",
  "Expressions & emotions control nahi hote",
  "Logon ko apni baat convince nahi kar pate",
  "Stage fear / group mein bolne se hesitation",
  "No nahi bol pate (People pleasing)",
  "Nervousness mein jaldi-jaldi bolte ho",
  "Overthinking before taking action",
];

export default function FunSkillPage() {
  const [track, setTrack] = useState<"hobbies" | "media">("media");
  const [interest, setInterest] = useState("");
  const [selectedWeaknesses, setSelectedWeaknesses] = useState<string[]>([]);
  const [customWeakness, setCustomWeakness] = useState("");
  const [loading, setLoading] = useState(false);
  const [headline, setHeadline] = useState("");
  const [picks, setPicks] = useState<FunSkillPick[]>([]);
  const [error, setError] = useState("");

  function toggleWeakness(w: string) {
    setSelectedWeaknesses((prev) =>
      prev.includes(w) ? prev.filter((item) => item !== w) : [...prev, w].slice(0, 4)
    );
  }

  async function fetchPicks(overrideHobby?: string) {
    setLoading(true);
    setError("");

    const combinedWeaknesses = [
      ...selectedWeaknesses,
      customWeakness.trim(),
    ]
      .filter(Boolean)
      .join("; ");

    try {
      const res = await fetch("/api/fun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          interest: track === "hobbies" ? overrideHobby ?? interest : "",
          weaknesses: track === "media" ? combinedWeaknesses : "",
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate.");
      setHeadline(data.headline || "Your Skill Playground");
      setPicks(data.picks || []);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (track === "media" && selectedWeaknesses.length === 0 && !customWeakness.trim()) {
      setError("Please select at least one weakness or describe what you struggle with.");
      return;
    }
    fetchPicks();
  }

  return (
    <div className="mx-auto max-w-4xl space-y-6">
      {/* Hero Banner */}
      <div className="rounded-3xl bg-[var(--dream-dark)] p-6 text-white shadow-xl sm:p-8">
        <span className="rounded-full bg-white/15 px-3 py-1 text-xs font-extrabold uppercase tracking-wider text-orange-300">
          No-Pressure Growth Mode
        </span>
        <h1 className="mt-2 text-2xl font-extrabold sm:text-4xl">
          Build Skills, Not a Business
        </h1>
        <p className="mt-2 max-w-2xl text-sm text-rose-100 sm:text-base">
          Not ready to launch a startup yet? Tell Fuel what soft skills you struggle with to get targeted movies &amp; books that build those exact traits—or explore zero-cost high-ROI hobbies.
        </p>

        {/* Track Toggle */}
        <div className="mt-5 inline-flex flex-wrap gap-1 rounded-2xl bg-black/25 p-1">
          <button
            type="button"
            onClick={() => {
              setTrack("media");
              setPicks([]);
              setError("");
            }}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "media"
                ? "bg-orange-500 text-white shadow"
                : "text-rose-100 hover:text-white"
            }`}
          >
            🎬 Fix Soft Skills via Movies &amp; Books
          </button>
          <button
            type="button"
            onClick={() => {
              setTrack("hobbies");
              setPicks([]);
              setError("");
            }}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "hobbies"
                ? "bg-orange-500 text-white shadow"
                : "text-rose-100 hover:text-white"
            }`}
          >
            🌱 ₹0 High-ROI Hobbies
          </button>
        </div>
      </div>

      {/* Input Card */}
      <form onSubmit={handleSubmit} className="card space-y-4">
        {track === "media" ? (
          <div className="space-y-3">
            <label className="label">
              What communication or personality weakness do you want to improve? (Pick up to 4)
            </label>

            <div className="flex flex-wrap gap-2">
              {WEAKNESS_CHIPS.map((w) => {
                const active = selectedWeaknesses.includes(w);
                return (
                  <button
                    key={w}
                    type="button"
                    onClick={() => toggleWeakness(w)}
                    className={`rounded-full border px-3.5 py-2 text-xs font-semibold transition sm:text-sm ${
                      active
                        ? "border-[#641E35] bg-[#641E35] text-white"
                        : "border-[#D8CBDD] bg-[#F1ECF6] text-[#641E35] hover:border-[#641E35]"
                    }`}
                  >
                    {active ? "✓ " : ""}{w}
                  </button>
                );
              })}
            </div>

            <div className="pt-2">
              <label className="label" htmlFor="customWeakness">
                Describe your exact struggle in your own words (optional)
              </label>
              <textarea
                id="customWeakness"
                rows={2}
                className="input"
                placeholder="e.g. Interview ya presentation mein nervous hokar bahut fast bolne lagta hoon, ya face par tension saaf dikh jati hai..."
                value={customWeakness}
                onChange={(e) => setCustomWeakness(e.target.value)}
              />
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            <label className="label" htmlFor="interest">
              What kind of vibe or curiosity do you have?
            </label>
            <input
              id="interest"
              className="input"
              placeholder="e.g. storytelling, logic puzzles, design, speaking confidently"
              value={interest}
              onChange={(e) => setInterest(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              {HOBBY_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setInterest(chip);
                    fetchPicks(chip);
                  }}
                  className="rounded-full border border-[#D8CBDD] bg-[#F1ECF6] px-3 py-1 text-xs font-semibold text-[#641E35] hover:bg-[#641E35] hover:text-white"
                >
                  {chip}
                </button>
              ))}
            </div>
          </div>
        )}

        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}

        <button type="submit" disabled={loading} className="btn-primary">
          {loading
            ? "Fuel is finding the right stories for you..."
            : track === "media"
            ? "Recommend Movies & Books to Build These Skills ✨"
            : "Find ₹0 High-ROI Hobbies ✨"}
        </button>
      </form>

      {/* Results Grid */}
      {picks.length > 0 && (
        <div className="space-y-4">
          <h2 className="text-xl font-extrabold text-[#641E35]">{headline}</h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {picks.map((p, idx) => (
              <div
                key={idx}
                className="card flex flex-col justify-between space-y-3 border border-[#D8CBDD]"
              >
                <div className="space-y-2">
                  <span className="inline-block rounded-full bg-[#F1ECF6] px-3 py-0.5 text-xs font-extrabold text-[#641E35]">
                    {p.skillTaught}
                  </span>
                  <h3 className="text-lg font-extrabold text-slate-900">{p.title}</h3>
                  <p className="text-sm text-slate-700">{p.whyItWorks}</p>
                </div>
                <div className="rounded-xl bg-orange-50 p-3 text-xs font-semibold text-orange-950">
                  ⚡ <strong>Practice Drill:</strong> {p.actionChallenge}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}