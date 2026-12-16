"use client";

import Link from "next/link";
import { useState } from "react";

type Story = {
  id: string;
  category: string;
  name: string;
  age: number;
  city: string;
  hobby: string;
  startBudget: string;
  hoursPerWeek: string;
  milestone: string;
  timeline: { week: string; step: string }[];
  unitMath: string;
  lesson: string;
};

const EXAMPLE_STORIES: Story[] = [
  {
    id: "art-prints",
    category: "Art & Design",
    name: "Ananya (Illustrative Example)",
    age: 17,
    city: "Pune",
    hobby: "Watercolor & Anime Sketching",
    startBudget: "₹0",
    hoursPerWeek: "5 hrs / week",
    milestone: "First ₹3,200 in 6 weeks from pre-ordered prints",
    timeline: [
      { week: "Week 1–2", step: "Posted 4 time-lapse sketching reels using only a phone and natural window light." },
      { week: "Week 3–4", step: "Opened a Google Form for pre-orders on A5 art prints & bookmarks—zero upfront printing." },
      { week: "Week 5–6", step: "Printed 20 pre-paid copies at a local shop and partnered with a parent's UPI for safe payments." },
    ],
    unitMath: "Print cost ₹40 → Sold at ₹199 → ₹159 net profit per print",
    lesson: "Never print inventory before collecting pre-orders.",
  },
  {
    id: "mini-shoots",
    category: "Photography",
    name: "Rohan (Illustrative Example)",
    age: 19,
    city: "Jaipur",
    hobby: "Smartphone Portrait Photography",
    startBudget: "₹0",
    hoursPerWeek: "6 hrs / week",
    milestone: "4 weekend café & portrait clients in Month 1",
    timeline: [
      { week: "Week 1–2", step: "Shot 2 free golden-hour mini-sessions for friends and a local bakery in exchange for tagged credits." },
      { week: "Week 3–4", step: "Created a 3-tier menu (Starter ₹499, Standard ₹799, Creator Pack ₹1,299) with Lightroom Mobile." },
      { week: "Week 5–6", step: "Booked Saturday morning slots only—keeping college weekdays 100% protected." },
    ],
    unitMath: "Travel ₹80 → Sold at ₹799 → ₹719 net profit per session",
    lesson: "Clients pay for lighting and storytelling, not expensive camera gear.",
  },
  {
    id: "crochet-gifts",
    category: "Handmade Crafts",
    name: "Zoya (Illustrative Example)",
    age: 16,
    city: "Lucknow",
    hobby: "Crochet Keychains & Book Sleeves",
    startBudget: "₹350",
    hoursPerWeek: "4 hrs / week",
    milestone: "12 custom gift orders during college fest week",
    timeline: [
      { week: "Week 1–2", step: "Made 3 sample sunflower keychains from leftover yarn and shared photos in school & society groups." },
      { week: "Week 3–4", step: "Used the Break-Even Calculator to price custom keychains at ₹179 instead of underpricing at ₹60." },
      { week: "Week 5–6", step: "Added gift-wrap bundles for birthdays with a 5-day made-to-order lead time." },
    ],
    unitMath: "Yarn & hook ₹45 → Sold at ₹179 → ₹134 profit per piece",
    lesson: "Always price for your yarn AND your hours so you don't burn out.",
  },
  {
    id: "notes-tutoring",
    category: "Tutoring & Study",
    name: "Kabir (Illustrative Example)",
    age: 18,
    city: "Bengaluru",
    hobby: "Visual Mind-Maps & Math Problem Solving",
    startBudget: "₹0",
    hoursPerWeek: "5 hrs / week",
    milestone: "6 recurring junior students + ₹2,400/month digital notes pack",
    timeline: [
      { week: "Week 1–2", step: "Turned his neat class formulas into clean 1-page PDF cheat sheets using Canva Free." },
      { week: "Week 3–4", step: "Offered a free 30-minute doubt-clearing session for Class 9–10 students in his apartment complex." },
      { week: "Week 5–6", step: "Converted 6 students into weekend small-group batches with parent consent." },
    ],
    unitMath: "₹0 material cost → ₹400/month per student in group batch",
    lesson: "Small group batches earn more per hour while keeping study time free.",
  },
];

const CATEGORIES = ["All", "Art & Design", "Photography", "Handmade Crafts", "Tutoring & Study"];

export default function StoriesPage() {
  const [filter, setFilter] = useState("All");
  const visible = filter === "All" ? EXAMPLE_STORIES : EXAMPLE_STORIES.filter((s) => s.category === filter);

  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-10 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-4 py-1 text-xs font-bold text-[#590907]">
          Case Studies · Illustrative Examples
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          How ₹0 Hobbies Grow Into Real Ventures
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          These realistic example case studies show how students validate demand, protect school hours,
          and price safely before spending money.
        </p>
      </section>

      {/* Filter Pills */}
      <div className="flex flex-wrap justify-center gap-2">
        {CATEGORIES.map((cat) => (
          <button
            key={cat}
            type="button"
            onClick={() => setFilter(cat)}
            className={`rounded-full px-4 py-2 text-xs font-extrabold transition sm:text-sm ${
              filter === cat
                ? "bg-[#590907] text-[#FAF6F0] shadow-sm"
                : "border border-[#A5A79B] bg-white text-[#590907] hover:bg-[#E8D2B5]/45"
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {/* Stories Grid */}
      <section className="grid gap-6 md:grid-cols-2">
        {visible.map((story) => (
          <article
            key={story.id}
            className="flex flex-col justify-between rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm"
          >
            <div className="space-y-4">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3 py-1 text-xs font-bold text-[#590907]">
                  {story.category}
                </span>
                <span className="text-xs font-semibold text-[#3D312E]">
                  Start: {story.startBudget} · {story.hoursPerWeek}
                </span>
              </div>

              <div>
                <h2 className="font-serif text-xl font-extrabold text-[#590907]">{story.hobby}</h2>
                <p className="text-xs font-semibold text-[#3D312E]">
                  {story.name}, Age {story.age} · {story.city}
                </p>
              </div>

              <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3.5">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                  Milestone Reached
                </p>
                <p className="mt-1 text-sm font-bold text-[#2C2220]">{story.milestone}</p>
              </div>

              <div className="space-y-2">
                {story.timeline.map((t) => (
                  <div key={t.week} className="flex gap-2.5 text-xs leading-relaxed">
                    <span className="shrink-0 font-extrabold text-[#590907]">{t.week}:</span>
                    <span className="text-[#2C2220]">{t.step}</span>
                  </div>
                ))}
              </div>

              <div className="rounded-xl border border-[#A5A79B]/60 bg-[#E8D2B5]/35 p-3 text-xs">
                <p className="font-bold text-[#590907]">Unit Math: {story.unitMath}</p>
                <p className="mt-1 text-[#2C2220]">
                  <strong>Key Takeaway:</strong> {story.lesson}
                </p>
              </div>
            </div>

            <Link href="/onboarding" className="btn-secondary mt-5 w-full text-center text-sm">
              Build a Similar Roadmap →
            </Link>
          </article>
        ))}
      </section>
    </main>
  );
}
