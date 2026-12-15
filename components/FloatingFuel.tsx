
"use client";

import { useEffect, useState } from "react";
import type { ChatMessage, ChatThread, FuelMode } from "@/lib/types";
import {
  listChatThreads,
  saveChatThread,
  deleteChatThread,
} from "@/lib/storage";

const MODES: {
  id: FuelMode;
  label: string;
  placeholder: string;
  starters: string[];
}[] = [
const MODES: { id: FuelMode; label: string; desc: string; placeholder: string; starters: string[] }[] = [
  {
    id: "coach",
    label: "🎯 Startup Coach",
    desc: "Step-by-step execution, pricing, and student-friendly business guidance",
    placeholder: "Ask Fuel anything about your idea, pricing, or next step...",
    starters: [
      "Give me 3 ₹0 business ideas I can start this weekend",
      "How do I get my first 5 paying customers safely?",
      "Help me price my handmade / digital product",
    ],
  },
  {
    id: "social",
    label: "📱 Social Media Mgr",
    desc: "Viral Reel hooks, ready-to-post captions, hashtags & ₹0 shoot ideas",
    placeholder: "Describe your product or offer for captions & Reel scripts...",
    starters: [
      "Write an Instagram Reel script & caption for my product",
      "Give me 3 scroll-stopping hooks for college students",
      "Plan a 5-day zero-budget Instagram launch strategy",
    ],
  },
  {
    id: "competitor",
    label: "⚔️ Competitor Intel",
    desc: "Side-by-side comparison tables & how your small brand can win",
    placeholder: "Name 2–3 competitors or your niche to compare...",
    starters: [
      "Compare local home bakers vs big commercial bakeries",
      "Compare custom handmade crafts vs mass-market stores",
      "Compare student tutoring vs big ed-tech apps",
    ],
  },
];

export default function FloatingFuel() {
  const [open, setOpen] = useState(false);
  const [mode, setMode] = useState<FuelMode>("coach");
  const [msgs, setMsgs] = useState<ChatMessage[]>([]);
  const [threads, setThreads] = useState<ChatThread[]>([]);
  const [activeThreadId, setActiveThreadId] = useState<string | null>(null);
  const [historyOpen, setHistoryOpen] = useState(false);
  const [text, setText] = useState("");
  const [loading, setLoading] = useState(false);
  const [ready, setReady] = useState(false);

  const activeMode = MODES.find((m) => m.id === mode) || MODES[0];

  // Load saved conversations when Fuel opens for the first time.
  useEffect(() => {
    let cancelled = false;

    async function loadChats() {
      try {
        const saved = await listChatThreads();

        if (!cancelled) {
          setThreads(saved);
        }
      } catch (error) {
        console.warn("Could not load chat history:", error);
      } finally {
        if (!cancelled) setReady(true);
      }
    }

    void loadChats();

    return () => {
      cancelled = true;
    };
  }, []);

  function persistThread(thread: ChatThread) {
    setThreads((previous) =>
      [thread, ...previous.filter((item) => item.id !== thread.id)].sort(
        (a, b) => b.updated_at.localeCompare(a.updated_at)
      )
    );

    void saveChatThread(thread);
  }

  function startNewChat() {
    setMsgs([]);
    setMode("coach");
    setActiveThreadId(null);
    setText("");
    setHistoryOpen(false);
  }

  function openChat(thread: ChatThread) {
    setActiveThreadId(thread.id);
    setMsgs(thread.messages);
    setMode(thread.mode);
    setText("");
    setHistoryOpen(false);
  }

  async function removeChat(id: string) {
    await deleteChatThread(id);

    setThreads((previous) => previous.filter((thread) => thread.id !== id));

    if (activeThreadId === id) {
      startNewChat();
    }
  }

  function changeMode(nextMode: FuelMode) {
    setMode(nextMode);

    if (activeThreadId) {
      const existing = threads.find(
        (thread) => thread.id === activeThreadId
      );

      if (existing) {
        persistThread({
          ...existing,
          mode: nextMode,
          updated_at: new Date().toISOString(),
        });
      }
    }
  }

  async function send(q: string) {
    const message = q.trim();
    if (!message || loading || !ready) return;

    const now = new Date().toISOString();
    const existingThread = threads.find(
      (thread) => thread.id === activeThreadId
    );

    const threadId = activeThreadId || crypto.randomUUID();

    const userMessage: ChatMessage = {
      role: "user",
      text: message,
      created_at: now,
    };

    const nextMessages = [...msgs, userMessage];

    const thread: ChatThread = {
      id: threadId,
      title:
        existingThread?.title ||
        (message.length > 42 ? message.slice(0, 42) + "..." : message),
      mode,
      messages: nextMessages,
      created_at: existingThread?.created_at || now,
      updated_at: now,
    };

    setMsgs(nextMessages);
    setActiveThreadId(threadId);
    setText("");
    setHistoryOpen(false);
    setLoading(true);

    persistThread(thread);

    try {
      const res = await fetch("/api/mentor", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message,
          mode,
          history: msgs.slice(-6).map(({ role, text }) => ({
            role,
            text,
          })),
          summary: "Student using DreamFuel global assistant.",
        }),
      });

      const data = await res.json();

      const fuelMessage: ChatMessage = {
        role: "fuel",
        text: res.ok
          ? data.reply
          : data.error || "Fuel is busy right now.",
        created_at: new Date().toISOString(),
      };

      const completedMessages = [...nextMessages, fuelMessage];

      setMsgs(completedMessages);

      persistThread({
        ...thread,
        messages: completedMessages,
        updated_at: new Date().toISOString(),
      });
    } catch {
      const errorMessage: ChatMessage = {
        role: "fuel",
        text: "Network error. Please try again.",
        created_at: new Date().toISOString(),
      };

      const completedMessages = [...nextMessages, errorMessage];

      setMsgs(completedMessages);

      persistThread({
        ...thread,
        messages: completedMessages,
        updated_at: new Date().toISOString(),
      });
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Full-Size Centered Modal when Open */}
      {open && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-3 backdrop-blur-sm sm:p-6 print:hidden"
          onClick={() => setOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex h-[85vh] w-full max-w-3xl flex-col overflow-hidden rounded-3xl border-2 border-[#641E35] bg-white shadow-2xl"
          >
            {/* Spacious Gradient Header */}
            <div className="bg-gradient-to-r from-[#641E35] to-orange-600 p-4 text-white sm:p-5">
              <div className="flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src="/fuel.png"
                    alt="Fuel AI Mentor"
                    className="h-12 w-12 rounded-2xl border-2 border-white bg-white object-cover shadow sm:h-14 sm:w-14"
                  />
                  <div>
                    <h3 className="text-base font-extrabold leading-tight sm:text-lg">
                      Fuel · AI Mentor & Growth Studio
                    </h3>
                    <p className="text-xs text-orange-100">{activeMode.desc}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  {msgs.length > 0 && (
                    <button
                      type="button"
                      onClick={() => setMsgs([])}
                      className="rounded-full bg-white/15 px-3 py-1.5 text-xs font-bold hover:bg-white/25"
                    >
                      New Chat
                    </button>
                  )}
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close Fuel AI"
                    className="rounded-full bg-white/20 px-3 py-1.5 text-xs font-extrabold hover:bg-white/30"
                  >
                    ✕ Close
                  </button>
                </div>
              </div>

              {/* Large Mode Switcher Tabs */}
              <div className="mt-4 grid grid-cols-3 gap-2 rounded-2xl bg-black/20 p-1.5">
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => setMode(m.id)}
                    className={`rounded-xl py-2 text-xs font-extrabold transition sm:text-sm ${
                      mode === m.id
                        ? "bg-white text-[#641E35] shadow-md"
                        : "text-white/90 hover:bg-white/10"
                    }`}
                  >
                    {m.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Large Scrollable Chat Area */}
            <div className="flex-1 space-y-4 overflow-y-auto bg-slate-50 p-4 sm:p-6">
              {msgs.length === 0 && (
                <div className="mx-auto max-w-xl space-y-4 pt-4 text-center">
                  <div className="rounded-2xl border border-[#D8CBDD] bg-white p-4 text-sm text-slate-700 shadow-sm">
                    You are in <strong className="text-[#641E35]">{activeMode.label}</strong> mode. Pick a quick prompt below or ask your own question:
                  </div>
                  <div className="flex flex-col gap-2">
                    {activeMode.starters.map((s) => (
                      <button
                        key={s}
                        type="button"
                        onClick={() => send(s)}
                        className="rounded-2xl border border-[#D8CBDD] bg-[#F1ECF6] px-4 py-3 text-left text-xs font-bold text-[#641E35] transition hover:bg-[#641E35] hover:text-white sm:text-sm"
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
                      ? "ml-auto max-w-lg bg-[#641E35] text-white shadow"
                      : "mr-auto max-w-2xl border border-[#D8CBDD] bg-white text-slate-800 shadow-sm"
                  }`}
                >
                  {m.role === "fuel" && (
                    <div className="mb-1.5 flex items-center gap-2 text-xs font-extrabold text-[#641E35]">
                      <img src="/fuel.png" alt="Fuel" className="h-5 w-5 rounded-full bg-orange-50" />
                      <span>Fuel ({activeMode.label})</span>
                    </div>
                  )}
                  {m.text}
                </div>
              ))}

              {loading && (
                <div className="flex items-center gap-2.5 text-sm font-bold text-[#641E35]">
                  <img src="/fuel.png" alt="Thinking" className="h-7 w-7 animate-bounce rounded-full" />
                  <span>Fuel is crafting your response...</span>
                </div>
              )}
            </div>

            {/* Spacious Input Bar */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(text);
              }}
              className="flex gap-3 border-t border-[#D8CBDD] bg-white p-4"
            >
              <input
                value={text}
                onChange={(e) => setText(e.target.value)}
                placeholder={activeMode.placeholder}
                maxLength={500}
                className="flex-1 rounded-2xl border border-[#D8CBDD] px-4 py-3 text-sm focus:outline-none focus:ring-2 focus:ring-[#641E35]"
              />
              <button
                type="submit"
                disabled={loading || !text.trim()}
                className="rounded-2xl bg-orange-500 px-6 py-3 text-sm font-extrabold text-white shadow transition hover:bg-orange-600 disabled:opacity-50"
              >
                Send →
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Floating Trigger Pill (Bottom-Right) */}
      <div className="fixed bottom-5 right-5 z-40 print:hidden">
        <button
          type="button"
          onClick={() => setOpen(true)}
          className="group flex items-center gap-2.5 rounded-full border-2 border-[#641E35] bg-white p-1.5 pr-4 shadow-xl transition hover:scale-105"
        >
          <img src="/fuel.png" alt="Ask Fuel" className="h-14 w-14 rounded-full bg-orange-50 object-cover" />
          <div className="text-left">
            <p className="text-xs font-extrabold text-[#641E35]">Ask Fuel</p>
            <p className="text-[11px] font-medium text-slate-500">Open AI Studio</p>
          </div>
        </button>
      </div>
    </>
  );
}
