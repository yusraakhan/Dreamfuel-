"use client";

import { useEffect, useState } from "react";

type BlockType = "heading" | "text" | "todo" | "callout";

type WorkspaceBlock = {
  id: string;
  type: BlockType;
  content: string;
  checked?: boolean;
};

type WorkspacePage = {
  id: string;
  title: string;
  icon: string;
  updatedAt: string;
  blocks: WorkspaceBlock[];
};

const WORKSPACE_KEY = "dreamfuel_notion_workspace_v1";

const DEFAULT_PAGES: WorkspacePage[] = [
  {
    id: "page_launch_checklist",
    title: "My ₹0 Venture Launch Checklist",
    icon: "🚀",
    updatedAt: "Today",
    blocks: [
      { id: "b1", type: "heading", content: "Week 1: Validate Before Spending ₹1" },
      {
        id: "b2",
        type: "callout",
        content: "Rule #1: Collect 3 real customer pre-orders or signups before buying bulk materials.",
      },
      { id: "b3", type: "todo", content: "Complete Skill Discovery Aptitude Test", checked: true },
      { id: "b4", type: "todo", content: "Define 1 clear offer + unit price in ₹", checked: false },
      { id: "b5", type: "todo", content: "Share 1 behind-the-scenes process reel", checked: false },
    ],
  },
  {
    id: "page_pitch_notes",
    title: "Customer Feedback & Pitch Notes",
    icon: "💡",
    updatedAt: "Today",
    blocks: [
      { id: "p1", type: "heading", content: "What People Loved & Questions Asked" },
      {
        id: "p2",
        type: "text",
        content:
          "Jot down exact words customers use when describing their problem—use those exact phrases in your Instagram bio and flyers.",
      },
    ],
  },
];

export default function WorkspacePage() {
  const [pages, setPages] = useState<WorkspacePage[]>(DEFAULT_PAGES);
  const [activePageId, setActivePageId] = useState<string>(DEFAULT_PAGES[0].id);
  const [savedNotice, setSavedNotice] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(WORKSPACE_KEY);
      if (raw) {
        const parsed: WorkspacePage[] = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) {
          setPages(parsed);
          setActivePageId(parsed[0].id);
        }
      }
    } catch {}
  }, []);

  function savePages(next: WorkspacePage[]) {
    setPages(next);
    try {
      localStorage.setItem(WORKSPACE_KEY, JSON.stringify(next));
      setSavedNotice(true);
      setTimeout(() => setSavedNotice(false), 1400);
    } catch {}
  }

  const activePage = pages.find((p: WorkspacePage) => p.id === activePageId) || pages[0];

  function createPage() {
    const newPage: WorkspacePage = {
      id: `page_${Date.now()}`,
      title: "Untitled Venture Note",
      icon: "📝",
      updatedAt: "Just now",
      blocks: [
        { id: `blk_${Date.now()}_1`, type: "heading", content: "Key Action Plan" },
        { id: `blk_${Date.now()}_2`, type: "todo", content: "First milestone step", checked: false },
      ],
    };
    savePages([newPage, ...pages]);
    setActivePageId(newPage.id);
  }

  function deletePage(id: string, e: React.MouseEvent) {
    e.stopPropagation();
    if (pages.length <= 1) return;
    const filtered = pages.filter((p: WorkspacePage) => p.id !== id);
    savePages(filtered);
    if (activePageId === id) {
      setActivePageId(filtered[0].id);
    }
  }

  function updatePageTitle(title: string) {
    savePages(
      pages.map((p: WorkspacePage) =>
        p.id === activePage.id ? { ...p, title, updatedAt: "Just now" } : p
      )
    );
  }

  function addBlock(type: BlockType) {
    const newBlock: WorkspaceBlock = {
      id: `blk_${Date.now()}`,
      type,
      content:
        type === "heading"
          ? "New Section"
          : type === "callout"
          ? "Important reminder or customer insight..."
          : "",
      checked: false,
    };
    savePages(
      pages.map((p: WorkspacePage) =>
        p.id === activePage.id
          ? { ...p, updatedAt: "Just now", blocks: [...p.blocks, newBlock] }
          : p
      )
    );
  }

  function updateBlock(blockId: string, patch: Partial<WorkspaceBlock>) {
    savePages(
      pages.map((p: WorkspacePage) =>
        p.id === activePage.id
          ? {
              ...p,
              updatedAt: "Just now",
              blocks: p.blocks.map((b: WorkspaceBlock) =>
                b.id === blockId ? { ...b, ...patch } : b
              ),
            }
          : p
      )
    );
  }

  function removeBlock(blockId: string) {
    savePages(
      pages.map((p: WorkspacePage) =>
        p.id === activePage.id
          ? { ...p, blocks: p.blocks.filter((b: WorkspaceBlock) => b.id !== blockId) }
          : p
      )
    );
  }

  return (
    <div className="mx-auto max-w-6xl pb-14 text-[#2C2220]">
      <div className="grid min-h-[75vh] overflow-hidden rounded-3xl border border-[#A5A79B]/70 bg-white shadow-sm md:grid-cols-[260px_1fr]">
        <aside className="border-b border-[#A5A79B]/60 bg-[#FAF6F0] p-4 md:border-b-0 md:border-r">
          <div className="flex items-center justify-between">
            <span className="text-xs font-extrabold uppercase tracking-wider text-[#590907]">
              Dreamfuel Workspace
            </span>
            <button
              type="button"
              onClick={createPage}
              className="rounded-xl bg-[#590907] px-3 py-1.5 text-xs font-extrabold text-[#FAF6F0] hover:bg-[#3E0605]"
            >
              + Page
            </button>
          </div>

          <div className="mt-4 space-y-1.5">
            {pages.map((p: WorkspacePage) => {
              const selected = p.id === activePage.id;
              return (
                <div
                  key={p.id}
                  onClick={() => setActivePageId(p.id)}
                  className={`group flex cursor-pointer items-center justify-between gap-2 rounded-xl px-3 py-2.5 text-left text-xs transition ${
                    selected
                      ? "bg-[#E8D2B5]/75 font-extrabold text-[#590907] ring-1 ring-[#A5A79B]"
                      : "font-semibold text-[#2C2220] hover:bg-[#E8D2B5]/35"
                  }`}
                >
                  <span className="flex items-center gap-2 truncate">
                    <span>{p.icon}</span>
                    <span className="truncate">{p.title || "Untitled"}</span>
                  </span>
                  {pages.length > 1 && (
                    <button
                      type="button"
                      onClick={(e) => deletePage(p.id, e)}
                      title="Delete page"
                      className="opacity-0 text-[#590907] hover:opacity-100 group-hover:opacity-75"
                    >
                      ✕
                    </button>
                  )}
                </div>
              );
            })}
          </div>
        </aside>

        <section className="flex flex-col justify-between p-6 sm:p-8">
          <div className="space-y-5">
            <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[#A5A79B]/50 pb-4">
              <div className="flex flex-1 items-center gap-3">
                <span className="text-3xl">{activePage.icon}</span>
                <input
                  value={activePage.title}
                  onChange={(e) => updatePageTitle(e.target.value)}
                  className="w-full font-serif text-2xl font-extrabold text-[#590907] focus:outline-none sm:text-3xl"
                  placeholder="Page title..."
                />
              </div>
              <span className="rounded-full border border-[#A5A79B]/60 bg-[#FAF6F0] px-3 py-1 text-[11px] font-bold text-[#3D312E]">
                {savedNotice ? "✓ Saved to Studio" : `Synced · ${activePage.updatedAt}`}
              </span>
            </div>

            <div className="space-y-3">
              {activePage.blocks.map((block: WorkspaceBlock) => (
                <div key={block.id} className="group flex items-start gap-2.5">
                  {block.type === "heading" && (
                    <input
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                      placeholder="Section heading..."
                      className="w-full border-b border-[#A5A79B]/40 pb-1 font-serif text-lg font-extrabold text-[#590907] focus:border-[#590907] focus:outline-none"
                    />
                  )}

                  {block.type === "text" && (
                    <textarea
                      rows={2}
                      value={block.content}
                      onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                      placeholder="Write your notes, ideas, or supplier contacts..."
                      className="w-full rounded-xl border border-[#A5A79B]/50 bg-[#FAF6F0]/60 p-3 text-sm leading-relaxed text-[#2C2220] focus:border-[#590907] focus:outline-none"
                    />
                  )}

                  {block.type === "todo" && (
                    <div className="flex w-full items-center gap-3 rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-3.5 py-2.5">
                      <input
                        type="checkbox"
                        checked={Boolean(block.checked)}
                        onChange={(e) => updateBlock(block.id, { checked: e.target.checked })}
                        className="h-4 w-4 accent-[#590907]"
                      />
                      <input
                        value={block.content}
                        onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                        placeholder="To-do task..."
                        className={`w-full bg-transparent text-sm font-semibold focus:outline-none ${
                          block.checked ? "line-through text-[#6E625E]" : "text-[#2C2220]"
                        }`}
                      />
                    </div>
                  )}

                  {block.type === "callout" && (
                    <div className="flex w-full items-start gap-3 rounded-2xl border border-[#A5A79B] bg-[#E8D2B5]/55 p-3.5">
                      <span className="text-base">📌</span>
                      <textarea
                        rows={2}
                        value={block.content}
                        onChange={(e) => updateBlock(block.id, { content: e.target.value })}
                        className="w-full bg-transparent text-xs font-bold leading-relaxed text-[#590907] focus:outline-none sm:text-sm"
                      />
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => removeBlock(block.id)}
                    title="Delete block"
                    className="mt-2 rounded-lg px-2 py-1 text-xs font-bold text-[#6E625E] opacity-0 transition hover:bg-[#FAF6F0] hover:text-[#590907] group-hover:opacity-100"
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-2 border-t border-[#A5A79B]/50 pt-4">
            <span className="text-xs font-extrabold text-[#3D312E]">+ Add Block:</span>
            <button
              type="button"
              onClick={() => addBlock("heading")}
              className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-1.5 text-xs font-extrabold text-[#590907] hover:bg-[#E8D2B5]/60"
            >
              H Heading
            </button>
            <button
              type="button"
              onClick={() => addBlock("todo")}
              className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-1.5 text-xs font-extrabold text-[#590907] hover:bg-[#E8D2B5]/60"
            >
              ☑ Checklist
            </button>
            <button
              type="button"
              onClick={() => addBlock("text")}
              className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-1.5 text-xs font-extrabold text-[#590907] hover:bg-[#E8D2B5]/60"
            >
              ¶ Note
            </button>
            <button
              type="button"
              onClick={() => addBlock("callout")}
              className="rounded-xl border border-[#A5A79B] bg-[#FAF6F0] px-3 py-1.5 text-xs font-extrabold text-[#590907] hover:bg-[#E8D2B5]/60"
            >
              📌 Callout
            </button>
          </div>
        </section>
      </div>
    </div>
  );
}