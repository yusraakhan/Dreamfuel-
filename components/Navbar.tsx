"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { supabase } from "@/lib/supabase";

const TICKER_TOPICS = [
  "Candles",
  "Ceramics",
  "Resin Art",
  "Creative Writing",
  "Painting",
  "Gaming",
  "Photography",
  "Baking",
  "Music",
  "Crochet",
  "Knitting",
  "Punch Needling",
  "Sports",
  "Illustration",
  "Digital Design",
  "Tutoring",
];

export default function Navbar() {
  const [email, setEmail] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (!supabase) return;

    supabase.auth.getUser().then((res: { data: { user: { email?: string } | null } }) => {
      setEmail(res.data.user?.email ?? null);
    });

    const {
      data: { subscription },
    } = supabase.auth.onAuthStateChange(
      (_event: string, session: { user?: { email?: string } } | null) => {
        setEmail(session?.user?.email ?? null);
      }
    );

    return () => subscription.unsubscribe();
  }, []);

  const handleSignOut = async () => {
    await supabase?.auth.signOut();
    setEmail(null);
    setMenuOpen(false);
  };

  return (
    <header className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3.5 sm:px-6">
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="Dreamfuel logo"
            className="h-9 w-9 rounded-xl object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="font-serif text-2xl font-bold tracking-tight text-[var(--maroon)]">
            dreamfuel
          </span>
        </Link>

        {/* Desktop Links */}
        <div className="hidden items-center gap-6 text-sm font-medium text-[var(--foreground)] md:flex">
          <Link href="/" className="transition hover:text-[var(--maroon)]">
            Home
          </Link>
          <Link href="/aptitude" className="transition hover:text-[var(--maroon)]">
            Aptitude Test
          </Link>
          <Link href="/onboarding" className="transition hover:text-[var(--maroon)]">
            Roadmap Builder
          </Link>
          <Link href="/fun" className="transition hover:text-[var(--maroon)]">
            Skill Lab
          </Link>
          <Link href="/workspace" className="transition hover:text-[var(--maroon)]">
            Workspace
          </Link>
          <Link href="/dashboard" className="transition hover:text-[var(--maroon)]">
            My Roadmaps
          </Link>
          <Link href="/team" className="transition hover:text-[var(--maroon)]">
            Team
          </Link>
          <Link href="/timers" className="transition hover:text-[var(--maroon)]">
            Timers
          </Link>
        </div>

        <div className="hidden items-center gap-3 md:flex">
          {email ? (
            <>
              <Link href="/dashboard" className="btn-secondary !py-2 !text-sm">
                My Studio
              </Link>
              <button
                onClick={handleSignOut}
                className="rounded-xl px-3 py-2 text-sm font-medium text-[var(--grey-warm)] transition hover:text-[var(--maroon)]"
              >
                Sign out
              </button>
            </>
          ) : (
            <>
              <Link
                href="/login"
                className="rounded-xl px-3.5 py-2 text-sm font-semibold text-[var(--foreground)] transition hover:text-[var(--maroon)]"
              >
                Log in
              </Link>
              <Link href="/onboarding" className="btn-primary !py-2 !text-sm">
                Start Free
              </Link>
            </>
          )}
        </div>

        <button
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle Menu"
          className="rounded-lg border border-[var(--border)] bg-[var(--surface-alt)] p-2 text-[var(--foreground)] md:hidden"
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {/* Mobile Dropdown Menu */}
      {menuOpen && (
        <div className="border-t border-[var(--border)] bg-[var(--surface)] px-4 py-4 md:hidden">
          <div className="flex flex-col gap-3 text-sm font-medium">
            <Link href="/" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Home
            </Link>
            <Link href="/aptitude" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Aptitude Test
            </Link>
            <Link href="/onboarding" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Roadmap Builder
            </Link>
            <Link href="/fun" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Skill Lab
            </Link>
            <Link href="/workspace" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Workspace
            </Link>
            <Link href="/dashboard" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              My Roadmaps
            </Link>
            <Link href="/timers" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Timers
            </Link>
            <Link href="/team" onClick={() => setMenuOpen(false)} className="py-1.5 hover:text-[var(--maroon)]">
              Team
            </Link>
            <hr className="my-1 border-[var(--border)]" />
            {email ? (
              <button onClick={handleSignOut} className="py-2 text-center text-[var(--grey-warm)]">
                Sign out ({email})
              </button>
            ) : (
              <div className="flex flex-col gap-2 pt-1">
                <Link href="/login" onClick={() => setMenuOpen(false)} className="btn-secondary">
                  Log in
                </Link>
                <Link href="/onboarding" onClick={() => setMenuOpen(false)} className="btn-primary">
                  Start Free
                </Link>
              </div>
            )}
          </div>
        </div>
      )}

      {/* Continuous Railway-Style Marquee Ticker */}
      <div className="overflow-hidden border-t border-[#3E0605] bg-[var(--maroon)] py-1.5 text-xs font-semibold tracking-widest uppercase text-[#E8D2B5]">
        <div className="animate-marquee flex gap-8">
          {[...TICKER_TOPICS, ...TICKER_TOPICS].map((topic, index) => (
            <span key={index} className="flex items-center gap-8 whitespace-nowrap">
              <span>{topic}</span>
              <span className="text-[var(--sage)]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}