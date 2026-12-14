"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import type { AptitudeDimension, AptitudeResult } from "@/lib/types";

const QUESTIONS: {
  q: string;
  options: { label: string; dim: AptitudeDimension; pts: number }[];
}[] = [
  {
    q: "Your college fest is in 10 days and your team has ₹0 budget. What do you naturally volunteer to do?",
    options: [
      { label: "Design eye-catching reels, posters, and aesthetic stall decor", dim: "Creative", pts: 5 },
      { label: "Pitch sponsors and convince classmates to pre-book", dim: "Persuasion", pts: 5 },
      { label: "Build a quick QR menu / order tracker sheet so nothing gets messy", dim: "Operations", pts: 5 },
      { label: "Calculate exact ingredient costs and profit per item", dim: "Analytical", pts: 5 },
    ],
  },
  {
    q: "When you watch a popular YouTuber or Instagram brand, what catches your eye first?",
    options: [
      { label: "How they edit transitions, colors, and storytelling hooks", dim: "Creative", pts: 5 },
      { label: "How they price their product and turn viewers into buyers", dim: "Analytical", pts: 5 },
      { label: "The tech, website, or product craftsmanship behind it", dim: "Builder", pts: 5 },
      { label: "How confidently they speak and build a loyal community", dim: "Persuasion", pts: 5 },
    ],
  },
  {
    q: "A friend asks you for help with a tough assignment or project. How do you help?",
    options: [
      { label: "Break it into a clean step-by-step checklist with deadlines", dim: "Operations", pts: 5 },
      { label: "Build or code the working prototype for them", dim: "Builder", pts: 5 },
      { label: "Explain the toughest concept in simple, relatable words", dim: "Persuasion", pts: 5 },
      { label: "Make their slides or presentation look visually stunning", dim: "Creative", pts: 5 },
    ],
  },
  {
    q: "If you had one free Sunday afternoon with zero exams, what sounds most fun?",
    options: [
      { label: "Baking, crafting, coding, or making something with my hands", dim: "Builder", pts: 5 },
      { label: "Organizing my workspace, Notion, or budget tracker", dim: "Operations", pts: 5 },
      { label: "Researching trends, side-hustle math, or solving puzzles", dim: "Analytical", pts: 5 },
      { label: "Writing poetry/scripts, sketching, or filming a mini-vlog", dim: "Creative", pts: 5 },
    ],
  },
  {
    q: "Your first 3 customers say your product is a bit expensive. What is your instinct?",
    options: [
      { label: "Show them a comparison chart proving why the quality saves money", dim: "Analytical", pts: 5 },
      { label: "Upgrade the packaging and visual presentation so it feels premium", dim: "Creative", pts: 5 },
      { label: "Create a smaller ₹99 starter pack they can try risk-free", dim: "Builder", pts: 5 },
      { label: "Talk to them 1-on-1 to understand what they actually value", dim: "Persuasion", pts: 5 },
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

    // Calculate dimension totals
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
        <p className="text-sm text-slate-600">Matching your instincts to real-world skills.</p>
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