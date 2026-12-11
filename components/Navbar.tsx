
"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Navbar() {
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getSession().then(({ data }) => {
      setEmail(data.session?.user.email ?? null);
    });

    const { data: sub } = supabase.auth.onAuthStateChange(
      (_event, session) => {
        setEmail(session?.user.email ?? null);
      }
    );

    return () => sub.subscription.unsubscribe();
  }, []);

  return (
    <header className="sticky top-0 z-50 border-b border-[#D8CBDD] bg-[#F7F2F8]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl flex-col gap-3 px-4 py-3 sm:flex-row sm:items-center sm:justify-between sm:px-5 sm:py-4">

        {/* Dreamfuel Logo */}
        <Link href="/" className="flex items-center gap-2">
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#641E35] text-lg font-bold text-white">
            D
          </span>

          <span className="text-xl font-extrabold tracking-tight text-[#641E35] sm:text-2xl">
            Dreamfuel
          </span>
        </Link>

        {/* Navigation Links */}
        <div className="flex w-full items-center justify-between gap-3 text-xs font-semibold sm:w-auto sm:gap-6 sm:text-sm">

          <Link
            href="/"
            className="hidden whitespace-nowrap text-[#514653] transition hover:text-[#641E35] sm:block"
          >
            Home
          </Link>

          <Link
            href="/dashboard"
            className="whitespace-nowrap text-[#514653] transition hover:text-[#641E35]"
          >
            My roadmaps
          </Link>

          <Link
            href="/onboarding"
            className="hidden whitespace-nowrap text-[#514653] transition hover:text-[#641E35] sm:block"
          >
            Get started
          </Link>

          {email ? (
            <button
              onClick={() => supabase?.auth.signOut()}
              className="shrink-0 whitespace-nowrap rounded-xl border border-[#641E35] px-3 py-2 text-[#641E35] transition hover:bg-[#F1ECF6] sm:px-4"
              title={email}
            >
              Log out
            </button>
          ) : (
            <Link
              href="/login"
              className="shrink-0 whitespace-nowrap rounded-xl bg-[#641E35] px-4 py-2 text-white transition hover:bg-[#4D172A] sm:px-5 sm:py-2.5"
            >
              Log in
            </Link>
          )}

        </div>
      </nav>
    </header>
  );
}
