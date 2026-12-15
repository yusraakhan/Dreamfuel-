"use client";

import { useState } from "react";
import type { FunSkillPick } from "@/lib/types";

type HobbyCard = {
  title: string;
  section: "Physical" | "Intellectual" | "Professional" | "Social" | "Creative";
  superpower: string;
  brainScience: string;
  starterGuide: string;
  sevenDayChallenge: string;
};

const CURATED_HOBBIES: HobbyCard[] = [
  // 1. Physical Hobbies
  {
    title: "Calisthenics & Bodyweight Flow",
    section: "Physical",
    superpower: "Unshakeable Discipline & Posture",
    brainScience: "Builds mind-body poise and calm breathing so you stay grounded during presentations and busy weeks.",
    starterGuide: "Clear a small floor space at home; begin with 15 mins of push-up progressions, planks, and mobility stretches.",
    sevenDayChallenge: "Complete 15 minutes each morning before checking notifications for 7 days.",
  },
  {
    title: "Running / Brisk Rhythm Walks",
    section: "Physical",
    superpower: "Mental Endurance & Clarity",
    brainScience: "Steady outdoor movement sparks fresh ideas and clears mental clutter naturally.",
    starterGuide: "Put on comfortable shoes and take a 20-minute brisk walk or light jog in your neighbourhood.",
    sevenDayChallenge: "Enjoy 20 minutes of outdoor movement 5 times this week and note 1 fresh idea afterward.",
  },
  {
    title: "Dance / Freestyle Movement",
    section: "Physical",
    superpower: "Body Language & Stage Confidence",
    brainScience: "Helps you own your space with natural rhythm, expressiveness, and ease.",
    starterGuide: "Pick one 30-second choreography or groove tutorial on YouTube and practice in your room.",
    sevenDayChallenge: "Learn one short combo and notice how much lighter and more confident your posture feels.",
  },

  // 2. Intellectual Hobbies
  {
    title: "Chess & Tactical Pattern Puzzles",
    section: "Intellectual",
    superpower: "Strategic Foresight & Patience",
    brainScience: "Sharpens calm decision-making—training you to think 3 moves ahead in conversations and projects.",
    starterGuide: "Solve free daily puzzles on Lichess.org for 10 minutes with a cup of tea.",
    sevenDayChallenge: "Complete 10 thoughtful puzzles daily without rushing a single move.",
  },
  {
    title: "Human Nature & Psychology Reading",
    section: "Intellectual",
    superpower: "Understanding Perspectives & Clarity",
    brainScience: "Understanding how people think and what motivates them makes you empathetic, observant, and persuasive.",
    starterGuide: "Read library chapters or free essays on decision-making, storytelling, and emotional intelligence.",
    sevenDayChallenge: "Jot down 1 interesting insight about human behavior you notice in books or conversations each day.",
  },
  {
    title: "Learning a New Language",
    section: "Intellectual",
    superpower: "Cognitive Flexibility & Empathy",
    brainScience: "Expands memory and trains you to listen closely to tone, nuance, and cultural context.",
    starterGuide: "Use free audio lessons and write 10 useful everyday phrases in a pocket notebook.",
    sevenDayChallenge: "Record a 2-minute self-introduction in your new language by Day 7.",
  },

  // 3. Professional Hobbies
  {
    title: "Storytelling & Micro-Writing",
    section: "Professional",
    superpower: "Persuasion & Magnetic Communication",
    brainScience: "Great stories turn simple ideas into memorable messages that connect with any audience.",
    starterGuide: "Open Notes and craft one 150-word story from an everyday observation.",
    sevenDayChallenge: "Write 5 short stories or thoughtful reflections this week.",
  },
  {
    title: "Public Speaking & 60-Second Pitches",
    section: "Professional",
    superpower: "Executive Presence & Poise",
    brainScience: "Using calm pauses instead of rushing gives your voice warmth, clarity, and authority.",
    starterGuide: "Prop up your phone and explain your favorite topic clearly in 60 seconds.",
    sevenDayChallenge: "Practice one 60-second talk daily, focusing on steady pacing and relaxed expressions.",
  },
  {
    title: "Building a Passion Mini-Project",
    section: "Professional",
    superpower: "Creative Ownership & Portfolio",
    brainScience: "Turning an idea into something real—even small—builds lasting self-belief.",
    starterGuide: "Use free tools like Canva, Notion, or GitHub to create a mini-guide, design pack, or web page.",
    sevenDayChallenge: "Share one finished mini-creation with a friend or mentor by Sunday.",
  },

  // 4. Social Hobbies
  {
    title: "Reading the Room & Mindful Listening",
    section: "Social",
    superpower: "High Social Awareness",
    brainScience: "Noticing group energy, body cues, and pauses helps you respond thoughtfully and connect deeply.",
    starterGuide: "In your next group chat, focus on asking one thoughtful follow-up question before sharing your view.",
    sevenDayChallenge: "Practice a calm 2-second pause before replying in conversations this week.",
  },
  {
    title: "Debate Circles & Constructive Dialogue",
    section: "Social",
    superpower: "Calm Negotiation & Healthy Boundaries",
    brainScience: "Trains you to present your point respectfully and handle differing opinions with ease.",
    starterGuide: "Join a college discussion group or map both sides of an interesting topic on paper.",
    sevenDayChallenge: "Practice voicing your preference politely in one everyday group decision.",
  },
  {
    title: "Event Volunteering & Community Hosting",
    section: "Social",
    superpower: "Warm Networking & Composure",
    brainScience: "Coordinating live activities builds natural leadership and adaptability.",
    starterGuide: "Help organize one segment of a college fest, workshop, or community event.",
    sevenDayChallenge: "Start a friendly conversation with 3 new peers this week.",
  },

  // 5. Creative / Perspective Hobbies
  {
    title: "Sketching & Visual Observation",
    section: "Creative",
    superpower: "Heightened Perception (Noticing Subtle Details)",
    brainScience: "Drawing trains your eyes to spot light, angles, and creative possibilities others walk right past.",
    starterGuide: "Take any pen and notebook; sketch a coffee cup, hand, or window shadow for 10 minutes.",
    sevenDayChallenge: "Fill 7 small pages with relaxed 10-minute observation sketches.",
  },
  {
    title: "Expressive Journaling",
    section: "Creative",
    superpower: "Emotional Balance & Self-Reflection",
    brainScience: "Putting thoughts onto paper brings clarity, calm, and deeper self-understanding.",
    starterGuide: "Write 3 free-flowing pages each evening purely for yourself.",
    sevenDayChallenge: "Write a 5-minute reflection + 1 highlight every night for 7 days.",
  },
  {
    title: "Experimental Cooking & Baking",
    section: "Creative",
    superpower: "Sensory Focus & Joyful Flow",
    brainScience: "A hands-on, screen-free creative outlet done purely for personal joy and relaxation.",
    starterGuide: "Try a fresh twist on a simple snack or dessert using ingredients already in your kitchen.",
    sevenDayChallenge: "Prepare and plate one dish this week purely for the joy of creating.",
  },
];

const SECTIONS: HobbyCard["section"][] = [
  "Physical",
  "Intellectual",
  "Professional",
  "Social",
  "Creative",
];

const SECTION_META: Record<HobbyCard["section"], { icon: string; tagline: string }> = {
  Physical: { icon: "🏃", tagline: "Build stamina, posture & daily rhythm" },
  Intellectual: { icon: "🧠", tagline: "Sharpen strategic thinking & human insight" },
  Professional: { icon: "💼", tagline: "Grow your voice, storytelling & craft" },
  Social: { icon: "🤝", tagline: "Master listening, negotiation & connection" },
  Creative: { icon: "🎨", tagline: "Deepen perception & joyful self-expression" },
};

const CHALLENGE_OPTIONS = [
  "Speaking confidently in group discussions",
  "Keeping my thoughts concise and structured",
  "Staying calm and composed with facial expressions",
  "Convincing and inspiring people around me",
  "Staying steady and focused under pressure",
  "Setting healthy boundaries politely",
  "Reading social cues and group dynamics",
];

const LANGUAGES = ["English", "Hindi", "Urdu", "Hindi & English", "Korean", "Japanese (Anime)"];
const GENRES = [
  "Any Genre",
  "Drama",
  "Comedy",
  "Psychological Thriller",
  "Mystery / Crime",
  "Sci-Fi / Fantasy",
  "Biographical",
];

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
  const [track, setTrack] = useState<"hobbies" | "media">("hobbies");
  const [activeSection, setActiveSection] = useState<HobbyCard["section"] | "All">("All");
  const [selectedHobby, setSelectedHobby] = useState<HobbyCard | null>(null);

  const [challenges, setChallenges] = useState<string[]>([]);
  const [checklistOpen, setChecklistOpen] = useState(false);
  const [mediaLanguage, setMediaLanguage] = useState("Hindi & English");
  const [genre, setGenre] = useState("Any Genre");
  const [favoriteMedia, setFavoriteMedia] = useState("");

  const [loading, setLoading] = useState(false);
  const [headline, setHeadline] = useState("");
  const [picks, setPicks] = useState<FunSkillPick[]>([]);
  const [error, setError] = useState("");

  const [selectedMovie, setSelectedMovie] = useState<string | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [movieDetail, setMovieDetail] = useState<CharacterDetail | null>(null);

  function toggleChallenge(item: string) {
    setChallenges((prev) =>
      prev.includes(item) ? prev.filter((x) => x !== item) : [...prev, item].slice(0, 4)
    );
  }

  async function fetchMoviePicks(e: React.FormEvent) {
    e.preventDefault();
    setLoading(true);
    setError("");
    setSelectedMovie(null);
    setMovieDetail(null);

    try {
      const res = await fetch("/api/fun", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          track: "media",
          challenges,
          mediaLanguage,
          genre,
          favoriteMedia,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to generate.");
      setHeadline(data.headline || "Stories That Inspire Your Growth");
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
          challenges,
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

  const visibleSections =
    activeSection === "All" ? SECTIONS : SECTIONS.filter((s) => s === activeSection);

  return (
    <div className="mx-auto max-w-5xl space-y-6 pb-12 text-[#2C2220]">
      {/* Hero Banner: Deep Burgundy (#590907) with Crisp Light Cream (#FAF6F0 / #E8D2B5) Text */}
      <div className="rounded-3xl border border-[#3E0605] bg-[#590907] p-6 shadow-xl sm:p-8">
        <span className="inline-block rounded-full border border-[#E8D2B5]/40 bg-white/10 px-3.5 py-1 text-xs font-extrabold uppercase tracking-wider text-[#FAF6F0]">
          Skill Lab · Pure Personal Growth
        </span>
        <h1 className="mt-3 font-serif text-2xl font-extrabold leading-snug text-[#FAF6F0] sm:text-4xl">
          Don&apos;t want to build a Business? No problem — build Yourself.
        </h1>
        <p className="mt-2.5 max-w-2xl text-sm leading-relaxed text-[#E8D2B5] sm:text-base">
          Explore 5 curated vaults of high-ROI hobbies that elevate your mindset and presence—or discover movies and books that inspire the exact interpersonal skills you want to master.
        </p>

        {/* Main Track Toggle */}
        <div className="mt-6 inline-flex flex-wrap gap-2 rounded-2xl border border-[#E8D2B5]/25 bg-[#3E0605] p-1.5">
          <button
            type="button"
            onClick={() => setTrack("hobbies")}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "hobbies"
                ? "bg-[#E8D2B5] text-[#590907] shadow"
                : "text-[#FAF6F0] hover:bg-white/10"
            }`}
          >
            🌱 5 High-ROI Hobby Vaults
          </button>
          <button
            type="button"
            onClick={() => setTrack("media")}
            className={`rounded-xl px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              track === "media"
                ? "bg-[#E8D2B5] text-[#590907] shadow"
                : "text-[#FAF6F0] hover:bg-white/10"
            }`}
          >
            🎬 Soft Skills with Vibe
          </button>
        </div>
      </div>

      {/* TRACK 1: INSTANT CURATED 5-SECTION HOBBY VAULT */}
      {track === "hobbies" && (
        <div className="space-y-6">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={() => setActiveSection("All")}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                activeSection === "All"
                  ? "bg-[#590907] text-[#FAF6F0] shadow"
                  : "border border-[#A5A79B] bg-[#FAF6F0] text-[#590907] hover:bg-[#E8D2B5]/60"
              }`}
            >
              ✨ All 5 Categories ({CURATED_HOBBIES.length})
            </button>
            {SECTIONS.map((sec) => (
              <button
                key={sec}
                type="button"
                onClick={() => setActiveSection(sec)}
                className={`rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
                  activeSection === sec
                    ? "bg-[#590907] text-[#FAF6F0] shadow"
                    : "border border-[#A5A79B] bg-[#FAF6F0] text-[#590907] hover:bg-[#E8D2B5]/60"
                }`}
              >
                {SECTION_META[sec].icon} {sec}
              </button>
            ))}
          </div>

          {selectedHobby && (
            <div className="rounded-3xl border-2 border-[#590907] bg-white p-6 shadow-xl space-y-4">
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="rounded-full border border-[#A5A79B] bg-[#E8D2B5]/60 px-3 py-1 text-xs font-extrabold text-[#590907]">
                    {SECTION_META[selectedHobby.section].icon} {selectedHobby.section} Hobby
                  </span>
                  <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#590907]">
                    {selectedHobby.title}
                  </h2>
                  <p className="text-sm font-bold text-[#2C2220]">Builds: {selectedHobby.superpower}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setSelectedHobby(null)}
                  className="rounded-full border border-[#A5A79B] bg-[#FAF6F0] px-3.5 py-1.5 text-xs font-extrabold text-[#590907] hover:bg-[#E8D2B5]/50"
                >
                  Close ✕
                </button>
              </div>

              <div className="grid gap-3 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-4">
                  <p className="text-xs font-extrabold uppercase text-[#590907]">🧠 How It Elevates You</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2C2220]">{selectedHobby.brainScience}</p>
                </div>
                <div className="rounded-2xl border border-[#A5A79B]/60 bg-white p-4">
                  <p className="text-xs font-extrabold uppercase text-[#590907]">🚀 Easy Starter Guide</p>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#2C2220]">{selectedHobby.starterGuide}</p>
                </div>
                <div className="rounded-2xl border border-[#A5A79B] bg-[#E8D2B5]/55 p-4">
                  <p className="text-xs font-extrabold uppercase text-[#590907]">⚡ 7-Day Challenge</p>
                  <p className="mt-1.5 text-xs font-semibold leading-relaxed text-[#2C2220]">
                    {selectedHobby.sevenDayChallenge}
                  </p>
                </div>
              </div>
            </div>
          )}

          {visibleSections.map((sec) => {
            const items = CURATED_HOBBIES.filter((h) => h.section === sec);
            return (
              <div key={sec} className="space-y-3">
                <div className="flex flex-wrap items-baseline justify-between gap-2 border-b border-[#A5A79B]/60 pb-2">
                  <h2 className="font-serif text-xl font-extrabold text-[#590907]">
                    {SECTION_META[sec].icon} {sec} Hobbies
                  </h2>
                  <p className="text-xs font-bold text-[#3D312E]">{SECTION_META[sec].tagline}</p>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  {items.map((h) => (
                    <button
                      key={h.title}
                      type="button"
                      onClick={() => setSelectedHobby(h)}
                      className={`text-left flex flex-col justify-between space-y-3 rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#590907] hover:shadow-md ${
                        selectedHobby?.title === h.title
                          ? "border-2 border-[#590907] bg-[#E8D2B5]/35"
                          : "border-[#A5A79B]/70"
                      }`}
                    >
                      <div className="space-y-1.5">
                        <span className="inline-block rounded-full border border-[#A5A79B]/60 bg-[#E8D2B5]/55 px-2.5 py-0.5 text-[11px] font-extrabold text-[#590907]">
                          {h.superpower}
                        </span>
                        <h3 className="text-base font-extrabold text-[#2C2220]">{h.title}</h3>
                        <p className="text-xs leading-relaxed text-[#3D312E] line-clamp-3">{h.brainScience}</p>
                      </div>
                      <span className="text-xs font-extrabold text-[#590907]">
                        View Starter Guide &amp; 7-Day Challenge →
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* TRACK 2: POSITIVE MOVIE & BOOK SOFT-SKILL COACH */}
      {track === "media" && (
        <div className="space-y-6">
          <form onSubmit={fetchMoviePicks} className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm space-y-5">
            {/* 1. Soft Skill Challenges Pop-up Trigger (No Blue Tick!) */}
            <div className="space-y-2.5">
              <span className="block text-sm font-extrabold text-[#590907]">
                1. Soft Skill Challenges
              </span>

              <div className="flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => setChecklistOpen(true)}
                  className="inline-flex items-center gap-2 rounded-2xl border-2 border-[#590907] bg-[#E8D2B5]/60 px-4 py-2.5 text-xs font-extrabold text-[#590907] transition hover:bg-[#590907] hover:text-[#FAF6F0] sm:text-sm"
                >
                  <span>✦</span>
                  <span>Select Soft Skill Challenges ({challenges.length}/4 selected)</span>
                </button>
                <span className="text-xs font-semibold text-[#3D312E]">
                  Click to open checklist and pick what you want to level up
                </span>
              </div>

              {challenges.length > 0 && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {challenges.map((c) => (
                    <span
                      key={c}
                      className="inline-flex items-center gap-1.5 rounded-full bg-[#590907] px-3.5 py-1.5 text-xs font-bold text-[#FAF6F0]"
                    >
                      <span>✓ {c}</span>
                      <button
                        type="button"
                        onClick={() => toggleChallenge(c)}
                        className="ml-1 text-[#E8D2B5] hover:text-white"
                      >
                        ✕
                      </button>
                    </span>
                  ))}
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-[#590907]" htmlFor="mediaLang">
                  2. Preferred Language
                </label>
                <select
                  id="mediaLang"
                  value={mediaLanguage}
                  onChange={(e) => setMediaLanguage(e.target.value)}
                  className="w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3.5 py-2.5 text-sm font-semibold text-[#2C2220] focus:border-[#590907] focus:outline-none"
                >
                  {LANGUAGES.map((l) => (
                    <option key={l} value={l}>
                      {l}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="mb-1.5 block text-sm font-extrabold text-[#590907]" htmlFor="genre">
                  3. Preferred Genre
                </label>
                <select
                  id="genre"
                  value={genre}
                  onChange={(e) => setGenre(e.target.value)}
                  className="w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3.5 py-2.5 text-sm font-semibold text-[#2C2220] focus:border-[#590907] focus:outline-none"
                >
                  {GENRES.map((g) => (
                    <option key={g} value={g}>
                      {g}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div>
              <label className="mb-1.5 block text-sm font-extrabold text-[#590907]" htmlFor="favMedia">
                4. Your favorite movies, books, or TV series (so Fuel matches your taste)
              </label>
              <input
                id="favMedia"
                className="w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3.5 py-2.5 text-sm font-semibold text-[#2C2220] placeholder:text-[#6E625E] focus:border-[#590907] focus:outline-none"
                placeholder="e.g. 3 Idiots, Suits, Atomic Habits, Panchayat, The Pursuit of Happyness"
                value={favoriteMedia}
                onChange={(e) => setFavoriteMedia(e.target.value)}
              />
            </div>

            {error && <p className="text-sm font-bold text-[#590907]">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="rounded-xl bg-[#590907] px-6 py-3 text-sm font-extrabold text-[#FAF6F0] shadow-sm transition hover:bg-[#3E0605] disabled:opacity-60"
            >
              {loading ? "Fuel is finding inspiring stories..." : "Recommend Movies & Books for Me 🎬"}
            </button>
          </form>

          {/* Pop-Up Checklist Modal */}
          {checklistOpen && (
            <div
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4 backdrop-blur-sm"
              onClick={() => setChecklistOpen(false)}
            >
              <div
                onClick={(e) => e.stopPropagation()}
                className="w-full max-w-lg rounded-3xl border-2 border-[#590907] bg-[#FAF6F0] p-6 shadow-2xl space-y-4"
              >
                <div className="flex items-start justify-between gap-2 border-b border-[#A5A79B]/60 pb-3">
                  <div>
                    <h3 className="font-serif text-lg font-extrabold text-[#590907]">
                      Soft Skill Challenges
                    </h3>
                    <p className="text-xs font-medium text-[#3D312E]">
                      Select up to 4 everyday situations you want to grow more comfortable with:
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => setChecklistOpen(false)}
                    className="rounded-full border border-[#A5A79B] bg-white px-3 py-1 text-xs font-extrabold text-[#590907]"
                  >
                    ✕
                  </button>
                </div>

                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {CHALLENGE_OPTIONS.map((item) => {
                    const checked = challenges.includes(item);
                    return (
                      <button
                        key={item}
                        type="button"
                        onClick={() => toggleChallenge(item)}
                        className={`flex w-full items-center gap-3 rounded-2xl border p-3 text-left text-sm font-bold transition ${
                          checked
                            ? "border-[#590907] bg-[#590907] text-[#FAF6F0]"
                            : "border-[#A5A79B]/70 bg-white text-[#2C2220] hover:bg-[#E8D2B5]/35"
                        }`}
                      >
                        <span
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border text-xs font-extrabold ${
                            checked
                              ? "border-[#E8D2B5] bg-[#E8D2B5] text-[#590907]"
                              : "border-[#A5A79B] bg-[#FAF6F0] text-transparent"
                          }`}
                        >
                          ✓
                        </span>
                        <span>{item}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="flex items-center justify-between pt-2">
                  <span className="text-xs font-bold text-[#3D312E]">
                    {challenges.length} of 4 selected
                  </span>
                  <button
                    type="button"
                    onClick={() => setChecklistOpen(false)}
                    className="rounded-xl bg-[#590907] px-5 py-2 text-sm font-extrabold text-[#FAF6F0] hover:bg-[#3E0605]"
                  >
                    Done ✓
                  </button>
                </div>
              </div>
            </div>
          )}

          {/* Recommended Movies Grid */}
          {picks.length > 0 && (
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <h2 className="font-serif text-xl font-extrabold text-[#590907]">{headline}</h2>
                <span className="text-xs font-extrabold text-[#590907]">
                  Click any card below to unlock character breakdowns &amp; lessons
                </span>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {picks.map((p, idx) => {
                  const isSelected = selectedMovie === p.title;
                  return (
                    <div
                      key={idx}
                      onClick={() => openMovieDetail(p.title)}
                      className={`cursor-pointer flex flex-col justify-between space-y-3 rounded-2xl border bg-white p-5 transition hover:-translate-y-0.5 hover:border-[#590907] hover:shadow-md ${
                        isSelected ? "border-2 border-[#590907] bg-[#E8D2B5]/30" : "border-[#A5A79B]/70"
                      }`}
                    >
                      <div className="space-y-2">
                        <div className="flex items-center justify-between gap-2">
                          <span className="inline-block rounded-full border border-[#A5A79B]/60 bg-[#E8D2B5]/60 px-3 py-0.5 text-xs font-extrabold text-[#590907]">
                            {p.skillTaught}
                          </span>
                          <span className="text-[11px] font-bold text-[#3D312E]">{p.category}</span>
                        </div>
                        <h3 className="text-lg font-extrabold text-[#2C2220]">{p.title}</h3>
                        <p className="text-sm leading-relaxed text-[#3D312E]">{p.whyItWorks}</p>
                      </div>

                      <button
                        type="button"
                        className="w-full rounded-xl bg-[#590907] px-3.5 py-2.5 text-xs font-extrabold text-[#FAF6F0] flex items-center justify-between hover:bg-[#3E0605]"
                      >
                        <span>🎭 Character Breakdown &amp; Lessons</span>
                        <span>→</span>
                      </button>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {detailLoading && (
            <div className="rounded-3xl border-2 border-[#590907] bg-white p-6 text-center space-y-2">
              <img src="/fuel.png" alt="Fuel analyzing" className="mx-auto h-12 w-12 animate-bounce rounded-full" />
              <p className="text-sm font-extrabold text-[#590907]">
                Exploring characters &amp; moments in &ldquo;{selectedMovie}&rdquo;...
              </p>
            </div>
          )}

          {movieDetail && !detailLoading && (
            <div className="rounded-3xl border-2 border-[#590907] bg-white p-6 shadow-xl space-y-5">
              <div className="flex flex-wrap items-start justify-between gap-2 border-b border-[#A5A79B]/60 pb-4">
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                    Character Inspiration Breakdown
                  </span>
                  <h3 className="font-serif text-2xl font-extrabold text-[#590907]">{movieDetail.title}</h3>
                  <p className="mt-1 text-sm text-[#2C2220]">{movieDetail.overview}</p>
                </div>
                <button
                  type="button"
                  onClick={() => setMovieDetail(null)}
                  className="rounded-full border border-[#A5A79B] bg-[#FAF6F0] px-3.5 py-1.5 text-xs font-extrabold text-[#590907]"
                >
                  Close ✕
                </button>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {movieDetail.characterLessons.map((c, i) => (
                  <div key={i} className="rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-4 space-y-2">
                    <div className="flex items-center justify-between gap-2">
                      <h4 className="font-extrabold text-[#2C2220]">🎭 {c.characterName}</h4>
                      <span className="rounded-full border border-[#A5A79B]/60 bg-white px-2.5 py-0.5 text-[11px] font-bold text-[#590907]">
                        {c.trait}
                      </span>
                    </div>
                    <p className="text-xs leading-relaxed text-[#2C2220]">
                      <strong>Notice how they act:</strong> {c.sceneObservation}
                    </p>
                    <p className="rounded-xl border border-[#A5A79B]/50 bg-white p-2.5 text-xs font-semibold text-[#590907]">
                      💡 <strong>Your Practice:</strong> {c.howToApply}
                    </p>
                  </div>
                ))}
              </div>

              <div className="rounded-2xl border border-[#A5A79B] bg-[#E8D2B5]/55 p-4 text-xs font-bold text-[#2C2220]">
                🎯 <strong>7-Day Real-Life Practice:</strong> {movieDetail.weeklyPractice}
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}