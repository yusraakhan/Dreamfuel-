"use client";

import { useState } from "react";

/** Finance helper: all maths runs in code, never by the AI. */
export default function BreakEven() {
  const [cost, setCost] = useState(100);
  const [price, setPrice] = useState(250);
  const [fixed, setFixed] = useState(1000);
  const [target, setTarget] = useState(5000);

  const margin = price - cost;
  const marginPct = price > 0 ? Math.round((margin / price) * 100) : 0;
  const valid = margin > 0;
  const breakEvenUnits = valid ? Math.ceil(fixed / margin) : 0;
  const targetUnits = valid ? Math.ceil((fixed + target) / margin) : 0;

  const field = (label: string, value: number, set: (n: number) => void) => (
    <div>
      <label className="label">{label} (₹)</label>
      <input
        type="number"
        min={0}
        className="input"
        value={value}
        onChange={(e) => set(Math.max(0, Number(e.target.value) || 0))}
      />
    </div>
  );

  return (
    <div className="card space-y-4">
      <div>
        <h3 className="font-bold text-[var(--maroon)]">Pricing and break-even calculator</h3>
        <p className="text-sm text-[var(--grey-warm)]">Check if your price makes sense before you spend money.</p>
      </div>
      <div className="grid gap-3 sm:grid-cols-2">
        {field("Cost to make one item or deliver one order", cost, setCost)}
        {field("Your selling price", price, setPrice)}
        {field("Set-up costs (tools, materials, ads)", fixed, setFixed)}
        {field("Profit you want to earn", target, setTarget)}
      </div>
      {valid ? (
        <div className="grid gap-3 sm:grid-cols-3">
          <div className="rounded-xl border border-[var(--sage)] bg-[var(--sage-light)] p-3">
            <p className="text-xs text-[var(--sage-dark)]">Profit per sale</p>
            <p className="text-xl font-extrabold text-[var(--maroon)]">
              ₹{margin} <span className="text-sm font-semibold">({marginPct}%)</span>
            </p>
          </div>
          <div className="rounded-xl border border-[var(--sage)] bg-[var(--sage-light)] p-3">
            <p className="text-xs text-[var(--sage-dark)]">Sales to break even</p>
            <p className="text-xl font-extrabold text-[var(--maroon)]">{breakEvenUnits}</p>
          </div>
          <div className="rounded-xl border border-[var(--sage)] bg-[var(--sage-light)] p-3">
            <p className="text-xs text-[var(--sage-dark)]">Sales to reach your goal</p>
            <p className="text-xl font-extrabold text-[var(--maroon)]">{targetUnits}</p>
          </div>
        </div>
      ) : (
        <p className="rounded-xl bg-rose-50 p-3 text-sm font-semibold text-rose-700">
          Your price must be higher than your cost, or you lose money on every sale.
        </p>
      )}
    </div>
  );
}