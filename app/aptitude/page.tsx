"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AptitudeDimension, AptitudeResult } from "@/lib/types";

const QUESTIONS: {
  q: string;
  options: { label: string; dim: AptitudeDimension; pts: number }[];
}[] = [
  {
    q: "When you have 2 free hours with zero rules or homework, what do you naturally gravitate toward?",
    options: [
      { label: "Creating something expressive — sketching, writing, editing, or styling", dim: "Creative", pts: 5 },
      { label: "Building or fixing things — coding, crafting, cooking, or experimenting", dim: "Builder", pts: 5 },
      { label: "Talking, teaching, debating, or helping a friend solve a personal problem", dim: "Persuasion", pts: 5 },
      { label: "Organizing, planning, researching trends, or solving logic puzzles", dim: "Analytical", pts: 5 },
    ],
  },
  {
    q: "Your group has to pull off a big project or event together. Which role do you naturally take?",
    options: [
      { label: "The Planner — making timelines, checklists, and keeping everyone on track", dim: "Operations", pts: 5 },
      { label: "The Voice — pitching the idea, presenting, and getting people excited", dim: "Persuasion", pts: 5 },
      { label: "The Maker — actually building the core product, prototype, or solution", dim: "Builder", pts: 5 },
      { label: "The Designer — shaping the look, feel, story, and presentation", dim: "Creative", pts: 5 },
    ],
  },
  {
    q: "When you see a problem in everyday life (at school, home, or online), what is your first thought?",
    options: [
      { label: "'Why does this happen? Let me look at the numbers, patterns, or root cause.'", dim: "Analytical", pts: 5 },
      { label: "'I can build a tool, shortcut, or better version to fix this.'", dim: "Builder", pts: 5 },
      { label: "'People don't know about the right solution — someone should explain it clearly.'", dim: "Persuasion", pts: 5 },
      { label: "'There's a much cleaner, smarter workflow to handle this every day.'", dim: "Operations", pts: 5 },
    ],
  },
  {
    q: "Which compliment from friends or teachers feels most accurate about you?",
    options: [
      { label: "'You always come up with original, aesthetic, out-of-the-box ideas.'", dim: "Creative", pts: 5 },
      { label: "'You are super reliable — nothing slips through the cracks when you handle it.'", dim: "Operations", pts: 5 },
      { label: "'You explain things so well that anyone starts agreeing with you.'", dim: "Persuasion", pts: 5 },
      { label: "'You spot details, logic, and smart deals that everyone else misses.'", dim: "Analytical", pts: 5 },
    ],
  },
  {
    q: "Suppose you want to learn a brand-new skill this month. How do you prefer to start?",
    options: [
      { label: "Jump straight in and build a rough version by trial and error", dim: "Builder", pts: 5 },
      { label: "Break it into a 30-day routine with daily milestones", dim: "Operations", pts: 5 },
      { label: "Compare the best free resources, strategies, and success metrics first", dim: "Analytical", pts: 5 },
      { label: "Put my own creative twist on it and share my progress with others", dim: "Creative", pts: 5 },
    ],
  },
  {
    q: "What kind of impact would make you proudest 6 months from now?",
    options: [
      { label: "Creating something original that people admire and share", dim: "Creative", pts: 5 },
      { label: "Helping dozens of people learn, improve, or feel confident", dim: "Persuasion", pts: 5 },
      { label: "Building a working product, app, or craft from scratch", dim: "Builder", pts: 5 },
      { label: "Running a smooth, profitable system that earns smartly on a tiny budget", dim: "Analytical", pts: 5 },
    ],
  },
];

export default function AptitudePage() {
  const router = useRouter();
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState<{ question: string; choice: string; dimension: AptitudeDimension }[]>([]);
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AptitudeResult | null>(null);
  const [error, setError] = useState("");

  async function pickOption(opt: { label: string; dim: AptitudeDimension; pts: number }) {
    const nextAnswers = [
      ...answers,
      { question: QUESTIONS[step].q, choice: opt.label, dimension: opt.dim },
    ];
    setAnswers(nextAnswers);

    if (step + 1 < QUESTIONS.length) {
      setStep(step + 1);
      return;
    }

    const scores: Record<AptitudeDimension, number> = {
      Creative: 0,
      Analytical: 0,
      Persuasion: 0,
      Builder: 0,
      Operations: 0,
    };
    nextAnswers.forEach((a) => {
      scores[a.dimension] += 5;
    });

    setLoading(true);
    setError("");
    try {
      const res = await fetch("/api/aptitude", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ answers: nextAnswers, scores }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Failed to analyze aptitude.");
      setResult(data.result);
      localStorage.setItem("dreamfuel_aptitude", JSON.stringify(data.result));
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  if (loading) {
    return (
      <div className="card mx-auto mt-10 max-w-md text-center space-y-3">
        <img src="/fuel.png" alt="Fuel thinking" className="mx-auto h-16 w-16 animate-bounce rounded-full" />
        <h2 className="text-xl font-extrabold text-[#641E35]">Fuel is decoding your founder DNA...</h2>
        <p className="text-sm text-slate-600">Matching your natural strengths to real-world skills.</p>
      </div>
    );
  }

  if (result) {
    return (
      <div className="mx-auto max-w-2xl space-y-6">
        <div className="rounded-3xl bg-gradient-to-r from-[#641E35] to-orange-600 p-6 text-white shadow-xl">
          <p className="text-xs font-extrabold uppercase tracking-wider text-orange-200">
            Your Founder Archetype
          </p>
          <h1 className="mt-1 text-2xl font-extrabold sm:text-3xl">{result.personaTitle}</h1>
          <p className="mt-2 text-sm text-rose-100 sm:text-base">{result.summary}</p>
        </div>

        <div className="card space-y-4">
          <h2 className="text-lg font-bold text-slate-900">Your Top Strengths</h2>
          <div className="flex flex-wrap gap-2">
            {result.topStrengths.map((s) => (
              <span key={s} className="rounded-full bg-[#F1ECF6] px-4 py-1.5 text-sm font-extrabold text-[#641E35]">
                ★ {s}
              </span>
            ))}
          </div>

          <h3 className="pt-2 text-sm font-bold uppercase text-slate-500">Recommended Skills for Your Roadmap</h3>
          <div className="flex flex-wrap gap-2">
            {result.recommendedSkills.map((sk) => (
              <span key={sk} className="rounded-full bg-orange-100 px-3.5 py-1 text-xs font-bold text-orange-900">
                {sk}
              </span>
            ))}
          </div>

          <div className="pt-4 flex flex-wrap gap-3">
            <button
              type="button"
              onClick={() => router.push("/onboarding?from=aptitude")}
              className="btn-primary flex-1 text-center"
            >
              Use These Skills in My Roadmap →
            </button>
            <button
              type="button"
              onClick={() => {
                setStep(0);
                setAnswers([]);
                setResult(null);
              }}
              className="btn-secondary"
            >
              Retake Test
            </button>
          </div>
        </div>
      </div>
    );
  }

  const current = QUESTIONS[step];
  const pct = Math.round(((step + 1) / QUESTIONS.length) * 100);

  return (
    <div className="mx-auto max-w-2xl space-y-6">
      <div>
        <div className="flex items-center justify-between text-xs font-bold text-[#641E35]">
          <span>SKILL DISCOVERY TEST</span>
          <span>Question {step + 1} of {QUESTIONS.length}</span>
        </div>
        <div className="mt-2 h-2.5 w-full rounded-full bg-[#F1ECF6]">
          <div
            className="h-2.5 rounded-full bg-orange-500 transition-all duration-300"
            style={{ width: `${pct}%` }}
          />
        </div>
      </div>

      <div className="card space-y-4">
        <h1 className="text-xl font-extrabold text-slate-900 sm:text-2xl">{current.q}</h1>
        <div className="space-y-2.5">
          {current.options.map((opt) => (
            <button
              key={opt.label}
              type="button"
              onClick={() => pickOption(opt)}
              className="w-full rounded-2xl border border-[#D8CBDD] bg-white p-4 text-left text-sm font-semibold text-slate-800 transition hover:border-[#641E35] hover:bg-[#F1ECF6]"
            >
              {opt.label}
            </button>
          ))}
        </div>
        {error && <p className="text-sm font-semibold text-red-600">{error}</p>}
      </div>
    </div>
  );
}