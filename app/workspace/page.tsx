"use client";

import { useEffect, useState } from "react";

type NoteItem = {
  id: string;
  title: string;
  category: "Launch Checklist" | "Supplier Note" | "Customer Feedback" | "Pitch Draft";
  content: string;
  updatedAt: string;
};

const STORAGE_KEY = "dreamfuel_founder_workspace_v1";

const DEFAULT_NOTES: NoteItem[] = [
  {
    id: "w-1",
    title: "First 3 Orders Launch Checklist",
    category: "Launch Checklist",
    content:
      "1. Pick 1 clear micro-offer.\n2. Share 2 behind-the-scenes posts.\n3. Confirm parent/guardian UPI before taking payments.",
    updatedAt: "Starter Template",
  },
];

export default function WorkspacePage() {
  const [notes, setNotes] = useState<NoteItem[]>(DEFAULT_NOTES);
  const [title, setTitle] = useState("");
  const [category, setCategory] = useState<NoteItem["category"]>("Launch Checklist");
  const [content, setContent] = useState("");

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) setNotes(parsed);
      }
    } catch {}
  }, []);

  function saveNotes(next: NoteItem[]) {
    setNotes(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {}
  }

  function addNote(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !content.trim()) return;
    const item: NoteItem = {
      id: Date.now().toString(),
      title: title.trim(),
      category,
      content: content.trim(),
      updatedAt: new Date().toLocaleDateString(),
    };
    saveNotes([item, ...notes]);
    setTitle("");
    setContent("");
  }

  function removeNote(id: string) {
    saveNotes(notes.filter((n) => n.id !== id));
  }

  return (
    <main className="mx-auto max-w-4xl space-y-6 pb-16 text-[#2C2220]">
      <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] px-6 py-8 text-center shadow-sm">
        <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-3.5 py-1 text-xs font-bold text-[#590907]">
          Toolkit · Founder Workspace
        </span>
        <h1 className="mt-2 font-serif text-3xl font-extrabold text-[#590907]">
          Founder Workspace
        </h1>
        <p className="mx-auto mt-2 max-w-2xl text-sm text-[#3D312E]">
          Keep your launch checklists, supplier contacts, customer feedback, and pitch drafts in one
          private studio.
        </p>
      </div>

      <form
        onSubmit={addNote}
        className="space-y-4 rounded-3xl border border-[#A5A79B]/70 bg-white p-6 shadow-sm"
      >
        <div className="grid gap-3 sm:grid-cols-2">
          <input
            type="text"
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Note title (e.g., Print shop quotes)"
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-4 py-2.5 text-sm outline-none focus:border-[#590907]"
          />
          <select
            value={category}
            onChange={(e) => setCategory(e.target.value as NoteItem["category"])}
            className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-4 py-2.5 text-sm outline-none focus:border-[#590907]"
          >
            <option value="Launch Checklist">Launch Checklist</option>
            <option value="Supplier Note">Supplier Note</option>
            <option value="Customer Feedback">Customer Feedback</option>
            <option value="Pitch Draft">Pitch Draft</option>
          </select>
        </div>

        <textarea
          rows={4}
          value={content}
          onChange={(e) => setContent(e.target.value)}
          placeholder="Write your notes, checklists, or customer feedback..."
          className="w-full rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-4 py-3 text-sm outline-none focus:border-[#590907]"
        />

        <button type="submit" className="btn-primary text-sm">
          Save Workspace Note
        </button>
      </form>

      <div className="grid gap-4 sm:grid-cols-2">
        {notes.map((note) => (
          <div
            key={note.id}
            className="flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-5 shadow-sm"
          >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full border border-[#A5A79B] bg-[#E8D2B5]/55 px-2.5 py-0.5 text-[11px] font-bold text-[#590907]">
                  {note.category}
                </span>
                <span className="text-[11px] text-[#3D312E]">{note.updatedAt}</span>
              </div>
              <h3 className="mt-2 font-serif text-lg font-extrabold text-[#590907]">
                {note.title}
              </h3>
              <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-[#2C2220]">
                {note.content}
              </p>
            </div>
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={() => removeNote(note.id)}
                className="text-xs font-bold text-[#590907] hover:underline"
              >
                Remove
              </button>
            </div>
          </div>
        ))}
      </div>
    </main>
  );
}
