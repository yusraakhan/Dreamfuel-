"use client";

import { useState } from "react";

/** Deterministic break-even + 3-Tier Micro-Offer Pricer (all math runs in code, never guessed by AI). */
export default function BreakEven() {
  const [fixedCost, setFixedCost] = useState(500);
  const [unitCost, setUnitCost] = useState(60);
  const [sellPrice, setSellPrice] = useState(199);

  const profitPerUnit = sellPrice - unitCost;
  const minSafePrice = Math.ceil(unitCost * 1.6 + 20);
  const breakEvenUnits =
    profitPerUnit > 0 ? Math.ceil(fixedCost / profitPerUnit) : null;

  // 3-Tier Micro-Offer Ladder anchored above the safe profit floor
  const starterPrice = Math.max(sellPrice, minSafePrice);
  const customPrice = Math.round(starterPrice * 1.45);
  const bundlePrice = Math.round(starterPrice * 2.4);

  return (
    <div className="space-y-6">
      <div className="card space-y-5 border-[var(--border)] bg-white">
        <div>
          <h3 className="font-serif text-xl font-extrabold text-[#590907]">
            Deterministic Break-Even &amp; 3-Tier Micro-Offer Pricer
          </h3>
          <p className="mt-1 text-sm text-[#3D312E]">
            All math runs in code so you never underprice your time or materials.
          </p>
        </div>

        <div className="grid gap-4 sm:grid-cols-3">
          <div>
            <label className="label" htmlFor="fixedCost">
              One-Time Setup Cost (₹)
            </label>
            <input
              id="fixedCost"
              type="number"
              min={0}
              className="input"
              value={fixedCost}
              onChange={(e) => setFixedCost(Math.max(0, Number(e.target.value)))}
            />
          </div>
          <div>
            <label className="label" htmlFor="unitCost">
              Cost Per Item / Order (₹)
            </label>
            <input
              id="unitCost"
              type="number"
              min={0}
              className="input"
              value={unitCost}
              onChange={(e) => setUnitCost(Math.max(0, Number(e.target.value)))}
            />
          </div>
          <div>
            <label className="label" htmlFor="sellPrice">
              Your Selling Price (₹)
            </label>
            <input
              id="sellPrice"
              type="number"
              min={1}
              className="input"
              value={sellPrice}
              onChange={(e) => setSellPrice(Math.max(0, Number(e.target.value)))}
            />
          </div>
        </div>

        {/* Break-Even Summary */}
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-4">
            <p className="text-xs font-bold uppercase text-[#3D312E]">Profit Per Sale</p>
            <p
              className={`mt-1 text-2xl font-extrabold ${
                profitPerUnit > 0 ? "text-[#590907]" : "text-red-700"
              }`}
            >
              ₹{profitPerUnit}
            </p>
          </div>
          <div className="rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-4">
            <p className="text-xs font-bold uppercase text-[#3D312E]">Break-Even Sales</p>
            <p className="mt-1 text-2xl font-extrabold text-[#590907]">
              {breakEvenUnits !== null ? `${breakEvenUnits} orders` : "Loss per unit"}
            </p>
          </div>
          <div className="rounded-2xl border border-[#A5A79B] bg-[#E8D2B5]/55 p-4">
            <p className="text-xs font-bold uppercase text-[#590907]">Safe Price Floor</p>
            <p className="mt-1 text-2xl font-extrabold text-[#590907]">₹{minSafePrice}+</p>
          </div>
        </div>

        {sellPrice < minSafePrice && (
          <div className="rounded-xl border border-amber-300 bg-amber-50 p-3 text-xs font-bold text-amber-900">
            ⚠️ Your current price (₹{sellPrice}) is below the safe profit floor (₹{minSafePrice}). Raise
            it to cover your time and packaging.
          </div>
        )}
      </div>

      {/* 3-Tier Micro-Offer Ladder */}
      <div className="card space-y-4 border-[var(--border)] bg-[#FAF6F0]">
        <div>
          <h4 className="font-serif text-lg font-extrabold text-[#590907]">
            Suggested 3-Tier Micro-Offer Ladder
          </h4>
          <p className="text-xs text-[#3D312E]">
            Give buyers 3 clear choices so most customers pick the middle Custom tier.
          </p>
        </div>
        <div className="grid gap-4 sm:grid-cols-3">
          <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4">
            <span className="rounded-full bg-[#E8D2B5]/60 px-2.5 py-0.5 text-[11px] font-extrabold text-[#590907]">
              Tier 1 · Starter
            </span>
            <p className="mt-2 text-2xl font-extrabold text-[#590907]">₹{starterPrice}</p>
            <p className="mt-1 text-xs text-[#2C2220]">
              Basic single item or digital starter. Profit: ₹{starterPrice - unitCost}.
            </p>
          </div>
          <div className="rounded-2xl border-2 border-[#590907] bg-white p-4 shadow-sm">
            <span className="rounded-full bg-[#590907] px-2.5 py-0.5 text-[11px] font-extrabold text-[#FAF6F0]">
              Tier 2 · Custom (Best Seller)
            </span>
            <p className="mt-2 text-2xl font-extrabold text-[#590907]">₹{customPrice}</p>
            <p className="mt-1 text-xs text-[#2C2220]">
              Personalized name, color, or express delivery. Profit: ₹{customPrice - unitCost}.
            </p>
          </div>
          <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4">
            <span className="rounded-full bg-[#E8D2B5]/60 px-2.5 py-0.5 text-[11px] font-extrabold text-[#590907]">
              Tier 3 · Gift Bundle (3x)
            </span>
            <p className="mt-2 text-2xl font-extrabold text-[#590907]">₹{bundlePrice}</p>
            <p className="mt-1 text-xs text-[#2C2220]">
              3-pack or gift box for friends &amp; events. Profit: ₹{bundlePrice - unitCost * 3}.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
