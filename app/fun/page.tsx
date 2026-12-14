"use client";

import { useState } from "react";
import type { FunSkillPick } from "@/lib/types";

const HOBBY_CHIPS = [
  "Storytelling & writing",
  "Logic & problem solving",
  "Design & visual aesthetics",
  "Public speaking & debate",
];

const WEAKNESS_OPTIONS = [
  "Can't speak confidently in groups",
  "Talk too much / struggle to stay concise",
  "Can't control facial expressions or emotions",
  "Struggle to convince or persuade people",
  "Panic or overthink under pressure",
  "Hard to say 'No' / set boundaries",
  "Poor listening or reading the room",
];

const LANGUAGES = ["English", "Hindi", "Urdu", "Hindi & English", "Korean", "Japanese (Anime)"];
const GENRES = ["Any Genre", "Psychological Thriller", "Drama", "Mystery / Crime", "Comedy", "Sci-Fi / Fantasy", "Biographical"];

type CharacterDetail = {
  title: string;
  overview: string;
  characterLessons: {
    characterName: string;
    trait: string;
    sceneObservation: string;
    howToApply: string;
  }[];
  weeklyPractice: string;
};

export default function FunSkillPage() {
  const [track, setTrack] = useState<"hobbies" | "media">("media");

  // Hobby track state
  const [interest, setInterest] = useState("");

  // Media track state
  const [weaknesses, setWeaknesses] = useState<string[]>([]);
  const [mediaLanguage, setMediaLanguage] = useState("Hindi & English");
  const [genre, setGenre] = useState("Any Genre");
  const [favoriteMedia, setFavoriteMedia] = useState("");

  // Results state
  const [loading, setLoading] = useState(false);
  const [headline, setHeadline] = useState("");
  const [picks, setPicks] = useState<FunSkillPick[]>([]);
  const [error, setError] = useState("");

  // Stage 2: Clicked movie detail state
  const [selectedMovie, setSelectedMovie] = useState<string | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [movieDetail, setMovieDetail] = useState<CharacterDetail | null>(null);

  function toggleWeakness(w: string) {
    setWeaknesses((prev) =>
      prev.includes(w) ? prev.filter((item) => item !== w) : [...prev, w].slice(0, 4)
    );
  }

  async function fetchPicks(overrideInterest?: string) {
    setLoading(true);
    setError("");
    setSelectedMovie(null);
    setMovieDetail(null);

    try {
      const res = await fetch("/api/fun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track,
          interest: overrideInterest ?? interest,
          weaknesses,
          mediaLanguage,
          genre,
          favoriteMedia,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate.");
      setHeadline(data.headline || "Recommended For You");
      setPicks(data.picks || []);
    } catch (err: any) {
      setError(err.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  async function openMovieDetail(title: string) {
    setSelectedMovie(title);
    setDetailLoading(true);
    setMovieDetail(null);
    try {
      const res = await fetch("/api/fun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track: "media-detail",
          selectedTitle: title,
          weaknesses,
          mediaLanguage,
          genre,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Could not load character breakdown.");
      setMovieDetail(data);
    } catch (err: any) {
      setError(err.message || "Could not load details.");
    } finally {
      setDetailLoading(false);
    }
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
          Tell Fuel what soft skills you struggle with and what stories you enjoy—get personalized movie & book recommendations, then click any title to study its characters.
        </p>

        {/* Track Toggle */}
        <div className="mt-5 inline-flex flex-wrap gap-1 rounded-2xl bg-black/25 p-1">
          <button
            type="button"
            onClick={() => {
              setTrack("media");
              setPicks([]);
              setMovieDetail(null);
            }}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "media"
                ? "bg-orange-500 text-white shadow"
                : "text-rose-100 hover:text-white"
            }`}
          >
            🎬 Fix Weaknesses via Movies & Books
          </button>
          <button
            type="button"
            onClick={() => {
              setTrack("hobbies");
              setPicks([]);
              setMovieDetail(null);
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

      {/* Form Card */}
      <form
        onSubmit={(e) => {
          e.preventDefault();
          fetchPicks();
        }}
        className="card space-y-5"
      >
        {track === "media" ? (
          <>
            {/* Step A: Weaknesses */}
            <div>
              <span className="label">
                1. Which soft-skill weaknesses do you want to improve? (Pick up to 4)
              </span>
              <div className="flex flex-wrap gap-2">
                {WEAKNESS_OPTIONS.map((w) => {
                  const active = weaknesses.includes(w);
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
            </div>

            {/* Step B: Language & Genre */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="label" htmlFor="mediaLang">
                  2. Preferred Language
                </label>
                <select
                  id="mediaLang"
                  value={mediaLanguage}
                  onChange={(e) => setMediaLanguage(e.target.value)}
                  className="input"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="label" htmlFor="genre">
                  3. Preferred Genre
                </label>
                <select
                  id="genre"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="input"
                >
                  {GENRES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step C: Favorite Movies/Books */}
            <div>
              <label className="label" htmlFor="favMedia">
                4. Your favorite movies, novels, or TV series (so Fuel matches your taste)
              </label>
              <input
                id="favMedia"
                className="input"
                placeholder="e.g. 3 Idiots, Suits, Namal, Haalim, Panchayat, Death Note"
                value={favoriteMedia}
                onChange={(e) => setFavoriteMedia(e.target.value)}
              />
            </div>
          </>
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
            ? "Fuel is finding the best matches..."
            : track === "media"
            ? "Recommend Movies & Books for Me 🎬"
            : "Find ₹0 High-ROI Hobbies 🌱"}
        </button>
      </form>

      {/* Stage 2A: Recommended Movies / Hobbies Grid */}
      {picks.length > 0 && (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-xl font-extrabold text-[#641E35]">{headline}</h2>
            {track === "media" && (
              <span className="text-xs font-bold text-orange-600">
                👆 Click any movie/book below to see character breakdown
              </span>
            )}
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {picks.map((p, idx) => {
              const isSelected = selectedMovie === p.title;
              return (
                <div
                  key={idx}
                  onClick={() => track === "media" && openMovieDetail(p.title)}
                  className={`card flex flex-col justify-between space-y-3 border transition ${
                    track === "media"
                      ? "cursor-pointer hover:-translate-y-0.5 hover:border-[#641E35] hover:shadow-md"
                      : ""
                  } ${isSelected ? "border-2 border-[#641E35] bg-[#F1ECF6]/50" : "border-[#D8CBDD]"}`}
                >
                  <div className="space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <span className="inline-block rounded-full bg-[#F1ECF6] px-3 py-0.5 text-xs font-extrabold text-[#641E35]">
                        {p.skillTaught}
                      </span>
                      <span className="text-[11px] font-bold text-slate-400">{p.category}</span>
                    </div>
                    <h3 className="text-lg font-extrabold text-slate-900">{p.title}</h3>
                    <p className="text-sm text-slate-700">{p.whyItWorks}</p>
                  </div>

                  {track === "media" ? (
                    <div className="rounded-xl bg-orange-50 px-3 py-2 text-xs font-bold text-orange-900 flex items-center justify-between">
                      <span>🔍 Study Characters & Scenes</span>
                      <span>→</span>
                    </div>
                  ) : (
                    <div className="rounded-xl bg-orange-50 p-3 text-xs font-semibold text-orange-950">
                      ⚡ <strong>Try Today:</strong> {p.actionChallenge}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Stage 2B: Character-by-Character Deep Dive Drawer/Card */}
      {detailLoading && (
        <div className="card text-center space-y-2 border-2 border-[#641E35]">
          <img src="/fuel.png" alt="Fuel analyzing" className="mx-auto h-12 w-12 animate-bounce rounded-full" />
          <p className="text-sm font-extrabold text-[#641E35]">
            Analyzing characters & scenes in &ldquo;{selectedMovie}&rdquo;...
          </p>
        </div>
      )}

      {movieDetail && !detailLoading && (
        <div className="rounded-3xl border-2 border-[#641E35] bg-white p-6 shadow-xl space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#D8CBDD] pb-4">
            <div>
              <span className="text-xs font-extrabold uppercase tracking-wider text-orange-600">
                Character Soft-Skill Breakdown
              </span>
              <h3 className="text-2xl font-extrabold text-[#641E35]">{movieDetail.title}</h3>
              <p className="mt-1 text-sm text-slate-700">{movieDetail.overview}</p>
            </div>
            <button
              type="button"
              onClick={() => setMovieDetail(null)}
              className="rounded-full bg-[#F1ECF6] px-3 py-1 text-xs font-bold text-[#641E35]"
            >
              Close ✕
            </button>
          </div>

          <div className="grid gap-4 sm:grid-cols-2">
            {movieDetail.characterLessons.map((c, i) => (
              <div key={i} className="rounded-2xl bg-[#F1ECF6]/70 p-4 space-y-2 border border-[#D8CBDD]">
                <div className="flex items-center justify-between">
                  <h4 className="font-extrabold text-slate-900">🎭 {c.characterName}</h4>
                  <span className="rounded-full bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#641E35]">
                    {c.trait}
                  </span>
                </div>
                <p className="text-xs text-slate-700">
                  <strong>Watch how they act:</strong> {c.sceneObservation}
                </p>
                <p className="rounded-xl bg-white p-2.5 text-xs font-semibold text-slate-800">
                  💡 <strong>Your Move:</strong> {c.howToApply}
                </p>
              </div>
            ))}
          </div>

          <div className="rounded-2xl bg-orange-50 p-4 text-xs font-semibold text-orange-950">
            🎯 <strong>7-Day Real-Life Practice:</strong> {movieDetail.weeklyPractice}
          </div>
        </div>
      )}
    </div>
  );
}