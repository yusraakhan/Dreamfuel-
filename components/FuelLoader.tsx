"use client";

import { useEffect, useState } from "react";

const QUOTES = [
  "🔥 Small consistent sprints beat overnight hype.",
  "✨ Your first 3 paying customers teach more than 30 lectures.",
  "🚀 Start with ₹0, validate fast, and grow with confidence.",
  "🛡️ Smart founders protect their studies, safety, and peace.",
];

export default function FuelLoader({
  label = "Warming up your DreamFuel workspace...",
}: {
  label?: string;
}) {
  const [quoteIdx, setQuoteIdx] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 2400);
    return () => clearInterval(id);
  }, []);

  return (
    <div className="flex min-h-[60vh] flex-col items-center justify-center px-4 text-center">
      <div className="relative flex items-center justify-center">
        <span className="absolute h-24 w-24 animate-ping rounded-full bg-[#E8D2B5]/60" />
        <img
          src="/fuel.png"
          alt="DreamFuel"
          className="relative h-20 w-20 animate-bounce rounded-3xl border-2 border-[#590907] bg-white object-cover p-1 shadow-lg"
        />
      </div>

      <h2 className="mt-6 font-serif text-xl font-extrabold text-[#590907]">
        DreamFuel
      </h2>
      <p className="mt-1 text-xs font-bold uppercase tracking-wider text-[#3D312E]">
        {label}
      </p>

      <div className="mt-4 max-w-md rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-4 py-3 text-xs font-semibold text-[#590907] shadow-sm">
        {QUOTES[quoteIdx]}
      </div>
    </div>
  );
}