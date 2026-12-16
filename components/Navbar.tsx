"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { supabase } from "@/lib/supabase";
import { FEATURE_TICKER, NAV_GROUPS } from "@/lib/navigation";

const LOCAL_USER_KEY = "dreamfuel_local_user";

type DropdownKey = "build" | "tests" | "toolkit" | "documents" | null;

export default function Navbar() {
  const pathname = usePathname() || "/";
  const [userName, setUserName] = useState<string | null>(null);
  const [email, setEmail] = useState<string | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [openDropdown, setOpenDropdown] = useState<DropdownKey>(null);
  const navRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function syncUser() {
      try {
        const raw = localStorage.getItem(LOCAL_USER_KEY);
        if (raw) {
          const parsed = JSON.parse(raw);
          setUserName(parsed?.name || parsed?.email || "Founder");
          setEmail(parsed?.email || null);
        } else {
          setUserName(null);
          setEmail(null);
        }
      } catch {
        setUserName(null);
        setEmail(null);
      }
    }

    syncUser();
    window.addEventListener("dreamfuel-auth-change", syncUser);

    if (supabase) {
      supabase.auth.getUser().then(({ data }) => {
        if (data.user) {
          setEmail(data.user.email ?? null);
          setUserName(
            (data.user.user_metadata?.name as string) ||
              data.user.email?.split("@")[0] ||
              "Founder"
          );
        }
      });
      const { data: sub } = supabase.auth.onAuthStateChange((_event, session) => {
        if (session?.user) {
          setEmail(session.user.email ?? null);
          setUserName(
            (session.user.user_metadata?.name as string) ||
              session.user.email?.split("@")[0] ||
              "Founder"
          );
        } else {
          syncUser();
        }
      });
      return () => {
        window.removeEventListener("dreamfuel-auth-change", syncUser);
        sub.subscription.unsubscribe();
      };
    }

    return () => {
      window.removeEventListener("dreamfuel-auth-change", syncUser);
    };
  }, []);

  useEffect(() => {
    function handleOutside(e: MouseEvent) {
      if (navRef.current && !navRef.current.contains(e.target as Node)) {
        setOpenDropdown(null);
      }
    }
    function handleEsc(e: KeyboardEvent) {
      if (e.key === "Escape") setOpenDropdown(null);
    }
    document.addEventListener("mousedown", handleOutside);
    document.addEventListener("keydown", handleEsc);
    return () => {
      document.removeEventListener("mousedown", handleOutside);
      document.removeEventListener("keydown", handleEsc);
    };
  }, []);

  const isBuildActive =
    pathname.startsWith("/build") ||
    pathname.startsWith("/roadmaps") ||
    pathname.startsWith("/onboarding");
  const isTestsActive =
    pathname.startsWith("/tests") || pathname.startsWith("/aptitude");
  const isSkillLabActive = pathname.startsWith("/fun");
  const isToolkitActive =
    pathname.startsWith("/toolkit") ||
    pathname.startsWith("/timers") ||
    pathname.startsWith("/workspace") ||
    pathname.startsWith("/orders") ||
    pathname.startsWith("/checkin") ||
    pathname.startsWith("/calculator") ||
    pathname.startsWith("/habits") ||
    pathname.startsWith("/schedule") ||
    pathname.startsWith("/pitch-scripts") ||
    pathname.startsWith("/feedback");
  const isStudioActive =
    pathname.startsWith("/dashboard") || pathname.startsWith("/studio");
  const isDocsActive =
    pathname.startsWith("/documents") ||
    pathname.startsWith("/safety") ||
    pathname.startsWith("/certificate") ||
    pathname.startsWith("/stories");

  const navClass = (active: boolean) =>
    `inline-flex items-center gap-1 rounded-lg px-2.5 py-1.5 font-sans text-sm !font-bold leading-none transition whitespace-nowrap ${
      active
        ? "bg-[#E8D2B5]/65 text-[#590907]"
        : "text-[#2C2220] hover:bg-[#FAF6F0] hover:text-[#590907]"
    }`;

  const initial = (userName || email || "F").charAt(0).toUpperCase();

  return (
    <header
      ref={navRef}
      className="sticky top-0 z-50 w-full border-b border-[var(--border)] bg-[var(--surface)]/95 backdrop-blur-md"
    >
      <style>{`
        @keyframes dreamfuelMarquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .dreamfuel-marquee-track {
          display: flex;
          width: max-content;
          animation: dreamfuelMarquee 28s linear infinite;
        }
        .dreamfuel-marquee-track:hover {
          animation-play-state: paused;
        }
      `}</style>

      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6">
        {/* Brand Logo with Capital D and F */}
        <Link href="/" className="flex items-center gap-2.5">
          <img
            src="/logo.png"
            alt="DreamFuel logo"
            className="h-9 w-9 rounded-xl object-contain"
            onError={(e) => {
              e.currentTarget.style.display = "none";
            }}
          />
          <span className="font-serif text-2xl font-bold tracking-tight text-[var(--maroon)]">
            DreamFuel
          </span>
        </Link>

        {/* Desktop Links — Identical Font, Size & Boldness */}
        <div className="hidden items-center gap-2 md:flex">
          <Link
            href="/"
            style={{ fontWeight: 700 }}
            className={navClass(pathname === "/")}
          >
            Home
          </Link>

          {/* Build Dropdown */}
          <div className="relative">
            <button
              type="button"
              style={{ fontWeight: 700 }}
              onClick={() =>
                setOpenDropdown(openDropdown === "build" ? null : "build")
              }
              className={`${navClass(isBuildActive)} cursor-pointer border-0 bg-transparent`}
            >
              <span>Build</span>
              <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "build" && (
              <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                {NAV_GROUPS.build.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-xl px-3 py-2.5 transition hover:bg-[var(--surface-alt)]"
                  >
                    <p className="text-sm font-bold text-[#590907]">
                      {item.label}
                    </p>
                    {item.desc && (
                      <p className="text-xs text-[var(--grey-warm)]">
                        {item.desc}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          {/* Tests Dropdown */}
          <div className="relative">
            <button
              type="button"
              style={{ fontWeight: 700 }}
              onClick={() =>
                setOpenDropdown(openDropdown === "tests" ? null : "tests")
              }
              className={`${navClass(isTestsActive)} cursor-pointer border-0 bg-transparent`}
            >
              <span>Tests</span>
              <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "tests" && (
              <div className="absolute left-0 top-full mt-2 w-72 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                {NAV_GROUPS.tests.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-xl px-3 py-2.5 transition hover:bg-[var(--surface-alt)]"
                  >
                    <p className="text-sm font-bold text-[#590907]">
                      {item.label}
                    </p>
                    {item.desc && (
                      <p className="text-xs text-[var(--grey-warm)]">
                        {item.desc}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/fun"
            style={{ fontWeight: 700 }}
            className={navClass(isSkillLabActive)}
          >
            Skill Lab
          </Link>

          {/* Toolkit Dropdown */}
          <div className="relative">
            <button
              type="button"
              style={{ fontWeight: 700 }}
              onClick={() =>
                setOpenDropdown(openDropdown === "toolkit" ? null : "toolkit")
              }
              className={`${navClass(isToolkitActive)} cursor-pointer border-0 bg-transparent`}
            >
              <span>Toolkit</span>
              <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "toolkit" && (
              <div className="absolute left-0 top-full mt-2 max-h-[75vh] w-72 overflow-y-auto rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                {NAV_GROUPS.toolkit.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-xl px-3 py-2 transition hover:bg-[var(--surface-alt)]"
                  >
                    <p className="text-sm font-bold text-[#590907]">
                      {item.label}
                    </p>
                    {item.desc && (
                      <p className="text-xs text-[var(--grey-warm)]">
                        {item.desc}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <Link
            href="/dashboard"
            style={{ fontWeight: 700 }}
            className={navClass(isStudioActive)}
          >
            My Studio
          </Link>

          {/* Document Hub Dropdown */}
          <div className="relative">
            <button
              type="button"
              style={{ fontWeight: 700 }}
              onClick={() =>
                setOpenDropdown(
                  openDropdown === "documents" ? null : "documents"
                )
              }
              className={`${navClass(isDocsActive)} cursor-pointer border-0 bg-transparent`}
            >
              <span>Document Hub</span>
              <span className="text-[10px]">▾</span>
            </button>
            {openDropdown === "documents" && (
              <div className="absolute right-0 top-full mt-2 w-64 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-2 shadow-xl">
                {NAV_GROUPS.documents.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenDropdown(null)}
                    className="block rounded-xl px-3 py-2.5 transition hover:bg-[var(--surface-alt)]"
                  >
                    <p className="text-sm font-bold text-[#590907]">
                      {item.label}
                    </p>
                    {item.desc && (
                      <p className="text-xs text-[var(--grey-warm)]">
                        {item.desc}
                      </p>
                    )}
                  </Link>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Profile Avatar (When Logged In) or Log In (No Sign Out Button in Navbar) */}
        <div className="hidden items-center gap-3 md:flex">
          {email || userName ? (
            <Link
              href="/profile"
              title="Open Profile & Account"
              className={`flex h-9 w-9 items-center justify-center rounded-full border-2 font-sans text-sm font-bold transition ${
                pathname.startsWith("/profile")
                  ? "border-[#590907] bg-[#590907] text-[#FAF6F0]"
                  : "border-[#A5A79B] bg-[#E8D2B5]/70 text-[#590907] hover:border-[#590907]"
              }`}
            >
              {initial}
            </Link>
          ) : (
            <Link
              href="/login"
              style={{ fontWeight: 700 }}
              className="rounded-xl px-3.5 py-2 font-sans text-sm font-bold text-[#2C2220] transition hover:text-[#590907]"
            >
              Log in
            </Link>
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
          <div className="flex flex-col gap-2 text-sm font-bold">
            <Link
              href="/"
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-[#2C2220] hover:text-[#590907]"
            >
              Home
            </Link>

            <p className="pt-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--grey-warm)]">
              Build
            </p>
            {NAV_GROUPS.build.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 pl-2 text-[#2C2220] hover:text-[#590907]"
              >
                {item.label}
              </Link>
            ))}

            <p className="pt-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--grey-warm)]">
              Tests
            </p>
            {NAV_GROUPS.tests.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 pl-2 text-[#2C2220] hover:text-[#590907]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/fun"
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-[#2C2220] hover:text-[#590907]"
            >
              Skill Lab
            </Link>

            <p className="pt-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--grey-warm)]">
              Toolkit
            </p>
            {NAV_GROUPS.toolkit.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 pl-2 text-[#2C2220] hover:text-[#590907]"
              >
                {item.label}
              </Link>
            ))}

            <Link
              href="/dashboard"
              onClick={() => setMenuOpen(false)}
              className="py-1.5 text-[#2C2220] hover:text-[#590907]"
            >
              My Studio
            </Link>

            <p className="pt-2 text-[11px] font-extrabold uppercase tracking-wider text-[var(--grey-warm)]">
              Document Hub
            </p>
            {NAV_GROUPS.documents.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="py-1 pl-2 text-[#2C2220] hover:text-[#590907]"
              >
                {item.label}
              </Link>
            ))}

            <hr className="my-1 border-[var(--border)]" />
            {email || userName ? (
              <Link
                href="/profile"
                onClick={() => setMenuOpen(false)}
                className="btn-secondary text-center"
              >
                My Profile ({userName || email})
              </Link>
            ) : (
              <Link
                href="/login"
                onClick={() => setMenuOpen(false)}
                className="btn-primary text-center"
              >
                Log in
              </Link>
            )}
          </div>
        </div>
      )}

      {/* Continuous Feature Marquee Ticker */}
      <div className="overflow-hidden border-t border-[#3E0605] bg-[var(--maroon)] py-1.5 text-xs font-semibold uppercase tracking-widest text-[#E8D2B5]">
        <div className="dreamfuel-marquee-track flex gap-8">
          {[...FEATURE_TICKER, ...FEATURE_TICKER].map((topic, index) => (
            <span
              key={index}
              className="flex items-center gap-8 whitespace-nowrap"
            >
              <span>{topic}</span>
              <span className="text-[var(--sage)]">✦</span>
            </span>
          ))}
        </div>
      </div>
    </header>
  );
}
