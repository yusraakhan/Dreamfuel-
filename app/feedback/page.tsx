"use client";

import { useEffect, useState } from "react";

type ReviewItem = {
  id: string;
  customer: string;
  item: string;
  rating: number;
  quote: string;
  improve: string;
  repeatBuyer: boolean;
  createdAt: string;
};

const STORAGE_KEY = "dreamfuel_feedback_wall_v1";

export default function FeedbackWallPage() {
  const [reviews, setReviews] = useState<ReviewItem[]>([]);
  const [customer, setCustomer] = useState("");
  const [item, setItem] = useState("");
  const [rating, setRating] = useState(5);
  const [quote, setQuote] = useState("");
  const [improve, setImprove] = useState("");
  const [repeatBuyer, setRepeatBuyer] = useState(false);
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) setReviews(parsed);
      }
    } catch {}
  }, []);

  function saveList(next: ReviewItem[]) {
    setReviews(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function addReview(e: React.FormEvent) {
    e.preventDefault();
    if (!customer.trim() || !quote.trim()) return;
    const entry: ReviewItem = {
      id: `${Date.now()}`,
      customer: customer.trim(),
      item: item.trim() || "Custom Order",
      rating,
      quote: quote.trim(),
      improve: improve.trim(),
      repeatBuyer,
      createdAt: new Date().toLocaleDateString("en-IN"),
    };
    saveList([entry, ...reviews]);
    setCustomer("");
    setItem("");
    setRating(5);
    setQuote("");
    setImprove("");
    setRepeatBuyer(false);
  }

  function deleteReview(id: string) {
    saveList(reviews.filter((r) => r.id !== id));
  }

  async function copyQuote(r: ReviewItem) {
    const formatted = `⭐ ${r.rating}/5 Review for ${r.item}\n"${r.quote}" — ${r.customer}`;
    try {
      await navigator.clipboard.writeText(formatted);
      setCopiedId(r.id);
      setTimeout(() => setCopiedId(null), 1800);
    } catch {}
  }

  const avgRating =
    reviews.length > 0
      ? (reviews.reduce((s, r) => s + r.rating, 0) / reviews.length).toFixed(1)
      : "—";
  const repeatRate =
    reviews.length > 0
      ? Math.round(
          (reviews.filter((r) => r.repeatBuyer).length / reviews.length) * 100
        )
      : 0;

  return (
    <main className="mx-auto max-w-5xl space-y-8 pb-16 text-[#2C2220]">
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-9 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Founder Toolkit · Social Proof
        </span>
        <h1 className="mt-3 font-serif text-3xl font-extrabold text-[#590907] sm:text-4xl">
          Customer Feedback &amp; Review Wall
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E] sm:text-base">
          Collect real buyer ratings, track what to improve next, and copy formatted testimonials for your Instagram or WhatsApp catalog.
        </p>
      </section>

      <section className="grid gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-5 text-center shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3D312E]">
            Total Reviews Logged
          </p>
          <p className="mt-1 font-serif text-3xl font-extrabold text-[#590907]">
            {reviews.length}
          </p>
        </div>
        <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-5 text-center shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3D312E]">
            Average Rating
          </p>
          <p className="mt-1 font-serif text-3xl font-extrabold text-[#590907]">
            {avgRating} {reviews.length > 0 ? "★" : ""}
          </p>
        </div>
        <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-5 text-center shadow-sm">
          <p className="text-xs font-bold uppercase tracking-wider text-[#3D312E]">
            Repeat Buyer Rate
          </p>
          <p className="mt-1 font-serif text-3xl font-extrabold text-[#590907]">
            {repeatRate}%
          </p>
        </div>
      </section>

      <form
        onSubmit={addReview}
        className="rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm"
      >
        <h2 className="font-serif text-xl font-extrabold text-[#590907]">
          Log New Customer Feedback
        </h2>
        <div className="mt-4 grid gap-4 sm:grid-cols-3">
          <input
            required
            placeholder="Customer name or initials (e.g. Riya S.)"
            value={customer}
            onChange={(e) => setCustomer(e.target.value)}
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm"
          />
          <input
            placeholder="Item ordered (e.g. Custom Tote)"
            value={item}
            onChange={(e) => setItem(e.target.value)}
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm"
          />
          <select
            value={rating}
            onChange={(e) => setRating(Number(e.target.value))}
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm font-bold text-[#590907]"
          >
            <option value={5}>5 Stars ★★★★★</option>
            <option value={4}>4 Stars ★★★★</option>
            <option value={3}>3 Stars ★★★</option>
            <option value={2}>2 Stars ★★</option>
            <option value={1}>1 Star ★</option>
          </select>
        </div>

        <div className="mt-3 grid gap-4 sm:grid-cols-2">
          <textarea
            required
            rows={2}
            placeholder="What did the customer say? (for your review wall)"
            value={quote}
            onChange={(e) => setQuote(e.target.value)}
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm"
          />
          <textarea
            rows={2}
            placeholder="Private note: anything to improve next time? (optional)"
            value={improve}
            onChange={(e) => setImprove(e.target.value)}
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-2 text-sm"
          />
        </div>

        <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
          <label className="flex items-center gap-2 text-xs font-bold text-[#2C2220]">
            <input
              type="checkbox"
              checked={repeatBuyer}
              onChange={(e) => setRepeatBuyer(e.target.checked)}
              className="h-4 w-4 accent-[#590907]"
            />
            Repeat customer / referred a friend
          </label>
          <button type="submit" className="btn-primary text-sm">
            Save Review +
          </button>
        </div>
      </form>

      <section className="grid gap-4 md:grid-cols-2">
        {reviews.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#A5A79B] bg-[#FAF6F0] p-8 text-center text-sm text-[#3D312E] md:col-span-2">
            No customer reviews logged yet. Add your first buyer feedback above to build social proof!
          </div>
        ) : (
          reviews.map((r) => (
            <div
              key={r.id}
              className="flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-5 shadow-sm"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-extrabold text-[#590907]">
                    {"★".repeat(r.rating)}
                  </span>
                  <span className="text-[11px] font-semibold text-[#3D312E]">
                    {r.createdAt}
                  </span>
                </div>
                <p className="mt-2 text-sm italic text-[#2C2220]">
                  &ldquo;{r.quote}&rdquo;
                </p>
                <p className="mt-2 text-xs font-bold text-[#590907]">
                  — {r.customer} · {r.item}
                  {r.repeatBuyer ? " · Repeat Buyer" : ""}
                </p>
                {r.improve && (
                  <p className="mt-2 rounded-lg bg-white px-3 py-2 text-xs text-[#3D312E]">
                    <strong>Next Improvement:</strong> {r.improve}
                  </p>
                )}
              </div>
              <div className="mt-4 flex gap-2">
                <button
                  type="button"
                  onClick={() => copyQuote(r)}
                  className="btn-secondary flex-1 !py-1.5 text-xs"
                >
                  {copiedId === r.id ? "Copied ✓" : "Copy Share Quote"}
                </button>
                <button
                  type="button"
                  onClick={() => deleteReview(r.id)}
                  className="rounded-xl border border-[#A5A79B] bg-white px-3 py-1.5 text-xs font-bold text-[#590907] hover:bg-[#E8D2B5]/40"
                >
                  Remove
                </button>
              </div>
            </div>
          ))
        )}
      </section>
    </main>
  );
}
