"use client";

import Link from "next/link";
import { useState } from "react";

type SampleRoadmap = {
  id: string;
  tag: string;
  modeHighlight: string;
  title: string;
  persona: string;
  summary: string;
  websiteQuestion: string;
  websiteAnswer: string;
  ideas: string[];
  budgetSteps: string[];
  marketing: string[];
  schedule: string;
  breakEven: string;
};

const SAMPLE_ROADMAPS: SampleRoadmap[] = [
  {
    id: "painting",
    tag: "Art & Painting",
    modeHighlight: "Growth Mode · Prints & Workshops",
    title: "Painting & Fine Art Studio",
    persona: "Skill: Painting & Illustration • Budget: ₹0 – ₹1,500 • 5 hrs/week",
    summary:
      "Turn one original painting into multiple revenue streams—prints, apparel, and local workshops—without unsold canvases piling up.",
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
    modeHighlight: "Weekend Builder · Mini-Shoots",
    title: "Visual Storytelling & Mini-Shoots",
    persona: "Skill: Photography & Editing • Budget: ₹0 – ₹1,000 • 6 hrs/week",
    summary:
      "Keep weekdays free for studies and run focused weekend golden-hour shoots for creators, cafés, and events.",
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
    modeHighlight: "₹0 Budget · Zero Capital Start",
    title: "Youth Sports Clinics & Drill Coaching",
    persona: "Skill: Badminton / Football / Athletics • Budget: ₹0 • 5 hrs/week",
    summary:
      "Start with ₹0 capital by turning your court or field experience into structured weekend coaching and drill guides.",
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

export default function RoadmapsHubPage() {
  const [selectedSample, setSelectedSample] = useState<SampleRoadmap | null>(null);

  return (
    <main className="space-y-10 pb-16 text-[#2C2220]">
      {/* Try Example Roadmaps or Build Your Own */}
      <section className="mx-auto max-w-5xl rounded-3xl border border-[#A5A79B]/70 bg-white px-6 py-12 shadow-sm">
        <div className="mb-8 text-center">
          <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
            Roadmaps
          </span>
          <h1 className="mt-2 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
            Try Example Roadmaps or Build Your Own
          </h1>
          <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
            Explore real hobby-to-business roadmaps across <strong>₹0 Budget</strong>,{" "}
            <strong>Weekend Builder</strong>, and <strong>Growth Mode</strong>—or generate your own custom 8-week plan.
          </p>

          {/* Highlighted Modes Strip */}
          <div className="mt-5 flex flex-wrap justify-center gap-2.5">
            <span className="rounded-full border border-[#590907]/30 bg-[#FAF6F0] px-3.5 py-1 text-xs font-extrabold text-[#590907]">
              💸 ₹0 Budget Friendly
            </span>
            <span className="rounded-full border border-[#590907]/30 bg-[#FAF6F0] px-3.5 py-1 text-xs font-extrabold text-[#590907]">
              🗓️ Weekend Builder (Exam-Safe)
            </span>
            <span className="rounded-full border border-[#590907]/30 bg-[#FAF6F0] px-3.5 py-1 text-xs font-extrabold text-[#590907]">
              🚀 Growth Mode (Scale Streams)
            </span>
          </div>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {SAMPLE_ROADMAPS.map((sample) => (
            <div
              key={sample.id}
              className="flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-5 transition hover:border-[#590907]"
            >
              <div>
                <div className="flex flex-wrap items-center gap-1.5">
                  <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/60 px-3 py-1 text-xs font-bold text-[#590907]">
                    {sample.tag}
                  </span>
                  <span className="inline-block rounded-full bg-[#590907] px-2.5 py-1 text-[10px] font-bold text-[#FAF6F0]">
                    {sample.modeHighlight}
                  </span>
                </div>
                <h2 className="mt-3 font-serif text-lg font-extrabold text-[#590907]">
                  {sample.title}
                </h2>
                <p className="mt-1 text-xs font-semibold text-[#3D312E]">{sample.persona}</p>
                <p className="mt-3 text-sm leading-relaxed text-[#2C2220]">{sample.summary}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSample(sample)}
                className="btn-secondary mt-5 w-full text-sm"
              >
                View Example Roadmap →
              </button>
            </div>
          ))}
        </div>

        <p className="mt-6 text-center text-xs font-semibold text-[#3D312E]">
          Plus custom roadmaps for Candles, Ceramics, Resin, Writing, Gaming, Baking, Music, Crochet, Knitting, Punch Needling &amp; more.
        </p>

        {/* Integrated Build Your Own Roadmap CTA */}
        <div className="mt-8 rounded-2xl bg-[#590907] px-6 py-8 text-center text-[#FAF6F0]">
          <h3 className="font-serif text-2xl font-bold text-[#FAF6F0]">
            Ready to build your own roadmap?
          </h3>
          <p className="mx-auto mt-2 max-w-xl text-sm text-[#E8D2B5]">
            Takes under 2 minutes, adapts to ₹0 or low budgets, and saves right in your studio.
          </p>
          <div className="mt-5 flex flex-wrap justify-center gap-3">
            <Link
              href="/onboarding"
              className="rounded-xl bg-[#E8D2B5] px-6 py-3 text-sm font-extrabold text-[#590907] shadow transition hover:bg-[#FAF6F0]"
            >
              Build My Custom Roadmap →
            </Link>
            <Link
              href="/aptitude"
              className="rounded-xl border border-[#E8D2B5]/70 bg-white/10 px-5 py-3 text-sm font-bold text-[#FAF6F0] transition hover:bg-white/20"
            >
              Take Aptitude Test
            </Link>
          </div>
        </div>
      </section>

      {/* Pop-Up Detailed Example Roadmap Modal */}
      {selectedSample && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-4"
          onClick={() => setSelectedSample(null)}
        >
          <div
            className="max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-[#A5A79B] bg-[#FAF6F0] p-6 shadow-xl sm:p-8"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-start justify-between gap-4 border-b border-[#A5A79B]/60 pb-4">
              <div>
                <span className="rounded-full border border-[#A5A79B] bg-[#E8D2B5]/60 px-3 py-1 text-xs font-bold text-[#590907]">
                  {selectedSample.tag} · {selectedSample.modeHighlight}
                </span>
                <h3 className="mt-2 font-serif text-2xl font-extrabold text-[#590907]">
                  {selectedSample.title}
                </h3>
                <p className="text-xs font-semibold text-[#3D312E]">{selectedSample.persona}</p>
              </div>
              <button
                type="button"
                onClick={() => setSelectedSample(null)}
                className="rounded-lg border border-[#A5A79B] bg-white px-3 py-1.5 text-xs font-bold text-[#2C2220] hover:bg-[#E8D2B5]/40"
              >
                Close ✕
              </button>
            </div>

            <div className="mt-5 rounded-2xl border border-[#A5A79B] bg-[#E8D2B5]/55 p-4">
              <p className="text-xs font-bold uppercase tracking-wider text-[#590907]">
                Prompt Asked on DreamFuel
              </p>
              <p className="mt-1 text-sm font-bold text-[#2C2220]">
                {selectedSample.websiteQuestion}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-[#2C2220]">
                {selectedSample.websiteAnswer}
              </p>
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                  Revenue Streams
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#2C2220]">
                  {selectedSample.ideas.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                  Zero-to-Low Budget Steps
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#2C2220]">
                  {selectedSample.budgetSteps.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                  Marketing Moves
                </p>
                <ul className="mt-2 space-y-2 text-xs leading-relaxed text-[#2C2220]">
                  {selectedSample.marketing.map((item) => (
                    <li key={item}>• {item}</li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4">
                <p className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                  Schedule &amp; Break-Even Math
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#2C2220]">
                  <strong>Weekly Plan:</strong> {selectedSample.schedule}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-[#2C2220]">
                  <strong>Unit Profit:</strong> {selectedSample.breakEven}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t border-[#A5A79B]/60 pt-4">
              <p className="text-xs text-[#3D312E]">
                Full roadmaps include 7 interactive tabs, Fuel AI mentor &amp; downloadable Certificate.
              </p>
              <Link
                href="/onboarding"
                className="rounded-xl bg-[#E8D2B5] px-4 py-2 text-sm font-extrabold text-[#590907] shadow-sm transition hover:bg-[#590907] hover:text-[#FAF6F0]"
              >
                Build My Custom Roadmap →
              </Link>
            </div>
          </div>
        </div>
      )}
    </main>
  );
}
