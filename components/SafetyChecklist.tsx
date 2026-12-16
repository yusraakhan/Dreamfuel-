"use client";

import { useEffect, useState } from "react";

type SafetyItem = {
  id: string;
  category: string;
  label: string;
  detail: string;
};

const STORAGE_KEY = "dreamfuel_safety_checklist_v1";

const SAFETY_ITEMS: SafetyItem[] = [
  {
    id: "parent_approval",
    category: "Guardian & Legal",
    label: "Parent or guardian aware of my venture",
    detail: "Shared my idea, pricing, and weekly hours with a parent or trusted guardian.",
  },
  {
    id: "safe_payment",
    category: "Payments",
    label: "Guardian-approved payment method",
    detail: "Using a parent/guardian's approved UPI/bank account instead of personal risky links.",
  },
  {
    id: "no_otp_scam",
    category: "Payments",
    label: "Zero-scam payment hygiene",
    detail: "Never share OTPs, UPI PINs, or scan QR codes to 'receive' money.",
  },
  {
    id: "privacy_address",
    category: "Privacy",
    label: "Home address & personal phone kept private",
    detail: "Taking orders via Google Forms or a dedicated business channel without posting home details.",
  },
  {
    id: "safe_handoff",
    category: "Delivery",
    label: "Public or accompanied order handoffs",
    detail: "Delivering at school/college campus, public spots, or via courier—never meeting strangers alone.",
  },
  {
    id: "zero_capital_test",
    category: "Budget",
    label: "Pre-order / ₹0 validation first",
    detail: "Validating demand before spending money on bulk materials or packaging.",
  },
  {
    id: "study_balance",
    category: "Wellbeing",
    label: "Exam & study hours protected",
    detail: "Keeping venture hours within a balanced weekly schedule without skipping classes.",
  },
];

export default function SafetyChecklist() {
  const [checked, setChecked] = useState<string[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setChecked(parsed.filter((item) => typeof item === "string"));
        }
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

  function resetAll() {
    setChecked([]);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify([]));
    } catch {}
  }

  const percent = Math.round((checked.length / SAFETY_ITEMS.length) * 100);

  return (
    <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A5A79B]/50 pb-4">
        <div>
          <span className="text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
            Pre-Launch Verification
          </span>
          <h2 className="font-serif text-xl font-extrabold text-[#590907]">
            Under-18 Launch Safety Checklist
          </h2>
          <p className="mt-1 text-xs text-[#3D312E]">
            Check off each guardrail before taking your first public orders.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-4 py-2 text-right">
            <p className="text-[11px] font-bold text-[#3D312E]">Readiness</p>
            <p className="text-sm font-extrabold text-[#590907]">
              {checked.length} / {SAFETY_ITEMS.length} ({percent}%)
            </p>
          </div>
          {checked.length > 0 && (
            <button
              type="button"
              onClick={resetAll}
              className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-xs font-bold text-[#3D312E] hover:border-[#590907] hover:text-[#590907]"
            >
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Progress Bar */}
      <div className="mt-4 h-2.5 w-full overflow-hidden rounded-full bg-[#FAF6F0]">
        <div
          className="h-full rounded-full bg-[#590907] transition-all duration-300"
          style={{ width: `${percent}%` }}
        />
      </div>

      <div className="mt-5 space-y-3">
        {SAFETY_ITEMS.map((item) => {
          const isDone = checked.includes(item.id);
          return (
            <label
              key={item.id}
              className={`flex cursor-pointer items-start gap-3.5 rounded-2xl border p-4 transition ${
                isDone
                  ? "border-[#590907] bg-[#E8D2B5]/35"
                  : "border-[#A5A79B]/60 bg-[#FAF6F0] hover:border-[#590907]"
              }`}
            >
              <input
                type="checkbox"
                checked={isDone}
                onChange={() => toggleItem(item.id)}
                className="mt-1 h-4 w-4 accent-[#590907]"
              />
              <div className="flex-1">
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-md bg-[#E8D2B5]/70 px-2 py-0.5 text-[10px] font-extrabold uppercase tracking-wider text-[#590907]">
                    {item.category}
                  </span>
                  <span
                    className={`text-sm font-extrabold ${
                      isDone ? "text-[#590907] line-through opacity-80" : "text-[#2C2220]"
                    }`}
                  >
                    {item.label}
                  </span>
                </div>
                <p className="mt-1 text-xs leading-relaxed text-[#3D312E]">{item.detail}</p>
              </div>
            </label>
          );
        })}
      </div>
    </section>
  );
}
