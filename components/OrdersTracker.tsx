"use client";

import { useEffect, useState } from "react";

type OrderStatus = "Inquiry" | "Paid" | "Delivered";

type OrderItem = {
  id: string;
  customer: string;
  item: string;
  cost: number;
  price: number;
  status: OrderStatus;
  createdAt: string;
};

const STORAGE_KEY = "dreamfuel_orders_tracker_v1";

const STATUS_NEXT: Record<OrderStatus, OrderStatus> = {
  Inquiry: "Paid",
  Paid: "Delivered",
  Delivered: "Inquiry",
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

    const costNum = Math.max(0, Number(cost) || 0);
    const priceNum = Math.max(0, Number(price) || 0);

    const newOrder: OrderItem = {
      id: `ord_${Date.now()}`,
      customer: customer.trim(),
      item: item.trim(),
      cost: costNum,
      price: priceNum,
      status,
      createdAt: new Date().toLocaleDateString("en-IN", {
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

  function deleteOrder(id: string) {
    saveOrders(orders.filter((o) => o.id !== id));
  }

  // Confirmed orders (Paid or Delivered) count towards real revenue & milestone
  const confirmed = orders.filter(
    (o) => o.status === "Paid" || o.status === "Delivered"
  );
  const totalRevenue = confirmed.reduce((sum, o) => sum + o.price, 0);
  const totalCost = confirmed.reduce((sum, o) => sum + o.cost, 0);
  const netProfit = totalRevenue - totalCost;

  const milestoneCount = Math.min(3, confirmed.length);
  const milestonePct = Math.round((milestoneCount / 3) * 100);

  return (
    <section className="rounded-3xl border-2 border-[#590907]/20 bg-white p-5 shadow-sm sm:p-6">
      {/* Header */}
      <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
        <div>
          <span className="inline-block rounded-full bg-[#E8D2B5]/70 px-3 py-1 text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
            Real-World Traction · Mini-CRM
          </span>
          <h2 className="mt-1.5 font-serif text-xl font-extrabold text-[#590907]">
            First-Orders & Profit Tracker
          </h2>
          <p className="text-xs text-[#3D312E]">
            Validate your first 3 paying orders and track real profit in ₹.
          </p>
        </div>

        {/* 3-Order Milestone Pill */}
        <div className="rounded-2xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-4 py-2.5 text-left sm:text-right">
          <p className="text-[11px] font-bold uppercase tracking-wide text-[#3D312E]">
            First 3 Paying Orders
          </p>
          <p className="text-base font-extrabold text-[#590907]">
            {milestoneCount} / 3 Validated{" "}
            {milestoneCount === 3 ? "🎉" : ""}
          </p>
          <div className="mt-1.5 h-2 w-36 overflow-hidden rounded-full bg-[#E8D2B5]/60">
            <div
              className="h-full rounded-full bg-[#590907] transition-all duration-300"
              style={{ width: `${milestonePct}%` }}
            />
          </div>
        </div>
      </div>

      {/* Live Profit Summary */}
      <div className="mt-5 grid grid-cols-3 gap-3">
        <div className="rounded-2xl border border-[#A5A79B]/50 bg-[#FAF6F0] p-3.5">
          <p className="text-[11px] font-bold uppercase text-[#3D312E]">
            Revenue (Paid)
          </p>
          <p className="mt-1 text-lg font-extrabold text-[#2C2220]">
            ₹{totalRevenue.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-[#A5A79B]/50 bg-[#FAF6F0] p-3.5">
          <p className="text-[11px] font-bold uppercase text-[#3D312E]">
            Total Cost
          </p>
          <p className="mt-1 text-lg font-extrabold text-[#2C2220]">
            ₹{totalCost.toLocaleString("en-IN")}
          </p>
        </div>
        <div className="rounded-2xl border border-[#590907]/30 bg-[#E8D2B5]/45 p-3.5">
          <p className="text-[11px] font-bold uppercase text-[#590907]">
            Net Profit
          </p>
          <p className="mt-1 text-lg font-extrabold text-[#590907]">
            ₹{netProfit.toLocaleString("en-IN")}
          </p>
        </div>
      </div>

      {/* Add Order Form */}
      <form
        onSubmit={addOrder}
        className="mt-5 grid grid-cols-1 gap-2.5 rounded-2xl border border-[#A5A79B]/50 bg-[#FAF6F0] p-3.5 sm:grid-cols-6"
      >
        <input
          type="text"
          value={customer}
          onChange={(e) => setCustomer(e.target.value)}
          placeholder="Customer name"
          required
          className="rounded-xl border border-[#A5A79B] bg-white px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none sm:col-span-2"
        />
        <input
          type="text"
          value={item}
          onChange={(e) => setItem(e.target.value)}
          placeholder="Item / Service"
          required
          className="rounded-xl border border-[#A5A79B] bg-white px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none sm:col-span-2"
        />
        <input
          type="number"
          min="0"
          value={cost}
          onChange={(e) => setCost(e.target.value)}
          placeholder="Cost ₹"
          className="rounded-xl border border-[#A5A79B] bg-white px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
        />
        <input
          type="number"
          min="0"
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          placeholder="Price ₹"
          className="rounded-xl border border-[#A5A79B] bg-white px-3 py-2 text-xs font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
        />
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value as OrderStatus)}
          className="rounded-xl border border-[#A5A79B] bg-white px-3 py-2 text-xs font-bold text-[#2C2220] focus:border-[#590907] focus:outline-none sm:col-span-2"
        >
          <option value="Inquiry">Status: Inquiry</option>
          <option value="Paid">Status: Paid</option>
          <option value="Delivered">Status: Delivered</option>
        </select>
        <button
          type="submit"
          className="rounded-xl bg-[#590907] px-4 py-2 text-xs font-extrabold text-[#FAF6F0] shadow transition hover:bg-[#3E0605] sm:col-span-4"
        >
          + Log Order
        </button>
      </form>

      {/* Orders List */}
      <div className="mt-4 space-y-2">
        {orders.length === 0 ? (
          <p className="rounded-2xl border border-dashed border-[#A5A79B] bg-[#FAF6F0]/60 p-4 text-center text-xs text-[#3D312E]">
            No orders logged yet. Add your first inquiry or paying customer above to start tracking profit.
          </p>
        ) : (
          orders.map((o) => {
            const profit = o.price - o.cost;
            return (
              <div
                key={o.id}
                className="flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-[#A5A79B]/60 bg-white px-4 py-3 text-xs shadow-sm"
              >
                <div>
                  <p className="font-extrabold text-[#2C2220]">
                    {o.customer}{" "}
                    <span className="font-medium text-[#3D312E]">
                      · {o.item}
                    </span>
                  </p>
                  <p className="mt-0.5 text-[11px] text-[#3D312E]">
                    Cost: ₹{o.cost} · Price: ₹{o.price} ·{" "}
                    <strong className="text-[#590907]">
                      Profit: ₹{profit}
                    </strong>{" "}
                    · {o.createdAt}
                  </p>
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={() => cycleStatus(o.id)}
                    title="Click to update status"
                    className={`rounded-full px-3 py-1 text-[11px] font-extrabold transition ${
                      o.status === "Delivered"
                        ? "bg-[#590907] text-[#FAF6F0]"
                        : o.status === "Paid"
                        ? "bg-[#E8D2B5] text-[#590907]"
                        : "border border-[#A5A79B] bg-[#FAF6F0] text-[#3D312E]"
                    }`}
                  >
                    {o.status} ↻
                  </button>
                  <button
                    type="button"
                    onClick={() => deleteOrder(o.id)}
                    title="Delete order"
                    className="rounded-lg px-2 py-1 text-[#590907]/70 hover:bg-[#FAF6F0] hover:text-[#590907]"
                  >
                    ✕
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>
    </section>
  );
}