"use client";

import { useState } from "react";
import type { FunSkillPick } from "@/lib/types";

const HOBBY_CHIPS = [
  "Storytelling & writing",
  "Logic & problem solving",
  "Design & visual aesthetics",
  "Public speaking & debate",
];

const MEDIA_CHIPS = [
  "3 Idiots",
  "Harry Potter",
  "Panchayat",
  "The Alchemist",
];

export default function FunSkillPage() {
  const [track, setTrack] = useState<"hobbies" | "media">("hobbies");
  const [interest, setInterest] = useState("");
  const [favoriteMedia, setFavoriteMedia] = useState("");
  const [loading, setLoading] = useState(false);
  const [headline, setHeadline] = useState("");
  const [picks, setPicks] = useState<FunSkillPick[]>([]);
  const [error, setError] = useState("");

  async function fetchPicks(overrideValue?: string) {
    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/fun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          interest: track === "hobbies" ? overrideValue ?? interest : "",
          favoriteMedia: track === "media" ? overrideValue ?? favoriteMedia : "",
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
          Not ready to launch a startup yet? Level up with zero-cost high-ROI hobbies or learn communication, leadership, and resilience from your favorite movies, books, and TV serials.
        </p>

        {/* Track Toggle */}
        <div className="mt-5 inline-flex flex-wrap gap-1 rounded-2xl bg-black/25 p-1">
          <button
            type="button"
            onClick={() => {
              setTrack("hobbies");
              setPicks([]);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "hobbies"
                ? "bg-orange-500 text-white shadow"
                : "text-rose-100 hover:text-white"
            }`}
          >
            🌱 ₹0 High-ROI Hobbies
          </button>
          <button
            type="button"
            onClick={() => {
              setTrack("media");
              setPicks([]);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "media"
                ? "bg-orange-500 text-white shadow"
                : "text-rose-100 hover:text-white"
            }`}
          >
            🎬 Soft Skills via Movies & Books
          </button>
        </div>
      </div>

      {/* Input Card */}
      <form onSubmit={handleSubmit} className="card space-y-4">
        {track === "hobbies" ? (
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
        ) : (
          <div className="space-y-3">
            <label className="label" htmlFor="media">
              Name 1–3 movies, novels, TV serials, or characters you love
            </label>
            <input
              id="media"
              className="input"
              placeholder="e.g. 3 Idiots, Harry Potter, Panchayat, Haalim, Suits"
              value={favoriteMedia}
              onChange={(e) => setFavoriteMedia(e.target.value)}
            />
            <div className="flex flex-wrap gap-2">
              {MEDIA_CHIPS.map((chip) => (
                <button
                  key={chip}
                  type="button"
                  onClick={() => {
                    setFavoriteMedia(chip);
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
          {loading ? "Fuel is curating..." : "Inspire Me ✨"}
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
                  ⚡ <strong>Try Today:</strong> {p.actionChallenge}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}