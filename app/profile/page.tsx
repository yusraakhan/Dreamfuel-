"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const LOCAL_AUTH_KEY = "dreamfuel_local_user";

export default function ProfilePage() {
  const router = useRouter();
  const [name, setName] = useState("Young Founder");
  const [email, setEmail] = useState("");
  const [mode, setMode] = useState<"cloud" | "local">("local");

  useEffect(() => {
    async function load() {
      if (supabase) {
        const { data } = await supabase.auth.getUser();
        if (data.user) {
          setEmail(data.user.email ?? "");
          setName(
            (data.user.user_metadata?.full_name as string) ||
              data.user.email?.split("@")[0] ||
              "Young Founder"
          );
          setMode("cloud");
          return;
        }
      }
      try {
        const raw = localStorage.getItem(LOCAL_AUTH_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setEmail(parsed?.email ?? "");
          setName(parsed?.name || parsed?.email?.split("@")[0] || "Young Founder");
          setMode("local");
        }
      } catch {}
    }
    load();
  }, []);

  async function handleSignOut() {
    if (supabase) {
      await supabase.auth.signOut().catch(() => {});
    }
    try {
      localStorage.removeItem(LOCAL_AUTH_KEY);
    } catch {}
    window.dispatchEvent(new Event("dreamfuel-auth-change"));
    router.push("/");
  }

  const initial = (name || email || "U").trim().charAt(0).toUpperCase();

  return (
    <main className="mx-auto max-w-4xl space-y-8 pb-16 text-[#2C2220]">
      {/* Profile Header */}
      <section className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-6 shadow-sm sm:p-8">
        <div className="flex flex-wrap items-center gap-5">
          <div className="flex h-16 w-16 items-center justify-center rounded-full border-2 border-[#590907] bg-[#590907] font-serif text-2xl font-extrabold text-[#FAF6F0] shadow">
            {initial}
          </div>
          <div className="flex-1">
            <span className="inline-block rounded-full border border-[#A5A79B] bg-[#E8D2B5]/60 px-3 py-0.5 text-[11px] font-bold text-[#590907]">
              {mode === "cloud" ? "Cloud-Synced Account" : "Studio Profile"}
            </span>
            <h1 className="mt-1.5 font-serif text-2xl font-extrabold text-[#590907] sm:text-3xl">
              {name}
            </h1>
            <p className="text-sm font-semibold text-[#3D312E]">
              {email || "No email added"}
            </p>
          </div>
        </div>
      </section>

      {/* Quick Access: My Studio, Documents & About */}
      <section className="grid gap-5 md:grid-cols-3">
        <Link
          href="/dashboard"
          className="group flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm transition hover:border-[#590907]"
        >
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8D2B5]/70 text-lg">
              📊
            </span>
            <h2 className="mt-3 font-serif text-lg font-extrabold text-[#590907]">
              My Studio
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#3D312E]">
              Open your saved roadmaps, XP level, streaks, and badges.
            </p>
          </div>
          <span className="mt-4 text-xs font-extrabold text-[#590907] group-hover:underline">
            Open My Studio →
          </span>
        </Link>

        <div className="flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm">
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8D2B5]/70 text-lg">
              📄
            </span>
            <h2 className="mt-3 font-serif text-lg font-extrabold text-[#590907]">
              Documents
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#3D312E]">
              Access your safety rules and downloadable progress records.
            </p>
          </div>
          <div className="mt-4 flex flex-col gap-2">
            <Link
              href="/safety"
              className="rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-3 py-2 text-xs font-extrabold text-[#590907] transition hover:bg-[#E8D2B5]/60"
            >
              🛡️ Launch Safety Guide →
            </Link>
            <Link
              href="/certificate"
              className="rounded-xl border border-[#A5A79B]/60 bg-[#FAF6F0] px-3 py-2 text-xs font-extrabold text-[#590907] transition hover:bg-[#E8D2B5]/60"
            >
              🎓 Progress Certificate →
            </Link>
          </div>
        </div>

        <Link
          href="/#about"
          className="group flex flex-col justify-between rounded-2xl border border-[#A5A79B]/70 bg-white p-5 shadow-sm transition hover:border-[#590907]"
        >
          <div>
            <span className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#E8D2B5]/70 text-lg">
              ✨
            </span>
            <h2 className="mt-3 font-serif text-lg font-extrabold text-[#590907]">
              About DreamFuel
            </h2>
            <p className="mt-1 text-xs leading-relaxed text-[#3D312E]">
              Read our story, mission, and meet the team behind DreamFuel.
            </p>
          </div>
          <span className="mt-4 text-xs font-extrabold text-[#590907] group-hover:underline">
            View About Section →
          </span>
        </Link>
      </section>

      {/* Sign Out Section at the Bottom */}
      <section className="rounded-2xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-6 text-center shadow-sm">
        <p className="text-xs font-semibold text-[#3D312E]">
          Finished for today? Your saved roadmaps and workspace notes remain safe.
        </p>
        <button
          type="button"
          onClick={handleSignOut}
          className="mt-3 rounded-xl bg-[#590907] px-6 py-2.5 text-sm font-extrabold text-[#FAF6F0] shadow transition hover:bg-[#3E0605]"
        >
          Sign Out
        </button>
      </section>
    </main>
  );
}
