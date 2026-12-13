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
        <div className="mb-3 w-80 sm:w-96 overflow-hidden rounded-3xl border-2 border-[#641E35] bg-white shadow-2xl">
          {/* Big Hero Header with Mascot */}
          <div className="flex items-center justify-between bg-gradient-to-r from-[#641E35] to-orange-600 p-4 text-white">
            <div className="flex items-center gap-3">
              <img
                src="/fuel.png"
                alt="Fuel AI Coach"
                className="h-14 w-14 rounded-2xl border-2 border-white bg-white object-cover shadow-md"
              />
              <div>
                <h3 className="text-base font-extrabold leading-tight">Fuel · AI Coach</h3>
                <p className="text-xs text-orange-100">Always here to guide your startup</p>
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

          {/* Chat Body */}
          <div className="max-h-72 space-y-2.5 overflow-y-auto bg-slate-50 p-3.5">
            {msgs.length === 0 && (
              <div className="space-y-2">
                <p className="rounded-2xl bg-white p-3 text-xs text-slate-700 shadow-sm">
                  Hi! I&apos;m <strong>Fuel</strong> 🔥 Ask me anything about business ideas, pricing, or starting with ₹0!
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {STARTERS.map((s) => (
                    <button
                      key={s}
                      type="button"
                      onClick={() => send(s)}
                      className="rounded-full border border-[#D8CBDD] bg-[#F1ECF6] px-3 py-1 text-xs font-semibold text-[#641E35] hover:bg-[#641E35] hover:text-white"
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
                    ? "ml-8 bg-[#641E35] text-white"
                    : "mr-6 bg-white text-slate-800 shadow-sm border border-slate-100"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-xs font-semibold text-[#641E35]">Fuel is thinking...</p>}
          </div>

          {/* Input Box */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              send(text);
            }}
            className="flex gap-2 border-t bg-white p-3"
          >
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder="Ask Fuel anything..."
              maxLength={300}
              className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#641E35]"
            />
            <button
              type="submit"
              disabled={loading || !text.trim()}
              className="rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-50"
            >
              Send
            </button>
          </form>
        </div>
      )}

      {/* Big Floating Mascot Launcher Button */}
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="group flex items-center gap-2.5 rounded-full border-2 border-[#641E35] bg-white p-1.5 pr-4 shadow-xl transition hover:scale-105"
      >
        <img
          src="/fuel.png"
          alt="Ask Fuel"
          className="h-14 w-14 rounded-full bg-orange-50 object-cover"
        />
        <div className="text-left">
          <p className="text-xs font-extrabold text-[#641E35]">Ask Fuel</p>
          <p className="text-[11px] font-medium text-slate-500">AI Mentor</p>
        </div>
      </button>
    </div>
  );
}