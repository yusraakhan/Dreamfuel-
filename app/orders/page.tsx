"use client";

import OrdersTracker from "@/components/OrdersTracker";

export default function OrdersPage() {
  return (
    <main className="mx-auto max-w-4xl space-y-6 pb-16 text-[#2C2220]">
      <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Toolkit · Revenue &amp; Costs
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[#590907]">
          First-Orders &amp; Profit Tracker
        </h1>
        <p className="mx-auto mt-2 max-w-xl text-sm text-[#3D312E]">
          Log inquiries, track material costs, and celebrate your first 3 paying customers.
        </p>
      </div>

      <OrdersTracker />
    </main>
  );
}
