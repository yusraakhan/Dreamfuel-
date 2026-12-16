"use client";

import { useEffect, useState } from "react";
import { speakFuelReply, stopFuelSpeech } from "@/lib/fuelVoice";

type Msg = { role: "user" | "fuel"; text: string };

type ChatSession = {
  id: string;
  title: string;
  messages: Msg[];
  updatedAt: string;
};

const STORAGE_KEY = "dreamfuel_ai_studio_chats_v1";

const STARTERS = [
  "Give me 3 zero-investment business ideas I can start this weekend",
  "Write an Instagram reel hook and caption to promote my skill",
  "Compare local competitors and help me price my offer safely",
];

export default function FloatingFuel() {
  const [open, setOpen] = useState(false);
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [sessions, setSessions] = useState<ChatSession[]>([]);
  const [activeId, setActiveId] = useState<string | null>(null);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw) as ChatSession[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setSessions(parsed);
          setActiveId(parsed[0].id);
        }
      }
    } catch {}
  }, []);

  function persist(next: ChatSession[]) {
    setSessions(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next.slice(0, 25)));
    } catch {}
  }

  const activeSession = sessions.find((s) => s.id === activeId) ?? null;
  const msgs = activeSession?.messages ?? [];

  function startNewChat() {
    stopFuelSpeech();
    setActiveId(null);
    setText("");
    setSidebarOpen(false);
  }

  function selectSession(s: ChatSession) {
    stopFuelSpeech();
    setActiveId(s.id);
    setSidebarOpen(false);
  }

  function deleteSession(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    const next = sessions.filter((s) => s.id !== id);
    persist(next);
    if (activeId === id) {
      setActiveId(next[0]?.id ?? null);
    }
  }

  async function send(q: string) {
    const message = q.trim();
    if (!message || loading) return;
    stopFuelSpeech();

    const sessionId = activeId || `chat_${Date.now()}`;
    const nextMsgs: Msg[] = [...msgs, { role: "user", text: message }];

    const draftSession: ChatSession = {
      id: sessionId,
      title: activeSession?.title || message.slice(0, 38),
      messages: nextMsgs,
      updatedAt: new Date().toISOString(),
    };

    const withoutCurrent = sessions.filter((s) => s.id !== sessionId);
    persist([draftSession, ...withoutCurrent]);
    setActiveId(sessionId);
    setText("");
    setLoading(true);

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          mode: "coach",
          history: msgs.slice(-6),
          summary:
            "Student using Fuel — Dreamfuel's unified AI Startup Coach, Social Media Manager, and Competitor Analyst.",
        }),
      });

      const data = await res.json();
      const replyText = res.ok
        ? data.reply
        : data.error || "Fuel is thinking—please try again in a moment.";

      const completedSession: ChatSession = {
        ...draftSession,
        messages: [...nextMsgs, { role: "fuel", text: replyText }],
        updatedAt: new Date().toISOString(),
      };
      persist([completedSession, ...withoutCurrent]);
    } catch {
      const errText = "Network hiccup—please try sending your message again.";
      const errSession: ChatSession = {
        ...draftSession,
        messages: [...nextMsgs, { role: "fuel", text: errText }],
      };
      persist([errSession, ...withoutCurrent]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/55 p-2 backdrop-blur-sm sm:p-5 print:hidden"
          onClick={() => {
            stopFuelSpeech();
            setOpen(false);
          }}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex h-[88vh] w-full max-w-5xl overflow-hidden rounded-3xl border-2 border-[#590907] bg-white shadow-2xl"
          >
            {/* ChatGPT/Gemini-Style Hamburger Drawer (with + New Chat & History) */}
            {sidebarOpen && (
              <aside className="absolute inset-y-0 left-0 z-20 flex w-64 shrink-0 flex-col border-r border-[#A5A79B]/60 bg-[#FAF6F0] p-3 shadow-xl md:static md:shadow-none">
                <div className="mb-3 flex items-center justify-between md:hidden">
                  <span className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
                    Fuel Chats
                  </span>
                  <button
                    type="button"
                    onClick={() => setSidebarOpen(false)}
                    className="rounded-lg px-2 py-1 text-xs font-bold text-[#590907]"
                  >
                    ✕
                  </button>
                </div>

                <button
                  type="button"
                  onClick={startNewChat}
                  className="flex w-full items-center justify-center gap-2 rounded-2xl bg-[#590907] px-4 py-2.5 text-xs font-extrabold text-[#FAF6F0] shadow transition hover:bg-[#3E0605]"
                >
                  + New Chat
                </button>

                <p className="mt-4 px-2 text-[11px] font-extrabold uppercase tracking-wider text-[#3D312E]">
                  Recent Chats ({sessions.length})
                </p>

                <div className="mt-2 flex-1 space-y-1.5 overflow-y-auto pr-1">
                  {sessions.length === 0 && (
                    <p className="px-2 py-4 text-xs text-[#3D312E]">
                      Your conversations save here automatically.
                    </p>
                  )}
                  {sessions.map((s) => {
                    const isCurrent = s.id === activeId;
                    return (
                      <div
                        key={s.id}
                        onClick={() => selectSession(s)}
                        className={`group flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-xs transition ${
                          isCurrent
                            ? "bg-[#E8D2B5]/70 font-extrabold text-[#590907] shadow-sm ring-1 ring-[#A5A79B]"
                            : "text-[#2C2220] hover:bg-[#E8D2B5]/35"
                        }`}
                      >
                        <span className="truncate">🔥 {s.title}</span>
                        <button
                          type="button"
                          onClick={(e) => deleteSession(s.id, e)}
                          title="Delete chat"
                          className="text-[#590907] opacity-0 hover:opacity-100 group-hover:opacity-75"
                        >
                          ✕
                        </button>
                      </div>
                    );
                  })}
                </div>
              </aside>
            )}

            {/* Main Chat Area */}
            <div className="flex flex-1 flex-col overflow-hidden">
              <div className="bg-[#590907] p-4 text-[#FAF6F0] sm:p-5">
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-3">
                    <button
                      type="button"
                      onClick={() => setSidebarOpen(!sidebarOpen)}
                      title="Menu & New Chat"
                      aria-label="Toggle chat menu"
                      className="rounded-xl border border-[#E8D2B5]/40 bg-white/10 px-3 py-1.5 text-sm font-bold text-[#FAF6F0] hover:bg-white/20"
                    >
                      ☰
                    </button>
                    <img
                      src="/fuel.png"
                      alt="Fuel AI Mentor"
                      className="h-10 w-10 rounded-2xl border-2 border-[#E8D2B5] bg-white object-cover shadow"
                    />
                    <div>
                      <h3 className="font-serif text-base font-extrabold leading-tight text-[#FAF6F0] sm:text-lg">
                        Fuel · AI Mentor
                      </h3>
                      <p className="text-xs text-[#E8D2B5]">
                        Startup Coach, Social Media Manager, Competitor Analyst &amp; more
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      stopFuelSpeech();
                      setOpen(false);
                    }}
                    className="rounded-full bg-[#E8D2B5] px-3.5 py-1.5 text-xs font-extrabold text-[#590907] hover:bg-[#FAF6F0]"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 space-y-4 overflow-y-auto bg-[#FAF6F0] p-4 sm:p-6">
                {msgs.length === 0 && (
                  <div className="mx-auto max-w-xl space-y-4 pt-4 text-center">
                    <div className="rounded-2xl border border-[#A5A79B]/70 bg-white p-4 text-sm text-[#2C2220] shadow-sm">
                      Ask <strong className="text-[#590907]">Fuel</strong> anything—from ₹0 startup
                      ideas and pricing to social media captions and competitor checks:
                    </div>
                    <div className="flex flex-col gap-2">
                      {STARTERS.map((s) => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => send(s)}
                          className="rounded-2xl border border-[#A5A79B]/70 bg-[#E8D2B5]/50 px-4 py-3 text-left text-xs font-extrabold text-[#590907] transition hover:bg-[#590907] hover:text-[#FAF6F0] sm:text-sm"
                        >
                          ✨ {s}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {msgs.map((m, i) => (
                  <div
                    key={i}
                    className={`rounded-2xl p-4 text-sm leading-relaxed whitespace-pre-wrap ${
                      m.role === "user"
                        ? "ml-auto max-w-lg bg-[#590907] text-[#FAF6F0] shadow"
                        : "mr-auto max-w-2xl border border-[#A5A79B]/70 bg-white text-[#2C2220] shadow-sm"
                    }`}
                  >
                    {m.role === "fuel" && (
                      <div className="mb-1.5 flex items-center justify-between gap-2 text-xs font-extrabold text-[#590907]">
                        <div className="flex items-center gap-2">
                          <img src="/fuel.png" alt="Fuel" className="h-5 w-5 rounded-full bg-[#FAF6F0]" />
                          <span>Fuel</span>
                        </div>
                        <div className="flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => speakFuelReply(m.text, { enabled: true })}
                            className="rounded-lg border border-[#A5A79B]/60 bg-[#FAF6F0] px-2 py-0.5 text-[11px] font-bold text-[#590907] hover:bg-[#E8D2B5]/60"
                          >
                            🔊 Listen
                          </button>
                          <button
                            type="button"
                            onClick={stopFuelSpeech}
                            className="rounded-lg border border-[#A5A79B]/60 bg-[#FAF6F0] px-2 py-0.5 text-[11px] font-bold text-[#3D312E] hover:bg-[#E8D2B5]/60"
                          >
                            ⏹
                          </button>
                        </div>
                      </div>
                    )}
                    {m.text}
                  </div>
                ))}

                {loading && (
                  <div className="flex items-center gap-2.5 text-sm font-bold text-[#590907]">
                    <img src="/fuel.png" alt="Thinking" className="h-7 w-7 animate-bounce rounded-full" />
                    <span>Fuel is crafting your response...</span>
                  </div>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  send(text);
                }}
                className="flex gap-3 border-t border-[#A5A79B]/60 bg-white p-4"
              >
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder="Ask Fuel anything about your idea, social posts, or next step..."
                  maxLength={500}
                  className="flex-1 rounded-2xl border border-[#A5A79B] bg-[#FAF6F0] px-4 py-3 text-sm font-medium text-[#2C2220] focus:border-[#590907] focus:outline-none"
                />
                <button
                  type="submit"
                  disabled={loading || !text.trim()}
                  className="rounded-2xl bg-[#590907] px-6 py-3 text-sm font-extrabold text-[#FAF6F0] shadow transition hover:bg-[#3E0605] disabled:opacity-50"
                >
                  Send →
                </button>
              </form>
            </div>
          </div>
        </div>
      )}

      {/* Floating Trigger */}
      <div className="fixed bottom-5 right-5 z-40 print:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2.5 rounded-full border-2 border-[#590907] bg-[#FAF6F0] p-1.5 pr-4 shadow-xl transition hover:scale-105"
        >
          <img src="/fuel.png" alt="Ask Fuel" className="h-14 w-14 rounded-full bg-white object-cover" />
          <div className="text-left">
            <p className="text-xs font-extrabold text-[#590907]">Ask Fuel</p>
            <p className="text-[11px] font-semibold text-[#3D312E]">Open AI Mentor</p>
          </div>
        </button>
      </div>
    </>
  );
}
