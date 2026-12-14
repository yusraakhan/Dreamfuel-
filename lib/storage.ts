"use client";

import { supabase } from "./supabase";
import type {
  Roadmap,
  SavedRoadmap,
  UserInput,
  ChatThread,
} from "./types";

/**
 * Save/load roadmaps and progress.
 * - Always saves in the browser (localStorage), so it works with no account.
 * - If the user is logged in AND Supabase is configured, it also saves to the database.
 */

const KEY = "venture_roadmaps";
const PROGRESS_KEY = "venture_progress";

function readLocal(): SavedRoadmap[] {
  try {
    return JSON.parse(localStorage.getItem(KEY) || "[]");
  } catch {
    return [];
  }
}
function writeLocal(list: SavedRoadmap[]) {
  try {
    localStorage.setItem(KEY, JSON.stringify(list));
  } catch {}
}
function readProgress(): Record<string, number[]> {
  try {
    return JSON.parse(localStorage.getItem(PROGRESS_KEY) || "{}");
  } catch {
    return {};
  }
}
function writeProgress(p: Record<string, number[]>) {
  try {
    localStorage.setItem(PROGRESS_KEY, JSON.stringify(p));
  } catch {}
}

async function currentUserId(): Promise<string | null> {
  if (!supabase) return null;
  const { data } = await supabase.auth.getSession();
  return data.session?.user.id ?? null;
}


export async function saveRoadmap(input: UserInput, result: Roadmap): Promise<SavedRoadmap> {
  const item: SavedRoadmap = {
    id: crypto.randomUUID(),
    input,
    result,
    created_at: new Date().toISOString(),
  };

  // Save locally first so the roadmap is immediately available.
  writeLocal([item, ...readLocal()]);

  // Sync to Supabase in the background without blocking navigation.
  void (async () => {
    try {
      const uid = await currentUserId();

      if (uid && supabase) {
        const { error } = await supabase
          .from("roadmaps")
          .insert({
            id: item.id,
            user_id: uid,
            input: item.input,
            result: item.result,
          });

        if (error) {
          console.warn("Could not save to Supabase:", error.message);
        }
      }
    } catch (error) {
      console.warn("Supabase background sync failed:", error);
    }
  })();

  return item;
}

export async function listRoadmaps(): Promise<SavedRoadmap[]> {
  const local = readLocal();
  const uid = await currentUserId();
  if (!uid || !supabase) return local;

  const { data, error } = await supabase
    .from("roadmaps")
    .select("id, input, result, created_at")
    .order("created_at", { ascending: false });
  if (error || !data) return local;

  const map = new Map<string, SavedRoadmap>();
  for (const r of local) map.set(r.id, r);
  for (const r of data as SavedRoadmap[]) map.set(r.id, r);
  return [...map.values()].sort((a, b) => b.created_at.localeCompare(a.created_at));
}

export async function getRoadmap(id: string): Promise<SavedRoadmap | null> {
  const found = readLocal().find((r) => r.id === id);
  if (found) return found;

  const uid = await currentUserId();
  if (!uid || !supabase) return null;
  const { data } = await supabase
    .from("roadmaps")
    .select("id, input, result, created_at")
    .eq("id", id)
    .maybeSingle();
  return (data as SavedRoadmap) ?? null;
}

export async function deleteRoadmap(id: string): Promise<void> {
  writeLocal(readLocal().filter((r) => r.id !== id));
  const p = readProgress();
  delete p[id];
  writeProgress(p);

  const uid = await currentUserId();
  if (uid && supabase) await supabase.from("roadmaps").delete().eq("id", id);
}

/** Returns the list of completed step indexes for a roadmap. */
export async function getProgress(roadmapId: string): Promise<number[]> {
  const done = new Set<number>(readProgress()[roadmapId] ?? []);
  const uid = await currentUserId();
  if (uid && supabase) {
    const { data } = await supabase
      .from("progress")
      .select("step_index, done")
      .eq("roadmap_id", roadmapId);
    data?.forEach((row) => row.done && done.add(row.step_index));
  }
  return [...done].sort((a, b) => a - b);
}

export async function setStepDone(roadmapId: string, stepIndex: number, done: boolean): Promise<void> {
  const p = readProgress();
  const current = new Set(p[roadmapId] ?? []);
  if (done) current.add(stepIndex);
  else current.delete(stepIndex);
  p[roadmapId] = [...current];
  writeProgress(p);

  const uid = await currentUserId();
  if (uid && supabase) {
    const { error } = await supabase
      .from("progress")
      .upsert({ roadmap_id: roadmapId, user_id: uid, step_index: stepIndex, done }, { onConflict: "roadmap_id,step_index" });
    if (error) console.warn("Could not save progress:", error.message);
  }
}


/** After login: upload roadmaps, progress, and local chats made while logged out. */
export async function syncLocalToAccount(): Promise<number> {
  const uid = await currentUserId();
  if (!uid || !supabase) return 0;

  // Sync local roadmaps
  const local = readLocal();
  let syncedRoadmaps = 0;

  if (local.length > 0) {
    const { data: existing, error: existingError } = await supabase
      .from("roadmaps")
      .select("id");

    if (existingError) {
      console.warn("Could not check existing roadmaps:", existingError.message);
    } else {
      const have = new Set((existing ?? []).map((r: { id: string }) => r.id));
      const fresh = local.filter((r) => !have.has(r.id));

      if (fresh.length > 0) {
        const { error } = await supabase.from("roadmaps").insert(
          fresh.map((r) => ({
            id: r.id,
            user_id: uid,
            input: r.input,
            result: r.result,
            created_at: r.created_at,
          }))
        );

        if (error) {
          console.warn("Roadmap sync failed:", error.message);
        } else {
          syncedRoadmaps = fresh.length;

          const prog = readProgress();
          const rows = fresh.flatMap((r) =>
            (prog[r.id] ?? []).map((i) => ({
              roadmap_id: r.id,
              user_id: uid,
              step_index: i,
              done: true,
            }))
          );

          if (rows.length) {
            const { error: progressError } = await supabase
              .from("progress")
              .upsert(rows, { onConflict: "roadmap_id,step_index" });

            if (progressError) {
              console.warn("Progress sync failed:", progressError.message);
            }
          }
        }
      }
    }
  }

  // Sync local Fuel chats that are not already in this account.
  const localChats = readLocalChats();

  if (localChats.length > 0) {
    const { data: existingChats, error: chatCheckError } = await supabase
      .from("chat_threads")
      .select("id");

    if (chatCheckError) {
      console.warn("Could not check existing chats:", chatCheckError.message);
    } else {
      const haveChats = new Set(
        (existingChats ?? []).map((chat: { id: string }) => chat.id)
      );

      const freshChats = localChats.filter((chat) => !haveChats.has(chat.id));

      if (freshChats.length > 0) {
        const { error } = await supabase.from("chat_threads").insert(
          freshChats.map((chat) => ({
            id: chat.id,
            user_id: uid,
            title: chat.title,
            mode: chat.mode,
            messages: chat.messages,
            created_at: chat.created_at,
            updated_at: chat.updated_at,
          }))
        );

        if (error) {
          console.warn("Chat sync failed:", error.message);
        }
      }
    }
  }

  return syncedRoadmaps;
}


export async function isLoggedIn(): Promise<boolean> {
  return (await currentUserId()) !== null;
}
// --- Fuel Chat History ---

const CHAT_KEY = "dreamfuel_chat_threads";

function readLocalChats(): ChatThread[] {
  try {
    return JSON.parse(localStorage.getItem(CHAT_KEY) || "[]");
  } catch {
    return [];
  }
}

function writeLocalChats(chats: ChatThread[]) {
  try {
    localStorage.setItem(CHAT_KEY, JSON.stringify(chats));
  } catch (error) {
    console.warn("Could not save chats locally:", error);
  }
}

export async function listChatThreads(): Promise<ChatThread[]> {
  const local = readLocalChats();
  const uid = await currentUserId();

  if (!uid || !supabase) return local;

  const { data, error } = await supabase
    .from("chat_threads")
    .select("id, title, mode, messages, created_at, updated_at")
    .order("updated_at", { ascending: false });

  if (error || !data) return local;

  const chats = new Map<string, ChatThread>();
  local.forEach((chat) => chats.set(chat.id, chat));
  (data as ChatThread[]).forEach((chat) => chats.set(chat.id, chat));

  return [...chats.values()].sort((a, b) =>
    b.updated_at.localeCompare(a.updated_at)
  );
}

export async function saveChatThread(thread: ChatThread): Promise<void> {
  const chats = readLocalChats();
  const updated = [thread, ...chats.filter((chat) => chat.id !== thread.id)];

  writeLocalChats(updated);

  const uid = await currentUserId();

  if (!uid || !supabase) return;

  const { error } = await supabase.from("chat_threads").upsert(
    {
      id: thread.id,
      user_id: uid,
      title: thread.title,
      mode: thread.mode,
      messages: thread.messages,
      created_at: thread.created_at,
      updated_at: thread.updated_at,
    },
    { onConflict: "id" }
  );

  if (error) {
    console.warn("Could not sync chat to Supabase:", error.message);
  }
}

export async function deleteChatThread(id: string): Promise<void> {
  writeLocalChats(readLocalChats().filter((chat) => chat.id !== id));

  const uid = await currentUserId();

  if (uid && supabase) {
    const { error } = await supabase
      .from("chat_threads")
      .delete()
      .eq("id", id);

    if (error) {
      console.warn("Could not delete chat from Supabase:", error.message);
    }
  }
}