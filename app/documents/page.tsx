"use client";

import Link from "next/link";

export default function DocumentsHubPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm sm:py-10">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-4 py-1 text-xs font-bold text-[#590907]">
          Document Hub
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          Safety Guidelines, Certificates &amp; Stories
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          Your essential student-founder records, youth safety guardrails, printable proof of
          progress, and inspiring case studies.
        </p>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        <div className="flex flex-col justify-between rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm transition hover:border-[#590907]">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8D2B5]/70 text-2xl">
              🛡️
            </span>
            <h2 className="mt-4 font-serif text-xl font-extrabold text-[#590907]">
              Launch Safety Guide
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
              Clear Do&apos;s and Don&apos;ts for under-18 founders covering parent-supervised
              payments, privacy, and food/local rules, plus your interactive checklist.
            </p>
          </div>
          <Link href="/safety" className="btn-primary mt-6 w-full text-center">
            Open Safety Guide →
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm transition hover:border-[#590907]">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8D2B5]/70 text-2xl">
              🎓
            </span>
            <h2 className="mt-4 font-serif text-xl font-extrabold text-[#590907]">
              Progress Certificate
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
              Generate and download your printable PDF Certificate of Progress for completing
              milestones in your entrepreneurship roadmap.
            </p>
          </div>
          <Link href="/certificate" className="btn-primary mt-6 w-full text-center">
            View Certificate →
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm transition hover:border-[#590907]">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8D2B5]/70 text-2xl">
              🌟
            </span>
            <h2 className="mt-4 font-serif text-xl font-extrabold text-[#590907]">
              Success Stories
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
              Explore realistic student-founder case studies showing how hobbies turn into ₹0-budget
              micro-ventures with real unit-profit math.
            </p>
          </div>
          <Link href="/stories" className="btn-primary mt-6 w-full text-center">
            Read Success Stories →
          </Link>
        </div>
      </section>
    </main>
  );
}
