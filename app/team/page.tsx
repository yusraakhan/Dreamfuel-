"use client";

import Link from "next/link";

const TEAM = [
  {
    name: "Shaikh Humaira",
    role: "Frontend & UI/UX Designer",
    email: "shaikhhumaira110@gmail.com",
    github: "https://github.com/Shaikh-Humaira",
    focus:
      "Designed the brand theme, Home, Onboarding, Skill Lab, Focus Timers, Workspace, Orders Tracker, Safety Checklist, Break-Even 3-Tier Pricer, Pitch & DM Scripts, Feedback Wall, and navigation hubs, plus all AICW project reports, decks, and scripts.",
  },
  {
    name: "Khan Yusra",
    role: "AI & System Architecture",
    email: "khanyusraakram93@gmail.com",
    github: "https://github.com/yusraakhan",
    focus:
      "Engineered Gemini AI routes, prompt validation, Fuel voice/TTS, Floating Fuel, Study-Safe Schedule, and Vercel deployment, and resolved merges to commit Fuel Chat History and Supabase cloud schema tables.",
  },
  {
    name: "Sheikh Afrin",
    role: "Market Research & Safety",
    email: "afrinsheikh0218@gmail.com",
    github: "https://github.com/Afrin-Sheikh05",
    focus:
      "Researched and compiled the 11 qualitative skill-trend briefs in trends.json, contributed under-18 safety guardrails, set up the initial GitHub repository, and authored team and demo documentation.",
  },
];

export default function TeamPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-10 px-4 py-12 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-10 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/60 px-4 py-1 text-xs font-bold text-[#590907]">
          About DreamFuel
        </span>
        <h1 className="mt-4 font-serif text-3xl font-extrabold text-[#590907] sm:text-5xl">
          Meet the Team
        </h1>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-relaxed text-[#3D312E] sm:text-base">
          This group project gave us the chance to turn our shared ideas into a practical,
          zero-capital studio where talented students can build real ventures safely.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {TEAM.map((member) => (
          <div
            key={member.email}
            className="flex flex-col justify-between rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3 py-1 text-xs font-bold text-[#590907]">
                {member.role}
              </span>
              <h2 className="mt-3 font-serif text-xl font-extrabold text-[#590907]">
                {member.name}
              </h2>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">{member.focus}</p>
            </div>
            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-[#A5A79B]/40 pt-3">
              <a
                href={`mailto:${member.email}`}
                className="text-xs font-bold text-[#590907] underline underline-offset-2"
              >
                {member.email}
              </a>
              <a
                href={member.github}
                target="_blank"
                rel="noreferrer"
                className="text-xs font-bold text-[#2C2220] underline underline-offset-2 hover:text-[#590907]"
              >
                GitHub →
              </a>
            </div>
          </div>
        ))}
      </section>

      <div className="text-center">
        <Link href="/" className="btn-secondary">
          ← Back to Home
        </Link>
      </div>
    </main>
  );
}
