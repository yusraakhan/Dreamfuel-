"use client";

import Link from "next/link";

export default function StudioHubPage() {
  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm sm:py-10">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-4 py-1 text-xs font-bold text-[#590907]">
          My Studio &amp; Documents
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          Your Saved Work &amp; Official Records
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          Select whether you want to manage your saved roadmaps and XP in My Studio, or open your
          Documents hub.
        </p>
      </section>

      {/* Two Equal Side-by-Side Options */}
      <section className="grid gap-6 md:grid-cols-2">
        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#590907]/30 bg-white p-6 shadow-sm transition hover:border-[#590907]">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8D2B5]/70 text-2xl">
              📊
            </span>
            <h2 className="mt-4 font-serif text-2xl font-extrabold text-[#590907]">
              1. My Studio
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
              View all your saved business roadmaps, track step completion percentages, check your XP
              level and streaks, and jump back into any active plan.
            </p>
          </div>
          <Link href="/dashboard" className="btn-primary mt-6 w-full text-center">
            Open My Studio →
          </Link>
        </div>

        <div className="flex flex-col justify-between rounded-3xl border-2 border-[#590907]/30 bg-white p-6 shadow-sm transition hover:border-[#590907]">
          <div>
            <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#E8D2B5]/70 text-2xl">
              📄
            </span>
            <h2 className="mt-4 font-serif text-2xl font-extrabold text-[#590907]">
              2. Documents
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
              Access your Under-18 Launch Safety Guide &amp; Readiness Checklist, and download or print
              your official DreamFuel Progress Certificate.
            </p>
          </div>
          <Link href="/documents" className="btn-primary mt-6 w-full text-center">
            Open Documents →
          </Link>
        </div>
      </section>
    </main>
  );
}
