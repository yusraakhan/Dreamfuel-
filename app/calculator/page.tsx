"use client";

import BreakEven from "@/components/BreakEven";

export default function CalculatorPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 pb-16 text-[#2C2220]">
      <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Documents · Financial Math
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[#590907]">
          Deterministic ₹ Break-Even Calculator
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#3D312E]">
          All pricing and break-even math runs deterministically in code—never guessed by AI—so you
          know your exact profit per order before you sell.
        </p>
      </div>

      <BreakEven />
    </main>
  );
}
