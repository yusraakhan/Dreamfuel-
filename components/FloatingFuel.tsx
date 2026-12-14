"use client";

import { useState } from "react";
import type { FuelMode } from "@/lib/types";

type Msg = { role: "user" | "fuel"; text: string };

const MODES: { id: FuelMode; label: string; placeholder: string; starters: string[] }[] = [
  {
    id: "coach",
    label: "🎯 Coach",
    placeholder: "Ask Fuel anything...",
    starters: ["Give me a ₹0 business idea", "How do I get my first customer?"],
  },
  {
    id: "social",
    label: "📱 Social Mgr",
    placeholder: "Describe your product for captions & reels...",
    starters: [
      "Write an Instagram Reel script & caption",
      "Give me 3 viral hooks for college students",
    ],
  },
  {
    id: "competitor",
    label: "⚔️ Competitors",
    placeholder: "Name 2 competitors or your niche to compare...",
    starters: [
      "Compare local home bakers vs big bakeries",
      "Compare handmade crochet vs fast fashion",
    ],
  },
];

export default function FloatingFuel() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<FuelMode>("coach");
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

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
          mode,
          history: msgs.slice(-6),
          summary: "Student using DreamFuel global assistant.",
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
          {/* Header */}
          <div className="bg-gradient-to-r from-[#641E35] to-orange-600 p-3.5 text-white">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <img
                  src="/fuel.png"
                  alt="Fuel AI Coach"
                  className="h-12 w-12 rounded-2xl border-2 border-white bg-white object-cover shadow"
                />
                <div>
                  <h3 className="text-sm font-extrabold leading-tight">Fuel · Multi-Mode AI</h3>
                  <p className="text-[11px] text-orange-100">Coach · Social Mgr · Competitor Intel</p>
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

            {/* Mode Switcher Tabs */}
            <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/20 p-1">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  onClick={() => setMode(m.id)}
                  className={`rounded-lg py-1.5 text-[11px] font-bold transition ${
                    mode === m.id
                      ? "bg-white text-[#641E35] shadow"
                      : "text-white/90 hover:bg-white/10"
                  }`}
                >
                  {m.label}
                </button>
              ))}
            </div>
          </div>

          {/* Chat Body */}
          <div className="max-h-72 space-y-2.5 overflow-y-auto bg-slate-50 p-3.5">
            {msgs.length === 0 && (
              <div className="space-y-2">
                <p className="rounded-2xl bg-white p-3 text-xs text-slate-700 shadow-sm">
                  Active Mode: <strong>{activeMode.label}</strong>. Pick a prompt or type below:
                </p>
                <div className="flex flex-wrap gap-1.5">
                  {activeMode.starters.map((s) => (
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
                    : "mr-4 bg-white text-slate-800 shadow-sm border border-slate-100"
                }`}
              >
                {m.text}
              </div>
            ))}
            {loading && <p className="text-xs font-semibold text-[#641E35]">Fuel is analyzing...</p>}
          </div>

          {/* Input */}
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
              placeholder={activeMode.placeholder}
              maxLength={350}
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

      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="group flex items-center gap-2.5 rounded-full border-2 border-[#641E35] bg-white p-1.5 pr-4 shadow-xl transition hover:scale-105"
      >
        <img src="/fuel.png" alt="Ask Fuel" className="h-14 w-14 rounded-full bg-orange-50 object-cover" />
        <div className="text-left">
          <p className="text-xs font-extrabold text-[#641E35]">Ask Fuel</p>
          <p className="text-[11px] font-medium text-slate-500">3 AI Modes</p>
        </div>
      </button>
    </div>
  );
}