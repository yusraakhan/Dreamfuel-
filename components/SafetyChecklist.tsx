"use client";

import { useEffect, useState } from "react";

type SafetyItem = {
  id: string;
  emoji: string;
  title: string;
  desc: string;
  tag: string;
};

const STORAGE_KEY = "dreamfuel_safety_checklist_v1";

const SAFETY_ITEMS: SafetyItem[] = [
  {
    id: "upi",
    emoji: "💳",
    title: "Guardian-Approved UPI & Payments",
    desc: "Receive payments through a parent or guardian's approved UPI/bank account. Never share OTPs, PINs, or scan unknown QR codes to 'receive' money.",
    tag: "Money Safety",
  },
  {
    id: "privacy",
    emoji: "🔒",
    title: "Privacy Shield on Bios & Flyers",
    desc: "Keep your home address, private phone number, and daily school/college timings off Instagram bios, WhatsApp catalogs, and public posters.",
    tag: "Digital Privacy",
  },
  {
    id: "delivery",
    emoji: "🤝",
    title: "Safe Pickup & Handover",
    desc: "Hand over orders only at trusted campus/public spots with a friend or guardian, or use verified local delivery partners.",
    tag: "Physical Safety",
  },
  {
    id: "fssai",
    emoji: "🧁",
    title: "Hygiene & FSSAI Check (Food / Baking)",
    desc: "If selling homemade food or bakes, maintain clean prep, clearly list allergens (nuts, dairy), and review basic FSSAI registration rules before scaling.",
    tag: "Food & Legal",
  },
  {
    id: "terms",
    emoji: "🧾",
    title: "Clear Pricing & Order Confirmation",
    desc: "Confirm total price, delivery charges, and advance/cancellation terms politely in chat before starting any custom order.",
    tag: "Smart Business",
  },
];

export default function SafetyChecklist() {
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setChecked(parsed);
      }
    } catch {}
  }, []);

  function toggleItem(id: string) {
    const next = checked.includes(id)
      ? checked.filter((item) => item !== id)
      : [...checked, id];
    setChecked(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  const total = SAFETY_ITEMS.length;
  const doneCount = checked.length;
  const pct = Math.round((doneCount / total) * 100);
  const allReady = doneCount === total;

  return (
    <section className="rounded-3xl border-2 border-[#590907]/20 bg-white p-5 shadow-sm sm:p-6">
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full bg-[#E8D2B5]/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
            🛡️ Youth-First Guardrails
          </span>
          <h2 className="mt-1.5 font-serif text-xl font-extrabold text-[#590907]">
            ✨ Under-18 Launch Safety Checklist
          </h2>
          <p className="text-xs text-[#3D312E]">
            Complete these 5 quick safety checks before taking your first public order.
          </p>
        </div>

        <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-4 py-2.5 text-left sm:text-right">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#3D312E]">
            Safety Readiness
          </p>
          <p className="text-base font-extrabold text-[#590907]">
            {allReady ? "Launch-Safe Verified 🛡️✨" : `${doneCount} / ${total} Checked`}
          </p>
          <div className="mt-1.5 h-2 w-40 overflow-hidden rounded-full bg-[#E8D2B5]/60">
            <div
              className="h-full rounded-full bg-[#590907] transition-all duration-300"
              style={{ width: `${pct}%` }}
            />
          </div>
        </div>
      </div>

      <div className="mt-5 space-y-2.5">
        {SAFETY_ITEMS.map((item) => {
          const isDone = checked.includes(item.id);
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => toggleItem(item.id)}
              className={`flex w-full items-start gap-3.5 rounded-2xl border p-4 text-left transition ${
                isDone
                  ? "border-[#590907]/40 bg-[#E8D2B5]/35 shadow-sm"
                  : "border-[#A5A79B]/60 bg-[#FAF6F0]/70 hover:border-[#590907]/40 hover:bg-[#FAF6F0]"
              }`}
            >
              <span
                className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-lg border text-xs font-extrabold transition ${
                  isDone
                    ? "border-[#590907] bg-[#590907] text-[#FAF6F0]"
                    : "border-[#A5A79B] bg-white text-transparent"
                }`}
              >
                ✓
              </span>

              <div className="flex-1">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <p
                    className={`text-sm font-extrabold ${
                      isDone ? "text-[#590907] line-through opacity-85" : "text-[#2C2220]"
                    }`}
                  >
                    {item.emoji} {item.title}
                  </p>
                  <span className="rounded-full border border-[#A5A79B]/50 bg-white px-2.5 py-0.5 text-[10px] font-bold uppercase tracking-wide text-[#590907]">
                    {item.tag}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3D312E]">
                  {item.desc}
                </p>
              </div>
            </button>
          );
        })}
      </div>
    </section>
  );
}