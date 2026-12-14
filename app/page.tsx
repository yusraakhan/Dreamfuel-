"use client";

import Link from "next/link";
import { useState } from "react";

type VibeKey = "zero" | "weekend" | "growth";

const VIBES: Record<
  VibeKey,
  {
    label: string;
    badge: string;
    budget: string;
    hours: string;
    idea: string;
    pitch: string;
    tools: string[];
    milestone: string;
  }
> = {
  zero: {
    label: "₹0 Budget",
    badge: "Zero capital, skill-first",
    budget: "₹0",
    hours: "4 hrs / week",
    idea: "Digital Art Prints, Custom Commissions & Study Templates",
    pitch:
      "Start with what you already own. Share process reels on social media, take pre-orders via Google Forms, and deliver digital files or made-to-order pieces with zero upfront stock.",
    tools: ["Canva (Free)", "Instagram Reels", "Google Forms", "WhatsApp Business"],
    milestone: "Validate your first 3 paying orders before spending a single rupee.",
  },
  weekend: {
    label: "Weekend Builder",
    badge: "Balanced with classes & work",
    budget: "₹500 – ₹2,000",
    hours: "6 hrs / week",
    idea: "Local Photography Mini-Shoots or Craft Pop-Up Drops",
    pitch:
      "Keep weekdays completely free for studies or work. Run focused 2-hour weekend shoots, custom resin/candle batches, or neighbourhood workshops with clear booking slots.",
    tools: ["Phone / Entry Camera", "Lightroom Mobile", "Local Pop-Up Stalls", "Break-Even Calculator"],
    milestone: "Book 2 weekend clients without touching your weekday schedule.",
  },
  growth: {
    label: "Growth Mode",
    badge: "Ready to scale a micro-brand",
    budget: "₹2,000 – ₹5,000+",
    hours: "10 hrs / week",
    idea: "Merchandise Prints (T-Shirts & Totes) + Community Workshops",
    pitch:
      "Turn one winning design or skill into multiple income streams—print artwork onto apparel, host paid beginner workshops nearby, and track unit profit with real break-even math.",
    tools: ["Print-on-Demand / Local Printer", "Workshop Kits", "Fuel AI Mentor", "XP Progress Tracker"],
    milestone: "Know your exact profit per unit and expand into repeat referrals.",
  },
};

type SampleRoadmap = {
  id: string;
  tag: string;
  title: string;
  persona: string;
  summary: string;
  websiteQuestion: string;
  websiteAnswer: string;
  ideas: string[];
  budgetSteps: string[];
  schedule: string;
  marketing: string[];
  breakEven: string;
};

const SAMPLE_ROADMAPS: SampleRoadmap[] = [
  {
    id: "painting",
    tag: "Art & Painting",
    title: "Painting & Fine Art Studio",
    persona: "Skill: Painting & Illustration • Budget: ₹0 – ₹1,500 • 5 hrs/week",
    summary:
      "Turn one original painting into multiple revenue streams—without letting unsold canvases pile up.",
    websiteQuestion: "“I love art and painting. How can I turn my paintings into a real business?”",
    websiteAnswer:
      "Don't rely on selling each painting only once. Build a social media art account, exhibit locally, sell prints of the same artwork multiple times, print designs on t-shirts and dresses, and host nearby workshops.",
    ideas: [
      "Sell one original painting multiple times by scanning it into high-quality art prints and postcards.",
      "Print your signature artwork onto t-shirts, dresses, tote bags, and bookmarks via made-to-order printing.",
      "Host 2-hour beginner painting or tote-painting workshops at nearby cafés, libraries, or community halls.",
    ],
    budgetSteps: [
      "₹0 Start: Create a dedicated social media art account and post time-lapse painting reels.",
      "Low-Cost Printing: Collect pre-orders first, then print art prints or apparel at a local print shop.",
      "Exhibitions: Split a small weekend art stall or exhibition table with 1–2 fellow artists to cut costs.",
    ],
    schedule:
      "Tue & Thu (45 min): Paint & film short process clips • Sat (2 hrs): Pack prints or run a local workshop.",
    marketing: [
      "Post 'Before vs. Final Stroke' reels and story polls asking followers which painting should become a t-shirt print.",
      "Partner with local cafés to display 3 framed prints with a QR code linking to your order form.",
    ],
    breakEven:
      "Art print cost ₹45, sell at ₹199 → ₹154 profit per print. 10 prints sold = ₹1,540 profit from one painting.",
  },
  {
    id: "photography",
    tag: "Photography",
    title: "Visual Storytelling & Mini-Shoots",
    persona: "Skill: Photography & Editing • Budget: ₹0 – ₹1,000 • 6 hrs/week",
    summary:
      "Start with your smartphone or entry camera by offering focused shoots for creators, cafés, and events.",
    websiteQuestion: "“I love photography, but I don't own expensive studio gear. Where do I start?”",
    websiteAnswer:
      "Clients pay for framing, lighting, and storytelling—not camera price tags. Start with natural-light golden hour portraits, local café product shoots, and custom Lightroom preset packs.",
    ideas: [
      "30-minute golden-hour portrait & graduation mini-shoots for students and families.",
      "Monthly content photo packs for local bakeries, candle makers, and boutique clothing pages.",
      "Sell curated mobile photo-editing presets and framed city-life photo prints.",
    ],
    budgetSteps: [
      "₹0 Start: Shoot 2 free portfolio sessions for friends or a local café in exchange for tagged credits.",
      "Free Editing: Use Lightroom Mobile / Snapseed and deliver galleries via Google Drive.",
    ],
    schedule:
      "Sat & Sun mornings (3 hrs): Golden-hour shoots • Wed evening (1.5 hrs): Color grading & delivery.",
    marketing: [
      "Share side-by-side 'Raw vs. Edited' carousels on Instagram and local community groups.",
      "Offer a referral discount when a client tags 2 friends.",
    ],
    breakEven:
      "Travel & prop cost ₹100 per shoot, charge ₹799 per mini-session → ₹699 net profit from session one.",
  },
  {
    id: "sports",
    tag: "Sports & Fitness",
    title: "Youth Sports Clinics & Drill Coaching",
    persona: "Skill: Badminton / Football / Athletics • Budget: ₹0 • 5 hrs/week",
    summary:
      "Transform your court or field experience into structured weekend coaching, drill guides, and local events.",
    websiteQuestion: "“I'm passionate about sports. How do I build something beyond just playing?”",
    websiteAnswer:
      "Combine on-ground weekend coaching for beginners with digital training breakdowns, custom team gear curation, and neighbourhood mini-tournaments.",
    ideas: [
      "Weekend beginner fundamentals clinics (footwork, stamina, warm-up drills) in local society courts or parks.",
      "Short-form drill & form-correction video series paired with downloadable 4-week fitness trackers.",
      "Organize low-entry weekend knockouts or coordinate custom printed jerseys for college/club teams.",
    ],
    budgetSteps: [
      "₹0 Start: Use existing society/public courts and your own sports equipment for trial sessions.",
      "Pre-Paid Registration: Collect tournament or clinic fees via Google Forms + guardian-approved UPI before booking extra gear.",
    ],
    schedule:
      "Sat & Sun (6:30–8:30 AM): On-court coaching • Thu evening (1 hr): Plan drills & post tips.",
    marketing: [
      "Share 30-second 'Fix This Common Mistake' clips and invite parents/players to a free Sunday trial drill.",
      "Use word-of-mouth in school, college, and housing-society WhatsApp groups.",
    ],
    breakEven:
      "Zero fixed cost using existing courts; 6 students at ₹400/month = ₹2,400/month with near-100% margin.",
  },
];

export default function HomePage() {
  const [vibe, setVibe] = useState<VibeKey>("zero");
  const [selectedSample, setSelectedSample] = useState<SampleRoadmap | null>(null);

  const activeVibe = VIBES[vibe];

  return (
    <main className="space-y-12 pb-16">
      {/* Hero Section */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 text-center shadow-sm sm:py-16">
        <span className="inline-block rounded-full border border-[var(--sage)] bg-[var(--sage-light)] px-4 py-1.5 text-xs font-semibold tracking-wide text-[var(--sage-dark)]">
          Passion-to-Venture Studio
        </span>

        <h1 className="mt-6 font-serif text-4xl font-extrabold tracking-tight text-[var(--maroon)] sm:text-6xl">
          Fuel Your Inner Spark.
        </h1>

        <p className="mx-auto mt-3 max-w-2xl text-xl font-bold text-[var(--foreground)] sm:text-3xl">
          Turn what you love into real independence.
        </p>

        <p className="mx-auto mt-4 max-w-xl text-base leading-relaxed text-[var(--grey-warm)] sm:text-lg">
          Get a custom, low-risk blueprint tailored to your skills, budget, and schedule.
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <Link href="/onboarding" className="btn-primary">
            Build My Roadmap
          </Link>
          <Link href="/aptitude" className="btn-secondary">
            Take Aptitude Test
          </Link>
          <a href="#starting-modes" className="btn-secondary">
            Explore Starting Modes
          </a>
        </div>
      </section>

      {/* NEW: Explore All Dreamfuel Tools (Added cleanly without removing Humaira's sections) */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-[var(--border)] bg-white px-6 py-10 shadow-sm">
        <div className="mb-6 text-center">
          <span className="inline-block rounded-full border border-[var(--sage)] bg-[var(--sage-light)] px-3.5 py-1 text-xs font-bold text-[var(--sage-dark)]">
            Complete Growth Ecosystem
          </span>
          <h2 className="mt-2 font-serif text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
            Start Where You Are Today
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          <Link
            href="/aptitude"
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--maroon)] hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sage-light)] text-lg">
                🧭
              </span>
              <h3 className="mt-3 font-serif text-lg font-extrabold text-[var(--maroon)]">
                Skill Discovery Test
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]">
                Not sure what suits you? Take a 2-minute psychometric quiz to uncover your strengths and auto-fill your roadmap.
              </p>
            </div>
            <span className="mt-4 text-xs font-extrabold text-[var(--maroon)] group-hover:underline">
              Discover My Strengths →
            </span>
          </Link>

          <Link
            href="/onboarding"
            className="group flex flex-col justify-between rounded-2xl border-2 border-[var(--maroon)] bg-[var(--maroon)] p-5 text-[var(--surface)] shadow-sm transition hover:opacity-95"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-white/15 text-lg">
                🚀
              </span>
              <h3 className="mt-3 font-serif text-lg font-extrabold">
                AI Roadmap Builder
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--surface-alt)]">
                Build a custom 8-week business plan in English, Hinglish, Hindi, or Urdu—starting from ₹0 budget.
              </p>
            </div>
            <span className="mt-4 text-xs font-extrabold text-[#E8D2B5] group-hover:underline">
              Build My Roadmap →
            </span>
          </Link>

          <Link
            href="/fun"
            className="group flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--maroon)] hover:shadow-md"
          >
            <div>
              <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[var(--sage-light)] text-lg">
                🎬
              </span>
              <h3 className="mt-3 font-serif text-lg font-extrabold text-[var(--maroon)]">
                Skill Lab (No Business Needed)
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[var(--foreground)]">
                Browse 5 vaults of ₹0 high-ROI hobbies or fix communication &amp; confidence gaps using curated movies and books.
              </p>
            </div>
            <span className="mt-4 text-xs font-extrabold text-[var(--maroon)] group-hover:underline">
              Explore Skill Lab →
            </span>
          </Link>
        </div>
      </section>

      {/* Choose Your Starting Mode */}
      <section
        id="starting-modes"
        className="mx-auto max-w-5xl rounded-3xl border border-[var(--border)] bg-white px-6 py-12 shadow-sm"
      >
        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
            Choose Your Starting Mode
          </h2>
          <p className="mt-2 text-[var(--grey-warm)]">
            Select a mode to preview how your blueprint adapts.
          </p>
        </div>

        <div className="flex flex-wrap justify-center gap-3">
          {(Object.keys(VIBES) as VibeKey[]).map((key) => {
            const isSelected = vibe === key;
            return (
              <button
                key={key}
                type="button"
                onClick={() => setVibe(key)}
                className={`rounded-xl px-5 py-3 text-sm font-semibold transition ${
                  isSelected
                    ? "bg-[var(--maroon)] text-white shadow-sm"
                    : "border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:border-[var(--maroon)]"
                }`}
              >
                {VIBES[key].label}
              </button>
            );
          })}
        </div>

        <div className="card mt-8">
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-[var(--border)] pb-6">
            <div>
              <span className="rounded-md bg-[var(--sage-light)] px-2.5 py-1 text-xs font-semibold text-[var(--sage-dark)]">
                {activeVibe.badge}
              </span>
              <h3 className="mt-3 font-serif text-2xl font-bold text-[var(--foreground)]">
                {activeVibe.idea}
              </h3>
            </div>

            <div className="flex gap-3 text-sm">
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2">
                <p className="text-xs text-[var(--grey-warm)]">Budget</p>
                <p className="font-semibold text-[var(--foreground)]">{activeVibe.budget}</p>
              </div>
              <div className="rounded-xl border border-[var(--border)] bg-[var(--surface-alt)] px-4 py-2">
                <p className="text-xs text-[var(--grey-warm)]">Time</p>
                <p className="font-semibold text-[var(--foreground)]">{activeVibe.hours}</p>
              </div>
            </div>
          </div>

          <p className="mt-6 leading-relaxed text-[var(--foreground)]">{activeVibe.pitch}</p>

          <div className="mt-6">
            <p className="text-xs font-semibold uppercase tracking-wider text-[var(--grey-warm)]">
              Starter Stack
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {activeVibe.tools.map((tool) => (
                <span
                  key={tool}
                  className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] px-3 py-1.5 text-xs font-medium text-[var(--foreground)]"
                >
                  {tool}
                </span>
              ))}
            </div>
          </div>

          <div className="mt-6 rounded-xl border border-[var(--sage)] bg-[var(--sage-light)] p-4 text-sm text-[var(--sage-dark)]">
            <span className="font-semibold text-[var(--maroon)]">First Milestone: </span>
            {activeVibe.milestone}
          </div>
        </div>
      </section>

      {/* The Problem & The Dreamfuel Solution */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-[var(--border)] bg-[var(--surface)] px-6 py-12 shadow-sm">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
            The Problem &amp; The Dreamfuel Solution
          </h2>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-[var(--border)] bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--maroon)]">
              The Problem
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--foreground)]">
              <li>Creative skills like art, photography, writing, and sports are often dismissed as distractions.</li>
              <li>Generic business advice assumes high starting capital and ignores school or exam schedules.</li>
              <li>Unstructured chatbots invent statistics and miss under-18 payment safety rules.</li>
            </ul>
          </div>

          <div className="rounded-2xl border border-[var(--sage)] bg-white p-6">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[var(--sage-dark)]">
              The Dreamfuel Solution
            </h3>
            <ul className="mt-3 list-disc space-y-2 pl-5 text-sm leading-relaxed text-[var(--foreground)]">
              <li>Turns real hobbies into a structured <strong>7-tab blueprint</strong> starting at <strong>₹0</strong>.</li>
              <li>Adapts around busy exam weeks with <strong>Weekly Check-Ins</strong> and realistic time blocks.</li>
              <li>Grounded in curated trend notes, deterministic <strong>₹ break-even math</strong>, and <strong>Fuel AI Mentor</strong>.</li>
            </ul>
          </div>
        </div>
      </section>

      {/* 3 Sample Roadmaps with Pop-Up Detail Modal */}
      <section id="samples" className="mx-auto max-w-5xl rounded-3xl border border-[var(--border)] bg-white px-6 py-12 shadow-sm">
        <div className="mb-8 text-center">
          <h2 className="font-serif text-2xl font-bold text-[var(--foreground)] sm:text-3xl">
            Real Hobby-to-Business Blueprints
          </h2>
          <p className="mt-2 text-[var(--grey-warm)]">
            Click any card to open its full detailed roadmap.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SAMPLE_ROADMAPS.map((sample) => (
            <div
              key={sample.id}
              className="flex flex-col justify-between rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 transition hover:border-[var(--maroon)]"
            >
              <div>
                <span className="inline-block rounded-full border border-[var(--sage)] bg-[var(--sage-light)] px-3 py-1 text-xs font-bold text-[var(--sage-dark)]">
                  {sample.tag}
                </span>
                <h3 className="mt-3 font-serif text-lg font-extrabold text-[var(--maroon)]">
                  {sample.title}
                </h3>
                <p className="mt-1 text-xs font-semibold text-[var(--grey-warm)]">{sample.persona}</p>
                <p className="mt-3 text-sm leading-relaxed text-[var(--foreground)]">{sample.summary}</p>
              </div>

              <button
                type="button"
                onClick={() => setSelectedSample(sample)}
                className="btn-secondary mt-5 w-full text-sm"
              >
                View Detailed Roadmap →
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs font-semibold text-[var(--grey-warm)]">
          Plus custom roadmaps for Candles, Ceramics, Resin, Writing, Gaming, Baking, Music, Crochet, Knitting, Punch Needling &amp; more.
        </p>
      </section>

      {/* Bottom CTA + Meet the Developers */}
      <section className="mx-auto max-w-5xl rounded-3xl bg-[var(--maroon)] px-6 py-10 text-center text-[var(--surface)] shadow-sm">
        <h2 className="font-serif text-2xl font-bold sm:text-3xl">
          Ready to build your own blueprint?
        </h2>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[var(--surface-alt)]">
          Takes under 2 minutes and saves right in your browser.
        </p>
        <div className="mt-6 flex flex-wrap justify-center gap-4">
          <Link
            href="/onboarding"
            className="rounded-xl bg-[var(--surface)] px-6 py-3 text-sm font-bold text-[var(--maroon)] transition hover:bg-[var(--surface-alt)]"
          >
            Start Onboarding →
          </Link>
          <Link
            href="/team"
            className="rounded-xl border border-[var(--surface)]/50 px-5 py-3 text-sm font-semibold text-[var(--surface)] transition hover:bg-white/10"
          >
            Meet the Developers
          </Link>
        </div>
      </section>

      {/* Pop-Up Detailed Roadmap Modal */}
      {selectedSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setSelectedSample(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[var(--border)] bg-[var(--surface)] p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
              <div>
                <span className="rounded-full border border-[var(--sage)] bg-[var(--sage-light)] px-3 py-1 text-xs font-bold text-[var(--sage-dark)]">
                  {selectedSample.tag} · Detailed Sample
                </span>
                <h3 className="mt-2 font-serif text-2xl font-extrabold text-[var(--maroon)]">
                  {selectedSample.title}
                </h3>
                <p className="text-xs font-semibold text-[var(--grey-warm)]">{selectedSample.persona}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSample(null)}
                className="rounded-lg border border-[var(--border)] bg-white px-3 py-1.5 text-xs font-bold text-[var(--foreground)] hover:bg-[var(--surface-alt)]"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-[var(--sage)] bg-[var(--sage-light)] p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[var(--maroon)]">
                Prompt Asked on Dreamfuel
              </p>
              <p className="mt-1 text-sm font-bold text-[var(--foreground)]">
                {selectedSample.websiteQuestion}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[var(--sage-dark)]">
                {selectedSample.websiteAnswer}
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--maroon)]">
                  Revenue Streams
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--foreground)]">
                  {selectedSample.ideas.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--maroon)]">
                  Zero-to-Low Budget Steps
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--foreground)]">
                  {selectedSample.budgetSteps.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--maroon)]">
                  Marketing Moves
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[var(--foreground)]">
                  {selectedSample.marketing.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[var(--border)] bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[var(--maroon)]">
                  Schedule &amp; Break-Even Math
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]">
                  <strong>Weekly Plan:</strong> {selectedSample.schedule}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[var(--foreground)]">
                  <strong>Unit Profit:</strong> {selectedSample.breakEven}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
              <p className="text-xs text-[var(--grey-warm)]">
                Full roadmaps include 7 interactive tabs, Fuel AI mentor &amp; downloadable Certificate.
              </p>
              <Link href="/onboarding" className="btn-primary text-sm">
                Build My Custom Roadmap →
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}