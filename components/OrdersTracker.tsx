"use client";

import { useEffect, useState } from "react";

export type OrderStatus = "Inquiry" | "In Progress" | "Delivered" | "Paid";

export type OrderItem = {
  id: string;
  customer: string;
  item: string;
  cost: number;
  price: number;
  status: OrderStatus;
  date: string;
};

const STORAGE_KEY = "dreamfuel_orders_tracker_v1";

const STATUS_NEXT: Record<OrderStatus, OrderStatus> = {
  Inquiry: "In Progress",
  "In Progress": "Delivered",
  Delivered: "Paid",
  Paid: "Inquiry",
};

const STATUS_STYLE: Record<OrderStatus, string> = {
  Inquiry: "border-[#A5A79B] bg-[#FAF6F0] text-[#3D312E]",
  "In Progress": "border-[#A5A79B] bg-[#E8D2B5]/70 text-[#590907]",
  Delivered: "border-[#A5A79B] bg-[#E8D2B5] text-[#590907]",
  Paid: "border-[#590907] bg-[#590907] text-[#FAF6F0]",
};

export default function OrdersTracker() {
  const [orders, setOrders] = useState<OrderItem[]>([]);
  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");
  const [cost, setCost] = useState("");
  const [price, setPrice] = useState("");
  const [status, setStatus] = useState<OrderStatus>("Inquiry");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setOrders(parsed);
      }
    } catch {}
  }, []);

  function saveOrders(next: OrderItem[]) {
    setOrders(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function addOrder(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim() || !item.trim()) return;

    const newOrder: OrderItem = {
      id: `ord_${Date.now()}`,
      customer: customer.trim(),
      item: item.trim(),
      cost: Math.max(0, Number(cost) || 0),
      price: Math.max(0, Number(price) || 0),
      status,
      date: new Date().toLocaleDateString("en-IN", {
        day: "numeric",
        month: "short",
      }),
    };

    saveOrders([newOrder, ...orders]);
    setCustomer("");
    setItem("");
    setCost("");
    setPrice("");
    setStatus("Inquiry");
  }

  function cycleStatus(id: string) {
    const updated = orders.map((o) =>
      o.id === id ? { ...o, status: STATUS_NEXT[o.status] } : o
    );
    saveOrders(updated);
  }

  function removeOrder(id: string) {
    saveOrders(orders.filter((o) => o.id !== id));
  }

  const confirmedOrders = orders.filter(
    (o) => o.status === "Paid" || o.status === "Delivered"
  );
  const totalRevenue = confirmedOrders.reduce((acc, o) => acc + o.price, 0);
  const totalCost = confirmedOrders.reduce((acc, o) => acc + o.cost, 0);
  const netProfit = totalRevenue - totalCost;
  const milestoneCount = Math.min(3, confirmedOrders.length);

  return (
    <section className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#A5A79B]/40 pb-4">
        <div>
          <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3 py-0.5 text-xs font-bold text-[#590907]">
            Live Execution Tracker
          </span>
          <h2 className="mt-1.5 font-serif text-xl font-extrabold text-[#590907]">
            First-Orders &amp; Profit Tracker
          </h2>
          <p className="text-xs text-[#3D312E]">
            Log every inquiry, sample, and sale. Click any status badge to advance it.
          </p>
        </div>

        <div className="rounded-2xl border border-[#A5A79B] bg-[#FAF6F0] px-4 py-2 text-center">
          <p className="text-[11px] font-bold uppercase tracking-wider text-[#3D312E]">
            First 3 Orders Goal
          </p>
          <p className="text-lg font-extrabold text-[#590907]">
            {milestoneCount} / 3 {milestoneCount === 3 ? "🎉" : ""}
          </p>
        </div>
      </div>

      {/* Summary Stats */}
      <div className="grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3 text-center">
          <p className="text-xs font-semibold text-[#3D312E]">Confirmed Revenue</p>
          <p className="mt-1 text-lg font-extrabold text-[#590907]">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] p-3 text-center">
          <p className="text-xs font-semibold text-[#3D312E]">Material Cost</p>
          <p className="mt-1 text-lg font-extrabold text-[#2C2220]">
            ₹{totalCost.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-[#A5A79B] bg-[#E8D2B5]/45 p-3 text-center">
          <p className="text-xs font-semibold text-[#590907]">Net Profit</p>
          <p className="mt-1 text-lg font-extrabold text-[#590907]">
            ₹{netProfit.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Add Order Form */}
      <form onSubmit={addOrder} className="grid gap-2.5 sm:grid-cols-5">
        <input
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Customer / Friend"
          required
          className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
        />
        <input
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Product / Service"
          required
          className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
        />
        <input
          type="number"
          min={0}
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          placeholder="Cost (₹)"
          className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
        />
        <input
          type="number"
          min={0}
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Selling Price (₹)"
          className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
        />
        <button
          type="submit"
          className="rounded-xl bg-[#590907] px-4 py-2 text-xs font-extrabold text-[#FAF6F0] transition hover:bg-[#3E0605]"
        >
          + Log Order
        </button>
      </form>

      {/* Order Rows */}
      {orders.length === 0 ? (
        <div className="rounded-2xl border border-dashed border-[#A5A79B] bg-[#FAF6F0] p-6 text-center text-xs text-[#3D312E]">
          No orders logged yet. Add your first inquiry or test sale above!
        </div>
      ) : (
        <div className="space-y-2">
          {orders.map((o) => (
            <div
              key={o.id}
              className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-4 py-3 text-xs"
            >
              <div>
                <p className="font-bold text-[#590907]">
                  {o.item} <span className="font-normal text-[#3D312E]">for {o.customer}</span>
                </p>
                <p className="mt-0.5 text-[11px] text-[#3D312E]">
                  {o.date} · Cost ₹{o.cost} · Price ₹{o.price} ·{" "}
                  <strong className="text-[#590907]">
                    Profit ₹{o.price - o.cost}
                  </strong>
                </p>
              </div>
              <div className="flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => cycleStatus(o.id)}
                  className={`rounded-full border px-3 py-1 text-[11px] font-bold transition ${STATUS_STYLE[o.status]}`}
                >
                  {o.status}
                </button>
                <button
                  type="button"
                  onClick={() => removeOrder(o.id)}
                  title="Remove order"
                  className="rounded-lg px-2 py-1 text-[#3D312E] hover:bg-white hover:text-[#590907]"
                >
                  ✕
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </section>
  );
}
