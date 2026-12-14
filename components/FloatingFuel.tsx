"use client";

import { useState } from "react";

type Msg = { role: "user" | "fuel"; text: string };

const STARTERS = [
  "How does DreamFuel work?",
  "Give me a zero-budget business idea",
  "How do I get my first customer?",
];

export default function FloatingFuel() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  async function send(q: string) {
    const message = q.trim();
    if (!message || loading) return;
    const next = [...msgs, { role: "user" as const, text: message }];
    setMsgs(next);
    setText("");
    setLoading(true);
    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          history: msgs.slice(-6),
          summary: "Student is browsing DreamFuel and asking Fuel for general startup guidance.",
        }),
      });
      const data = await res.json();
      setMsgs([
        ...next,
        { role: "fuel", text: res.ok ? data.reply : data.error || "Fuel is busy right now." },
      ]);
    } catch {
      setMsgs([...next, { role: "fuel", text: "Network error. Please try again." }]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end print:hidden">
      {open && (
        <div className="mb-3 w-80 overflow-hidden rounded-3xl border-2 border-[var(--maroon)] bg-[var(--surface)] shadow-2xl sm:w-96">
          <div className="flex items-center justify-between bg-[var(--maroon)] p-4 text-[var(--surface)]">
            <div className="flex items-center gap-3">
              <img
                src="/fuel.png"
                alt="Fuel AI Coach"
                className="h-14 w-14 rounded-2xl border-2 border-[#E8D2B5] bg-white object-cover shadow-md"
              />
              <div>
                <h3 className="text-base font-extrabold leading-tight">Fuel · AI Coach</h3>
                <p className="text-xs text-[#E8D2B5]">Always here to guide your startup</p>
              </div>
            </div>
            <button
              type="button"
              onClick={() => setOpen(false)}
              className="rounded-full bg-white/20 px-2.5 py-1 text-xs font-bold hover:bg-white/30"
            >
              ✕
            </button>
          </div>

          <div className="max-h-72 space-y-2.5 overflow-y-auto bg-[var(--surface)] p-3.5">
            {msgs.length === 0 && (
              <div className="space-y-2">
                <p className="rounded-2xl border border-[var(--border)] bg-white p-3 text-xs text-[var(--foreground)] shadow-sm">
                  Hi! I&apos;m <strong>Fuel</strong>. Ask me anything about business ideas, pricing, or starting with ₹0!
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-[var(--sage)] bg-[var(--sage-light)] px-3 py-1 text-xs font-semibold text-[var(--maroon)] hover:bg-[var(--maroon)] hover:text-white"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {msgs.map((m, i) => (
              <div
                key={i}
                className={`rounded-2xl p-3 text-xs whitespace-pre-wrap ${
                  m.role === "user"
                    ? "ml-8 bg-[var(--maroon)] text-[var(--surface)]"
                    : "mr-6 border border-[var(--border)] bg-white text-[var(--foreground)] shadow-sm"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-xs font-semibold text-[var(--maroon)]">Fuel is thinking...</p>}
          </div>

          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
            className="flex gap-2 border-t border-[var(--border)] bg-white p-3"
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask Fuel anything..."
              maxLength={300}
              className="flex-1 rounded-xl border border-[var(--border)] px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[var(--maroon)]"
            />
            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="rounded-xl bg-[var(--maroon)] px-3.5 py-2 text-xs font-bold text-white hover:bg-[var(--maroon-dark)] disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="group flex items-center gap-2.5 rounded-full border-2 border-[var(--maroon)] bg-[var(--surface)] p-1.5 pr-4 shadow-xl transition hover:scale-105"
      >
        <img
          src="/fuel.png"
          alt="Ask Fuel"
          className="h-14 w-14 rounded-full bg-[var(--sage-light)] object-cover"
        />
        <div className="text-left">
          <p className="text-xs font-extrabold text-[var(--maroon)]">Ask Fuel</p>
          <p className="text-[11px] font-medium text-[var(--grey-warm)]">AI Mentor</p>
        </div>
      </button>
    </div>
  );
}