"use client";

import Link from "next/link";

const TOOLS = [
  {
    icon: "⏱️",
    title: "Focus Timers",
    desc: "Stay consistent with Pomodoro, 52/17, and Flowtime focus timers that protect your study streaks.",
    href: "/timers",
    cta: "Open Focus Timers →",
  },
  {
    icon: "🗂️",
    title: "Founder Workspace",
    desc: "A clean studio for launch checklists, supplier notes, customer feedback, and pitch drafts.",
    href: "/workspace",
    cta: "Open Workspace →",
  },
  {
    icon: "💰",
    title: "Orders & Profit Tracker",
    desc: "Log inquiries, paid orders, and delivery status while tracking your real ₹ revenue and net profit.",
    href: "/orders",
    cta: "Open Orders Tracker →",
  },
  {
    icon: "🔄",
    title: "Weekly Adaptive Check-In",
    desc: "Share what you finished or if exams are coming up—Fuel adapts your next week automatically.",
    href: "/checkin",
    cta: "Open Weekly Check-In →",
  },
  {
    icon: "🧮",
    title: "Break-Even & 3-Tier Pricer",
    desc: "Deterministic ₹ unit-cost, selling-price, and break-even math plus a Starter/Custom/Bundle ladder.",
    href: "/calculator",
    cta: "Open Break-Even Math →",
  },
  {
    icon: "🔥",
    title: "7-Day Habit & Challenge Tracker",
    desc: "Build daily founder discipline with a 7-day interactive grid linked to your Skill Lab and focus streaks.",
    href: "/habits",
    cta: "Open Habit Tracker →",
  },
  {
    icon: "📅",
    title: "Study-Safe Weekly Schedule",
    desc: "Protect classes and homework first, toggle Exam Week Mode, and map safe weekly venture hours.",
    href: "/schedule",
    cta: "Open Weekly Schedule →",
  },
  {
    icon: "💬",
    title: "Pitch & DM Script Generator",
    desc: "Generate ready-to-send first-customer DMs, parent-permission pitches, and 30-second stall scripts.",
    href: "/pitch-scripts",
    cta: "Open Script Generator →",
  },
  {
    icon: "⭐",
    title: "Customer Feedback & Review Wall",
    desc: "Log real buyer ratings, testimonials, and repeat-order rates with one-click shareable review cards.",
    href: "/feedback",
    cta: "Open Review Wall →",
  },
];

export default function ToolkitPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-10 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Founder Toolkit
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          All 9 Execution Tools
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#3D312E] sm:text-base">
          Everything you need to plan your hours, write customer pitches, log ₹ orders, collect reviews, and stay study-safe.
        </p>
      </section>

      <section className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {TOOLS.map((tool) => (
          <Link
            key={tool.href}
            href={tool.href}
            className="group flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm transition hover:border-[#590907] hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#E8D2B5]/70 text-xl">
                {tool.icon}
              </span>
              <h2 className="mt-4 font-serif text-lg font-extrabold text-[#590907]">
                {tool.title}
              </h2>
              <p className="mt-1.5 text-sm leading-relaxed text-[#3D312E]">
                {tool.desc}
              </p>
            </div>
            <span className="mt-5 text-xs font-extrabold text-[#590907] group-hover:underline">
              {tool.cta}
            </span>
          </Link>
        ))}
      </section>
    </main>
  );
}
