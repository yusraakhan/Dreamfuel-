"use client";

import Link from "next/link";
import FuelWelcome from "@/components/FuelWelcome";

const ECOSYSTEM_FEATURES = [
  {
    icon: "🚀",
    title: "1. Build",
    desc: "Explore example roadmaps or generate a custom 8-week AI business plan starting at ₹0.",
    href: "/build",
    cta: "Open Build Studio →",
  },
  {
    icon: "🧭",
    title: "2. Tests",
    desc: "Discover your career fit, aptitude, Big Five personality, and grit with psychological & skill tests.",
    href: "/tests",
    cta: "Take Tests →",
  },
  {
    icon: "🎬",
    title: "3. Skill Lab",
    desc: "Explore 5 high-ROI hobby vaults or learn soft skills through curated movies, books, and character breakdowns.",
    href: "/fun",
    cta: "Explore Skill Lab →",
  },
  {
    icon: "🛠️",
    title: "4. Founder Toolkit",
    desc: "There are 9 founder tools to build, track, and balance your venture—all in one focused toolkit.",
    href: "/toolkit",
    cta: "Open All 9 Tools →",
  },
  {
    icon: "📊",
    title: "5. My Studio",
    desc: "Manage your 7-tab business roadmap, XP streaks, weekly check-ins, and Fuel AI mentor workspace.",
    href: "/dashboard",
    cta: "Open My Studio →",
  },
  {
    icon: "📁",
    title: "6. Document Hub",
    desc: "Access Under-18 Launch Safety guidelines, printable Progress Certificates, and real student Success Stories.",
    href: "/documents",
    cta: "Open Document Hub →",
  },
];

const TEAM_MEMBERS = [
  {
    name: "Shaikh Humaira",
    role: "Frontend, UI/UX & Product Builder",
    email: "shaikhhumaira110@gmail.com",
    github: "https://github.com/Shaikh-Humaira",
    focus: "Designed the brand theme, navigation, landing page, login/profile flow, and core interactive tools including the Orders & Profit Tracker, Under-18 Safety Checklist, Break-Even 3-Tier Pricer, Pitch & DM Scripts, and Review Wall, plus all project reports and presentation deliverables.",
  },
  {
    name: "Khan Yusra",
    role: "AI, Backend & System Architecture",
    email: "khanyusraakram93@gmail.com",
    github: "https://github.com/yusraakhan",
    focus: "Built the AI API routes, prompt/schema validation, Fuel voice & TTS integration, Floating Fuel assistant, Study-Safe Schedule foundation, cloud database schema, and production deployment.",
  },
  {
    name: "Sheikh Afrin",
    role: "Market Research & Safety",
    email: "afrinsheikh0218@gmail.com",
    github: "https://github.com/Afrin-Sheikh05",
    focus: "Compiled the 11 curated skill-trend briefs, researched under-18 safety guardrails, drafted team/demo documentation, and set up the initial GitHub repository.",
  }
];

export default function HomePage() {
  return (
    <main className="space-y-12 pb-16 text-[#2C2220]">
      <FuelWelcome />

      {/* Hero Section */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-12 text-center shadow-sm sm:py-16">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-4 py-1.5 text-xs font-bold tracking-wide text-[#590907]">
          Passion-to-Venture Studio
        </span>
        <h1 className="mt-6 font-serif text-4xl font-extrabold tracking-tight text-[#590907] sm:text-6xl">
          Fuel Your Inner Spark.
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-xl font-bold text-[#2C2220] sm:text-3xl">
          Turn what you love into real independence.
        </p>
        <p className="mx-auto mt-4 max-w-2xl text-base leading-relaxed text-[#3D312E] sm:text-lg">
          Built for young creators ready to turn passion into independence: combine psychological
          tests, 8-week AI roadmaps, and a 9-tool execution toolkit with real profit tracking,
          under-18 safety guardrails, and Fuel—your always-on AI mentor.
        </p>
      </section>

      {/* Complete Platform Ecosystem */}
      <section
        id="ecosystem"
        className="mx-auto max-w-5xl rounded-3xl border border-[#A5A79B]/70 bg-white px-6 py-10 shadow-sm"
      >
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
            Complete Growth Ecosystem
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#590907] sm:text-3xl">
            Everything You Need in One Studio
          </h2>
          <p className="mt-2 text-sm text-[#3D312E]">
            Every pillar works together—plus <strong>Fuel</strong>, our always-ready AI chatbot acting as
            your Startup Coach, Social Media Manager, Competitor Analyst, and more.
          </p>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {ECOSYSTEM_FEATURES.map((feat) => (
            <Link
              key={feat.title}
              href={feat.href}
              className="group flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-5 transition hover:border-[#590907] hover:shadow-md"
            >
              <div>
                <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8D2B5]/70 text-lg">
                  {feat.icon}
                </span>
                <h3 className="mt-3 font-serif text-lg font-extrabold text-[#590907]">
                  {feat.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-[#2C2220]">{feat.desc}</p>
              </div>
              <span className="mt-4 text-xs font-extrabold text-[#590907] group-hover:underline">
                {feat.cta}
              </span>
            </Link>
          ))}
        </div>
      </section>

      {/* The Problem & The Dreamfuel Solution */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-12 shadow-sm">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-[#590907] sm:text-3xl">
            The Problem &amp; The Dreamfuel Solution
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#590907]">
              The Problem
            </h3>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#2C2220]">
              <li>
                Creative and technical hobbies are often dismissed as distractions instead of real paths to independence.
              </li>
              <li>
                Generic business advice assumes high capital, ignores exam weeks, and offers zero focus or planning tools.
              </li>
              <li>
                Unstructured chatbots invent statistics, lack real profit tracking, and overlook under-18 safety guardrails.
              </li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[#A5A79B] bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#590907]">
              The Dreamfuel Solution
            </h3>
            <ul className="mt-3 list-disc space-y-2.5 pl-5 text-sm leading-relaxed text-[#2C2220]">
              <li>
                Pairs <strong>Psychological &amp; Aptitude Tests</strong> with a structured <strong>7-tab AI roadmap</strong> starting at <strong>₹0</strong>.
              </li>
              <li>
                Protects study time with <strong>Weekly Adaptive Check-Ins</strong>, <strong>Focus Timers</strong>, and a <strong>9-tool Founder Toolkit</strong>.
              </li>
              <li>
                Backs every step with deterministic <strong>₹ break-even math</strong>, <strong>Orders &amp; Profit Tracking</strong>, <strong>Under-18 Launch Safety</strong>, and <strong>Fuel AI Mentor</strong>.
              </li>
            </ul>
          </div>
        </div>
      </section>

      {/* About Us Section */}
      <section
        id="about"
        className="mx-auto max-w-5xl space-y-6 rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-12 shadow-sm"
      >
        <div className="text-center">
          <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
            About Dreamfuel
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[#590907] sm:text-3xl">
            Why We Built This Platform
          </h2>
          <p className="mx-auto mt-3 max-w-3xl text-sm leading-relaxed text-[#2C2220] sm:text-base">
            Many students have real creative and technical talents, but lack safe, ₹0-friendly guidance that
            respects school and exam schedules. We built DreamFuel to turn shared ideas into a real,
            working studio—complete with <strong>Fuel</strong>, our built-in AI mentor.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {TEAM_MEMBERS.map((member) => (
            <div
              key={member.email}
              className="flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm"
            >
              <div>
                <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3 py-1 text-xs font-bold text-[#590907]">
                  {member.role}
                </span>
                <h3 className="mt-3 font-serif text-lg font-extrabold text-[#590907]">
                  {member.name}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#2C2220]">{member.focus}</p>
              </div>
              <div className="mt-4 flex flex-col gap-1 border-t border-[#A5A79B]/40 pt-3">
                <a
                  href={`mailto:${member.email}`}
                  className="text-xs font-bold text-[#590907] underline underline-offset-2"
                >
                  {member.email}
                </a>
                <a
                  href={member.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-xs font-semibold text-[#3D312E] underline underline-offset-2 hover:text-[#590907]"
                >
                  GitHub Profile →
                </a>
              </div>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
