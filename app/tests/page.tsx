"use client";

import Link from "next/link";
import { Suspense, useEffect, useState } from "react";
import { useSearchParams } from "next/navigation";

type TabId = "all" | "career" | "aptitude" | "personality" | "resilience";

type QuizQuestion = {
  q: string;
  options: { label: string; tag: string; score?: number }[];
};

const CAREER_QUESTIONS: QuizQuestion[] = [
  {
    q: "Which kind of activity gives you the most energy after 1 hour?",
    options: [
      { label: "Sketching, designing, filming, or creating something original", tag: "Artistic (A)" },
      { label: "Fixing, crafting, baking, or building with my hands/tools", tag: "Realistic (R)" },
      { label: "Researching how things work, analyzing patterns, or coding", tag: "Investigative (I)" },
      { label: "Teaching, mentoring, pitching, or leading a group", tag: "Enterprising & Social (E/S)" },
    ],
  },
  {
    q: "For your Ikigai sweet spot, which real-world problem do you most want to solve?",
    options: [
      { label: "Helping people express themselves through art, fashion, or media", tag: "Artistic (A)" },
      { label: "Making daily life easier with practical handmade or tech tools", tag: "Realistic (R)" },
      { label: "Simplifying confusing topics, data, or study workflows", tag: "Investigative (I)" },
      { label: "Helping peers feel confident, organized, or supported", tag: "Enterprising & Social (E/S)" },
    ],
  },
  {
    q: "In a 3-person student venture, which role feels most natural to you?",
    options: [
      { label: "Visuals, storytelling, and brand aesthetic", tag: "Artistic (A)" },
      { label: "Making the actual product or running operations", tag: "Realistic (R)" },
      { label: "Pricing math, market research, and system logic", tag: "Investigative (I)" },
      { label: "Talking to customers, handling DMs, and closing orders", tag: "Enterprising & Social (E/S)" },
    ],
  },
];

const PERSONALITY_QUESTIONS: QuizQuestion[] = [
  {
    q: "When starting a new personal growth habit or hobby, how do you naturally operate?",
    options: [
      { label: "I love experimenting with fresh, unconventional ideas", tag: "High Openness · Curiosity (VIA)" },
      { label: "I make a checklist, set a timer, and stick to my routine", tag: "High Conscientiousness · Perseverance (VIA)" },
      { label: "I thrive when sharing progress and collaborating with others", tag: "High Extraversion · Social Intelligence (VIA)" },
      { label: "I focus on keeping things calm, fair, and supportive for everyone", tag: "High Agreeableness · Kindness & Fairness (VIA)" },
    ],
  },
  {
    q: "Which personal strength do friends rely on you for the most?",
    options: [
      { label: "Creative thinking and spotting ideas nobody else noticed", tag: "High Openness · Curiosity (VIA)" },
      { label: "Finishing what you start, even during busy exam weeks", tag: "High Conscientiousness · Perseverance (VIA)" },
      { label: "Bringing energy, warmth, and confidence to a conversation", tag: "High Extraversion · Social Intelligence (VIA)" },
      { label: "Listening calmly and helping resolve misunderstandings", tag: "High Agreeableness · Kindness & Fairness (VIA)" },
    ],
  },
  {
    q: "What helps you grow fastest as a person right now?",
    options: [
      { label: "Trying new creative challenges outside my comfort zone", tag: "High Openness · Curiosity (VIA)" },
      { label: "Tracking small daily wins so I stay consistent", tag: "High Conscientiousness · Perseverance (VIA)" },
      { label: "Speaking up more clearly and networking with peers", tag: "High Extraversion · Social Intelligence (VIA)" },
      { label: "Setting healthy boundaries while staying empathetic", tag: "High Agreeableness · Kindness & Fairness (VIA)" },
    ],
  },
];

const RESILIENCE_QUESTIONS: QuizQuestion[] = [
  {
    q: "If your first post, pitch, or project gets zero responses, what is your instinct?",
    options: [
      { label: "Pause, ask 2 people for honest feedback, and try a better version", tag: "High Grit & Resilience", score: 5 },
      { label: "Feel discouraged for a day, then slowly try again later", tag: "Growing Resilience", score: 3 },
      { label: "Assume it isn't for me and stop working on it", tag: "Building Foundations", score: 1 },
    ],
  },
  {
    q: "During a heavy school/college exam week, how do you handle your personal goals?",
    options: [
      { label: "Switch to 15-minute micro-tasks so I protect both exams and momentum", tag: "High Grit & Resilience", score: 5 },
      { label: "Pause everything completely and restart after exams", tag: "Growing Resilience", score: 3 },
      { label: "Lose track of my goals and struggle to restart afterward", tag: "Building Foundations", score: 1 },
    ],
  },
  {
    q: "How do you stay motivated on a skill that takes months to master?",
    options: [
      { label: "I break it into weekly milestones and celebrate small wins", tag: "High Grit & Resilience", score: 5 },
      { label: "I stay consistent when friends or mentors remind me", tag: "Growing Resilience", score: 3 },
      { label: "I usually jump to a brand-new hobby after a week", tag: "Building Foundations", score: 1 },
    ],
  },
];

function TestsContent() {
  const params = useSearchParams();
  const initialTab = (params.get("tab") as TabId) || "all";
  const [tab, setTab] = useState<TabId>(
    ["all", "career", "aptitude", "personality", "resilience"].includes(initialTab)
      ? initialTab
      : "all"
  );

  // Career (RIASEC + Ikigai) state
  const [careerAns, setCareerAns] = useState<Record<number, string>>({});
  const [careerResult, setCareerResult] = useState<string | null>(null);

  // Personality (Big Five + VIA) state
  const [persAns, setPersAns] = useState<Record<number, string>>({});
  const [persResult, setPersResult] = useState<string | null>(null);

  // Resilience & Grit (CD-RISC + Duckworth Grit) state
  const [resAns, setResAns] = useState<Record<number, { tag: string; score: number }>>({});
  const [resResult, setResResult] = useState<{ label: string; score: number; tip: string } | null>(null);

  useEffect(() => {
    const t = params.get("tab") as TabId;
    if (t && ["all", "career", "aptitude", "personality", "resilience"].includes(t)) {
      setTab(t);
    }
  }, [params]);

  function finishCareer() {
    const counts: Record<string, number> = {};
    Object.values(careerAns).forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "Artistic (A)";
    setCareerResult(top);
    try {
      localStorage.setItem("dreamfuel_test_career", JSON.stringify({ top, at: new Date().toISOString() }));
    } catch {}
  }

  function finishPersonality() {
    const counts: Record<string, number> = {};
    Object.values(persAns).forEach((tag) => {
      counts[tag] = (counts[tag] || 0) + 1;
    });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0]?.[0] || "High Openness · Curiosity (VIA)";
    setPersResult(top);
    try {
      localStorage.setItem("dreamfuel_test_personality", JSON.stringify({ top, at: new Date().toISOString() }));
    } catch {}
  }

  function finishResilience() {
    const total = Object.values(resAns).reduce((sum, item) => sum + item.score, 0);
    const maxScore = RESILIENCE_QUESTIONS.length * 5;
    let label = "Steady Builder";
    let tip = "Use Exam Week Mode and 15-minute sprints to keep momentum without stress.";
    if (total >= 13) {
      label = "High Grit & Resilient Founder";
      tip = "You bounce back quickly from setbacks. Focus on validating your next 3 paying orders.";
    } else if (total <= 7) {
      label = "Building Foundations";
      tip = "Start with small 7-day habits in the Habit Tracker so consistency feels effortless.";
    }
    const res = { label, score: Math.round((total / maxScore) * 100), tip };
    setResResult(res);
    try {
      localStorage.setItem("dreamfuel_test_resilience", JSON.stringify({ ...res, at: new Date().toISOString() }));
    } catch {}
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-10 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Growth &amp; Psychology Assessments
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          Know Your Strengths, Personality &amp; Grit
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          Explore research-inspired assessments for career direction, natural aptitude, personality
          growth, and resilience—designed for career clarity and personal growth.
        </p>

        <div className="mt-6 flex flex-wrap justify-center gap-2">
          {(
            [
              ["all", "All 4 Test Suites"],
              ["career", "1. Career & Passion"],
              ["aptitude", "2. Aptitude & Skills"],
              ["personality", "3. Personality & VIA"],
              ["resilience", "4. Resilience & Grit"],
            ] as [TabId, string][]
          ).map(([id, label]) => (
            <button
              key={id}
              type="button"
              onClick={() => setTab(id)}
              className={`rounded-full px-4 py-2 text-xs font-extrabold transition ${
                tab === id
                  ? "bg-[#590907] text-[#FAF6F0] shadow-sm"
                  : "border border-[#A5A79B] bg-white text-[#2C2220] hover:border-[#590907]"
              }`}
            >
              {label}
            </button>
          ))}
        </div>
      </section>

      {/* 1. Career & Passion (Holland Code RIASEC + Ikigai + Strong Interest) */}
      {(tab === "all" || tab === "career") && (
        <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm space-y-5">
          <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#A5A79B]/40 pb-4">
            <div>
              <span className="inline-block rounded-full bg-[#E8D2B5]/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
                1. Career &amp; Passion
              </span>
              <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#590907]">
                Holland Code (RIASEC) &amp; Ikigai Profiler
              </h2>
              <p className="mt-1 text-xs text-[#3D312E]">
                Maps your core interests across Realistic, Investigative, Artistic, Social,
                Enterprising, and Conventional themes alongside your Ikigai overlap (inspired by
                ONET Interest Profiler &amp; Strong Interest Inventory).
              </p>
            </div>
          </div>

          <div className="space-y-4">
            {CAREER_QUESTIONS.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-[#A5A79B]/50 bg-[#FAF6F0] p-4 space-y-2.5">
                <p className="text-sm font-extrabold text-[#2C2220]">
                  {idx + 1}. {item.q}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {item.options.map((opt) => {
                    const picked = careerAns[idx] === opt.tag;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setCareerAns({ ...careerAns, [idx]: opt.tag })}
                        className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                          picked
                            ? "border-[#590907] bg-[#590907] text-[#FAF6F0]"
                            : "border-[#A5A79B]/60 bg-white text-[#2C2220] hover:border-[#590907]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={Object.keys(careerAns).length < CAREER_QUESTIONS.length}
              onClick={finishCareer}
              className="btn-primary disabled:opacity-50"
            >
              See My RIASEC + Ikigai Match →
            </button>
            {careerResult && (
              <div className="rounded-2xl border border-[#590907]/30 bg-[#E8D2B5]/55 px-4 py-2.5 text-xs font-bold text-[#590907]">
                Primary Match: <span className="underline">{careerResult}</span> — Great fit for building a skill-led venture!
              </div>
            )}
          </div>
        </section>
      )}

      {/* 2. Aptitude & Natural Skills (Skill Discovery + GATB/DAT, CliftonStrengths, Johnson O'Connor) */}
      {(tab === "all" || tab === "aptitude") && (
        <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm space-y-5">
          <div className="border-b border-[#A5A79B]/40 pb-4">
            <span className="inline-block rounded-full bg-[#E8D2B5]/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
              2. Aptitude &amp; Natural Skills
            </span>
            <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#590907]">
              Natural Talent &amp; Founder Aptitude Suite
            </h2>
            <p className="mt-1 text-xs text-[#3D312E]">
              Isolates how you naturally execute tasks, solve problems, and think strategically—drawing
              from CliftonStrengths, GATB/DAT reasoning, and Johnson O&apos;Connor innate ability concepts.
            </p>
          </div>

          <div className="grid gap-4 md:grid-cols-3">
            <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-4">
              <p className="text-xs font-extrabold uppercase text-[#590907]">Skill Discovery Test</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2C2220]">
                2-minute interactive scenario quiz that scores Creative, Analytical, Persuasion,
                Builder, and Operations strengths and auto-fills your roadmap.
              </p>
            </div>
            <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-4">
              <p className="text-xs font-extrabold uppercase text-[#590907]">CliftonStrengths Lens</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2C2220]">
                Focuses on your natural execution, influencing, and strategic-thinking talents
                rather than academic grades alone.
              </p>
            </div>
            <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-4">
              <p className="text-xs font-extrabold uppercase text-[#590907]">GATB &amp; Innate Abilities</p>
              <p className="mt-1.5 text-xs leading-relaxed text-[#2C2220]">
                Encourages hands-on spatial, verbal, numerical, and creative-idea testing through
                real micro-projects in Skill Lab.
              </p>
            </div>
          </div>

          <div className="flex flex-wrap gap-3">
            <Link href="/aptitude" className="btn-primary">
              Take Interactive Aptitude Test →
            </Link>
            <Link href="/fun" className="btn-secondary">
              Explore Skill Lab Hobbies →
            </Link>
          </div>
        </section>
      )}

      {/* 3. Personal Growth & Personality (Big Five OCEAN + VIA Character Strengths) */}
      {(tab === "all" || tab === "personality") && (
        <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm space-y-5">
          <div className="border-b border-[#A5A79B]/40 pb-4">
            <span className="inline-block rounded-full bg-[#E8D2B5]/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
              3. Personal Growth &amp; Personality
            </span>
            <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#590907]">
              Big Five (OCEAN) &amp; VIA Character Strengths Check
            </h2>
            <p className="mt-1 text-xs text-[#3D312E]">
              Combines the Big Five personality dimensions (Openness, Conscientiousness,
              Extraversion, Agreeableness, Neuroticism) with VIA signature character strengths for
              personal fulfillment.
            </p>
          </div>

          <div className="space-y-4">
            {PERSONALITY_QUESTIONS.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-[#A5A79B]/50 bg-[#FAF6F0] p-4 space-y-2.5">
                <p className="text-sm font-extrabold text-[#2C2220]">
                  {idx + 1}. {item.q}
                </p>
                <div className="grid gap-2 sm:grid-cols-2">
                  {item.options.map((opt) => {
                    const picked = persAns[idx] === opt.tag;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() => setPersAns({ ...persAns, [idx]: opt.tag })}
                        className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                          picked
                            ? "border-[#590907] bg-[#590907] text-[#FAF6F0]"
                            : "border-[#A5A79B]/60 bg-white text-[#2C2220] hover:border-[#590907]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={Object.keys(persAns).length < PERSONALITY_QUESTIONS.length}
              onClick={finishPersonality}
              className="btn-primary disabled:opacity-50"
            >
              Reveal My OCEAN &amp; VIA Profile →
            </button>
            {persResult && (
              <div className="rounded-2xl border border-[#590907]/30 bg-[#E8D2B5]/55 px-4 py-2.5 text-xs font-bold text-[#590907]">
                Signature Strength: <span className="underline">{persResult}</span>
              </div>
            )}
          </div>
        </section>
      )}

      {/* 4. Resilience & Grit (Connor-Davidson CD-RISC + Duckworth Grit Scale) */}
      {(tab === "all" || tab === "resilience") && (
        <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm space-y-5">
          <div className="border-b border-[#A5A79B]/40 pb-4">
            <span className="inline-block rounded-full bg-[#E8D2B5]/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
              4. Resilience &amp; Grit
            </span>
            <h2 className="mt-2 font-serif text-2xl font-extrabold text-[#590907]">
              Duckworth Grit &amp; Resilience (CD-RISC) Check
            </h2>
            <p className="mt-1 text-xs text-[#3D312E]">
              Measures how well you bounce back from stress, adapt during exam weeks, and sustain
              long-term passion and perseverance.
            </p>
          </div>

          <div className="space-y-4">
            {RESILIENCE_QUESTIONS.map((item, idx) => (
              <div key={idx} className="rounded-2xl border border-[#A5A79B]/50 bg-[#FAF6F0] p-4 space-y-2.5">
                <p className="text-sm font-extrabold text-[#2C2220]">
                  {idx + 1}. {item.q}
                </p>
                <div className="grid gap-2">
                  {item.options.map((opt) => {
                    const picked = resAns[idx]?.score === opt.score;
                    return (
                      <button
                        key={opt.label}
                        type="button"
                        onClick={() =>
                          setResAns({
                            ...resAns,
                            [idx]: { tag: opt.tag, score: opt.score ?? 3 },
                          })
                        }
                        className={`rounded-xl border p-3 text-left text-xs font-semibold transition ${
                          picked
                            ? "border-[#590907] bg-[#590907] text-[#FAF6F0]"
                            : "border-[#A5A79B]/60 bg-white text-[#2C2220] hover:border-[#590907]"
                        }`}
                      >
                        {opt.label}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3">
            <button
              type="button"
              disabled={Object.keys(resAns).length < RESILIENCE_QUESTIONS.length}
              onClick={finishResilience}
              className="btn-primary disabled:opacity-50"
            >
              Calculate My Grit &amp; Resilience →
            </button>
            {resResult && (
              <div className="rounded-2xl border border-[#590907]/30 bg-[#E8D2B5]/55 px-4 py-3 text-xs font-bold text-[#590907]">
                {resResult.label} ({resResult.score}%) — {resResult.tip}
              </div>
            )}
          </div>
        </section>
      )}
    </main>
  );
}

export default function TestsPage() {
  return (
    <Suspense fallback={<p className="py-20 text-center text-sm">Loading assessments...</p>}>
      <TestsContent />
    </Suspense>
  );
}
