"use client";

import { useState } from "react";
import type { UserInput } from "@/lib/types";

type StepItem = {
  week: number | string;
  title: string;
  description: string;
};

type Msg = { role: "user" | "fuel"; text: string };

const QUICK_PROMPTS = ["Explain this step", "Make it cheaper", "I have no time this week"];

export default function StepMentorChat({
  step,
  input,
  idea,
  language = "English",
}: {
  step: StepItem;
  input?: UserInput;
  idea?: string;
  language?: string;
}) {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  async function send(message: string) {
    const q = message.trim();
    if (!q || loading) return;
    setError("");
    const nextHistory = [...msgs, { role: "user" as const, text: q }];
    setMsgs(nextHistory);
    setText("");
    setLoading(true);
    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: q,
          history: msgs.slice(-6),
          step,
          input,
          idea,
          language,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Fuel is busy right now.");
      setMsgs([...nextHistory, { role: "fuel", text: data.reply }]);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="mt-2.5">
      <button
        type="button"
        onClick={() => setOpen(!open)}
        className="inline-flex items-center gap-2 rounded-full bg-orange-500 px-3 py-1 text-xs font-semibold text-white shadow-sm hover:bg-orange-600"
      >
        <img
          src="/fuel.png"
          alt="Fuel AI mentor"
          className="h-5 w-5 rounded-full bg-white object-cover"
        />
        {open ? "Close Fuel" : "Ask Fuel"}
      </button>

      {open && (
        <div className="mt-2.5 rounded-xl border border-indigo-200 bg-indigo-50/80 p-3 space-y-2.5">
          <div className="flex flex-wrap gap-1.5">
            {QUICK_PROMPTS.map((q) => (
              <button
                key={q}
                type="button"
                onClick={() => send(q)}
                disabled={loading}
                className="rounded-full bg-white px-3 py-1 text-xs font-medium text-indigo-950 shadow-sm ring-1 ring-indigo-100 hover:bg-indigo-100 disabled:opacity-50"
              >
                {q}
              </button>
            ))}
          </div>

          {msgs.length > 0 && (
            <div className="max-h-52 space-y-2 overflow-y-auto pr-1">
              {msgs.map((m, i) => (
                <div
                  key={i}
                  className={`rounded-lg p-2.5 text-xs whitespace-pre-wrap ${
                    m.role === "user"
                      ? "ml-6 bg-white text-slate-800 shadow-sm"
                      : "mr-6 bg-indigo-950 text-white"
                  }`}
                >
                  <div className="mb-1 flex items-center gap-1.5 text-[10px] font-bold uppercase opacity-80">
                    {m.role === "fuel" && (
                      <img
                        src="/fuel.png"
                        alt="Fuel"
                        className="h-4 w-4 rounded-full bg-white object-cover"
                      />
                    )}
                    <span>{m.role === "user" ? "You" : "Fuel"}</span>
                  </div>
                  {m.text}
                </div>
              ))}
            </div>
          )}

          {loading && <p className="text-xs font-medium text-indigo-800">Fuel is thinking...</p>}
          {error && <p className="rounded-lg bg-amber-100 p-2 text-xs font-semibold text-amber-900">{error}</p>}

          <div className="flex gap-2">
            <input
              value={text}
              onChange={(e) => setText(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  send(text);
                }
              }}
              className="flex-1 rounded-lg border border-indigo-200 bg-white px-2.5 py-1.5 text-xs text-slate-800 focus:outline-none focus:ring-2 focus:ring-indigo-500"
              placeholder="Ask Fuel about this step..."
            />
            <button
              type="button"
              onClick={() => send(text)}
              disabled={loading || !text.trim()}
              className="rounded-lg bg-indigo-900 px-3 py-1.5 text-xs font-semibold text-white hover:bg-indigo-800 disabled:opacity-50"
            >
              Send
            </button>
          </div>
          <p className="text-[11px] text-slate-500">Fuel gives AI guidance, not financial or legal advice.</p>
        </div>
      )}
    </div>
  );
}