"use client";

import { useRef, useState } from "react";
import type { SavedRoadmap } from "@/lib/types";

type Msg = { role: "user" | "mentor"; text: string };

const STARTERS = ["How do I find my first customer?", "How much should I charge?", "What should I do this week?"];

export default function MentorChat({ saved, percent }: { saved: SavedRoadmap; percent: number }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const endRef = useRef<HTMLDivElement>(null);

  async function send(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    setError("");
    const history = [...msgs, { role: "user" as const, text: question }];
    setMsgs(history);
    setText("");
    setBusy(true);
    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          question,
          history: msgs.slice(-6),
          input: saved.input,
          idea: saved.result.ideas[0]?.title,
          summary: saved.result.summary,
          percent,
        }),
      });
      const data = await res.json();
      if (!res.ok) throw new Error(data.error || "Mentor is unavailable.");
      setMsgs([...history, { role: "mentor", text: data.reply }]);
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }

  return (
    <div className="card space-y-3">
      <div>
        <h3 className="font-bold">Ask your AI mentor</h3>
        <p className="text-sm text-slate-600">Answers use your skills, budget and roadmap progress. Guidance only, not financial or legal advice.</p>
      </div>
      {msgs.length === 0 && (
        <div className="flex flex-wrap gap-2">
          {STARTERS.map((s) => (
            <button key={s} onClick={() => send(s)} className="btn-secondary px-3 py-1.5 text-sm">{s}</button>
          ))}
        </div>
      )}
      <div className="max-h-96 space-y-2 overflow-y-auto">
        {msgs.map((m, i) => (
          <div key={i} className={`rounded-xl p-3 text-sm whitespace-pre-wrap ${m.role === "user" ? "ml-8 bg-indigo-50" : "mr-8 bg-slate-50"}`}>
            <p className="mb-1 text-xs font-bold text-slate-500">{m.role === "user" ? "You" : "Mentor"}</p>
            {m.text}
          </div>
        ))}
        {busy && <p className="text-sm text-slate-500">Mentor is thinking...</p>}
        <div ref={endRef} />
      </div>
      {error && <p className="rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">{error}</p>}
      <form onSubmit={(e) => { e.preventDefault(); send(text); }} className="flex gap-2">
        <input className="input flex-1" placeholder="Type your question..." value={text} maxLength={300} onChange={(e) => setText(e.target.value)} />
        <button className="btn-primary" disabled={busy || !text.trim()}>Send</button>
      </form>
    </div>
  );
}
