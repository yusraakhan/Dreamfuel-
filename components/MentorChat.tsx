"use client";

import { useEffect, useRef, useState } from "react";
import type { SavedRoadmap } from "@/lib/types";
import { speakFuelReply, stopFuelSpeech } from "@/lib/fuelVoice";

type Msg = { role: "user" | "mentor"; text: string };

const STARTERS = ["How do I find my first customer?", "How much should I charge?", "What should I do this week?"];

export default function MentorChat({ saved, percent }: { saved: SavedRoadmap; percent: number }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [voiceOn, setVoiceOn] = useState(true);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
    }
    return () => stopFuelSpeech();
  }, []);

  async function send(q: string) {
    const question = q.trim();
    if (!question || busy) return;
    stopFuelSpeech();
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
      speakFuelReply(data.reply, { enabled: voiceOn });
    } catch (e: any) {
      setError(e.message || "Something went wrong.");
    } finally {
      setBusy(false);
      setTimeout(() => endRef.current?.scrollIntoView({ behavior: "smooth" }), 50);
    }
  }

  return (
    <div className="card space-y-3">
      <div className="flex items-start justify-between gap-2">
        <div>
          <h3 className="font-bold">Ask your AI mentor</h3>
          <p className="text-sm text-slate-600">Answers use your skills, budget and roadmap progress. Guidance only, not financial or legal advice.</p>
        </div>
        <button
          type="button"
          onClick={() => {
            const next = !voiceOn;
            setVoiceOn(next);
            if (!next) stopFuelSpeech();
          }}
          className="btn-secondary shrink-0 px-3 py-1.5 text-xs"
        >
          {voiceOn ? "🔊 Voice ON" : "🔇 Muted"}
        </button>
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
            <div className="mb-1 flex items-center justify-between gap-2">
              <p className="text-xs font-bold text-slate-500">{m.role === "user" ? "You" : "Mentor"}</p>
              {m.role === "mentor" && (
                <div className="flex items-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => speakFuelReply(m.text, { enabled: true })}
                    className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
                  >
                    🔊 Listen
                  </button>
                  <button
                    type="button"
                    onClick={stopFuelSpeech}
                    className="rounded bg-white px-2 py-0.5 text-[11px] font-semibold text-slate-700 shadow-sm hover:bg-slate-100"
                  >
                    ⏹
                  </button>
                </div>
              )}
            </div>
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