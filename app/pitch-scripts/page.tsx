"use client";

import { useEffect, useState } from "react";

type ScriptDraft = {
  ventureName: string;
  product: string;
  price: string;
  audience: string;
  studyWindow: string;
};

const STORAGE_KEY = "dreamfuel_pitch_scripts_v1";

export default function PitchScriptsPage() {
  const [draft, setDraft] = useState<ScriptDraft>({
    ventureName: "Brush & Bloom Studio",
    product: "custom hand-painted tote bags",
    price: "249",
    audience: "college classmates & local café visitors",
    studyWindow: "weekends only (4–6 hrs/week)",
  });
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (parsed && typeof parsed === "object") setDraft(parsed);
      }
    } catch {}
  }, []);

  function updateField(key: keyof ScriptDraft, value: string) {
    const next = { ...draft, [key]: value };
    setDraft(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  const scripts = [
    {
      id: "first-dm",
      badge: "Customer Outreach",
      title: "First-Customer Instagram / WhatsApp DM",
      text: `Hi! I run ${draft.ventureName} and I create ${draft.product} starting at ₹${draft.price}. Since I make small made-to-order batches for ${draft.audience}, I'm opening 3 trial slots this week with zero advance risk—you only confirm once you see the preview photo. Want me to share two sample designs?`,
    },
    {
      id: "parent-pitch",
      badge: "Under-18 Safety",
      title: "Parent / Guardian Permission Pitch",
      text: `I want to test my hobby (${draft.product}) safely as a small student project called ${draft.ventureName}. I will only work during ${draft.studyWindow} so my classes and exams stay untouched, start with ₹0 upfront stock by taking pre-orders first, and route any approved payments through your UPI with full transparency. Can we try a 2-week test?`,
    },
    {
      id: "elevator",
      badge: "Demo & Stall Pitch",
      title: "30-Second Elevator / Campus Stall Pitch",
      text: `Hi! I'm the founder of ${draft.ventureName}. Most people love ${draft.product} that feel personal, not mass-produced—so I craft custom pieces for ${draft.audience} starting at ₹${draft.price}. Each order is made-to-order on ${draft.studyWindow}, keeping quality high and waste at zero.`,
    },
    {
      id: "referral",
      badge: "Repeat & Referrals",
      title: "Post-Delivery Thank-You & Referral Message",
      text: `Thank you so much for supporting ${draft.ventureName}! Hope you loved your ${draft.product}. If you share a quick 1-line review or tag a friend who might want one too, I'd be super grateful—it helps a student-run studio grow word by word.`,
    },
  ];

  async function copyText(id: string, text: string) {
    try {
      await navigator.clipboard.writeText(text);
      setCopiedId(id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {}
  }

  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-9 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Founder Toolkit · Outreach &amp; Pitches
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          Pitch &amp; DM Script Generator
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          Fill in your venture details once to generate ready-to-send customer DMs, parent-permission pitches, and 30-second stall scripts.
        </p>
      </section>

      <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm">
        <h2 className="font-serif text-xl font-extrabold text-[#590907]">
          Customize Your Details
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <label className="block text-xs font-bold text-[#3D312E]">
            Venture / Studio Name
            <input
              value={draft.ventureName}
              onChange={(e) => updateField("ventureName", e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm text-[#2C2220]"
            />
          </label>
          <label className="block text-xs font-bold text-[#3D312E]">
            Product or Service
            <input
              value={draft.product}
              onChange={(e) => updateField("product", e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm text-[#2C2220]"
            />
          </label>
          <label className="block text-xs font-bold text-[#3D312E]">
            Starting Price (₹)
            <input
              value={draft.price}
              onChange={(e) => updateField("price", e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm text-[#2C2220]"
            />
          </label>
          <label className="block text-xs font-bold text-[#3D312E] sm:col-span-2">
            Target Audience
            <input
              value={draft.audience}
              onChange={(e) => updateField("audience", e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm text-[#2C2220]"
            />
          </label>
          <label className="block text-xs font-bold text-[#3D312E]">
            Study-Safe Schedule
            <input
              value={draft.studyWindow}
              onChange={(e) => updateField("studyWindow", e.target.value)}
              className="mt-1 w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm text-[#2C2220]"
            />
          </label>
        </div>
      </section>

      <section className="grid gap-5 md:grid-cols-2">
        {scripts.map((item) => (
          <div
            key={item.id}
            className="flex flex-col justify-between rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-6 shadow-sm"
          >
            <div>
              <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/60 px-3 py-0.5 text-[11px] font-bold text-[#590907]">
                {item.badge}
              </span>
              <h3 className="mt-2 font-serif text-lg font-extrabold text-[#590907]">
                {item.title}
              </h3>
              <p className="mt-3 rounded-2xl border border-[#A5A79B]/50 bg-white p-4 text-sm leading-relaxed text-[#2C2220]">
                {item.text}
              </p>
            </div>
            <button
              type="button"
              onClick={() => copyText(item.id, item.text)}
              className="btn-secondary mt-4 w-full text-xs"
            >
              {copiedId === item.id ? "Copied to Clipboard ✓" : "Copy Script"}
            </button>
          </div>
        ))}
      </section>
    </main>
  );
}
