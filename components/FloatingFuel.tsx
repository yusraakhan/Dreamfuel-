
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
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end print:hidden">
      {open && (
        <div className="mb-3 w-[min(92vw,28rem)] overflow-hidden rounded-3xl border-2 border-[#641E35] bg-white shadow-2xl">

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
                  <h3 className="text-sm font-extrabold leading-tight">
                    Fuel · Multi-Mode AI
                  </h3>
                  <p className="text-[11px] text-orange-100">
                    Coach · Social Mgr · Competitor Intel
                  </p>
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

            {/* Chat controls */}
            <div className="mt-3 flex gap-2">
              <button
                type="button"
                onClick={startNewChat}
                className="flex-1 rounded-xl bg-white px-3 py-2 text-xs font-bold text-[#641E35] hover:bg-orange-50"
              >
                + New Chat
              </button>

              <button
                type="button"
                onClick={() => setHistoryOpen(!historyOpen)}
                className="flex-1 rounded-xl border border-white/40 bg-white/15 px-3 py-2 text-xs font-bold text-white hover:bg-white/25"
              >
                {historyOpen ? "← Back to Chat" : "☰ History"}
              </button>
            </div>

            {/* Mode Switcher */}
            {!historyOpen && (
              <div className="mt-3 grid grid-cols-3 gap-1 rounded-xl bg-black/20 p-1">
                {MODES.map((m) => (
                  <button
                    key={m.id}
                    type="button"
                    onClick={() => changeMode(m.id)}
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
            )}
          </div>

          {/* History Sidebar */}
          {historyOpen ? (
            <div className="max-h-80 min-h-52 space-y-2 overflow-y-auto bg-slate-50 p-3.5">
              <h4 className="mb-3 text-sm font-extrabold text-[#641E35]">
                Your Chat History
              </h4>

              {!ready ? (
                <p className="text-xs text-slate-500">Loading conversations...</p>
              ) : threads.length === 0 ? (
                <p className="rounded-xl bg-white p-4 text-center text-xs text-slate-500">
                  No conversations yet. Start a new chat!
                </p>
              ) : (
                threads.map((thread) => (
                  <div
                    key={thread.id}
                    className="flex items-center gap-2 rounded-xl border border-slate-200 bg-white p-3 shadow-sm"
                  >
                    <button
                      type="button"
                      onClick={() => openChat(thread)}
                      className="min-w-0 flex-1 text-left"
                    >
                      <p className="truncate text-xs font-bold text-slate-800">
                        {thread.title}
                      </p>
                      <p className="mt-1 text-[10px] text-slate-500">
                        {MODES.find((m) => m.id === thread.mode)?.label} ·{" "}
                        {new Date(thread.updated_at).toLocaleDateString()}
                      </p>
                    </button>

                    <button
                      type="button"
                      onClick={() => void removeChat(thread.id)}
                      title="Delete conversation"
                      className="rounded-lg px-2 py-1 text-xs font-bold text-red-500 hover:bg-red-50"
                    >
                      Delete
                    </button>
                  </div>
                ))
              )}
            </div>
          ) : (
            <>
              {/* Chat Body */}
              <div className="max-h-72 min-h-44 space-y-2.5 overflow-y-auto bg-slate-50 p-3.5">
                {!ready && (
                  <p className="text-xs text-slate-500">
                    Loading chat history...
                  </p>
                )}

                {msgs.length === 0 && ready && (
                  <div className="space-y-2">
                    <p className="rounded-2xl bg-white p-3 text-xs text-slate-700 shadow-sm">
                      Active Mode: <strong>{activeMode.label}</strong>. Pick a
                      prompt or type below:
                    </p>

                    <div className="flex flex-wrap gap-1.5">
                      {activeMode.starters.map((starter) => (
                        <button
                          key={starter}
                          type="button"
                          onClick={() => void send(starter)}
                          className="rounded-full border border-[#D8CBDD] bg-[#F1ECF6] px-3 py-1 text-xs font-semibold text-[#641E35] hover:bg-[#641E35] hover:text-white"
                        >
                          {starter}
                        </button>
                      ))}
                    </div>
                  </div>
                )}

                {msgs.map((m, i) => (
                  <div
                    key={`${m.created_at}-${i}`}
                    className={`whitespace-pre-wrap rounded-2xl p-3 text-xs ${
                      m.role === "user"
                        ? "ml-8 bg-[#641E35] text-white"
                        : "mr-4 border border-slate-100 bg-white text-slate-800 shadow-sm"
                    }`}
                  >
                    {m.text}
                  </div>
                ))}

                {loading && (
                  <p className="text-xs font-semibold text-[#641E35]">
                    Fuel is analyzing...
                  </p>
                )}
              </div>

              {/* Input */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void send(text);
                }}
                className="flex gap-2 border-t bg-white p-3"
              >
                <input
                  value={text}
                  onChange={(e) => setText(e.target.value)}
                  placeholder={activeMode.placeholder}
                  maxLength={350}
                  disabled={!ready || loading}
                  className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs focus:outline-none focus:ring-2 focus:ring-[#641E35]"
                />

                <button
                  type="submit"
                  disabled={!ready || loading || !text.trim()}
                  className="rounded-xl bg-orange-500 px-3.5 py-2 text-xs font-bold text-white hover:bg-orange-600 disabled:opacity-50"
                >
                  Send
                </button>
              </form>
            </>
          )}
        </div>
      )}

      {/* Floating Fuel Button */}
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
          <p className="text-[11px] font-medium text-slate-500">3 AI Modes</p>
        </div>
      </button>
    </div>
  );
}
