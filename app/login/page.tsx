"use client";

import { Suspense, useEffect, useState } from "react";
import { useRouter, useSearchParams } from "next/navigation";
import { supabase } from "@/lib/supabase";

const LOCAL_USER_KEY = "dreamfuel_local_user";
const SAVED_ACCOUNTS_KEY = "dreamfuel_saved_accounts_v1";

type SavedAccount = {
  name: string;
  email: string;
  password?: string;
  provider: "email" | "google";
  lastUsed: string;
};

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const nextPath = searchParams.get("next") || "/dashboard";

  const [mode, setMode] = useState<"login" | "signup">("login");
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);
  const [savedAccounts, setSavedAccounts] = useState<SavedAccount[]>([]);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(SAVED_ACCOUNTS_KEY);
      if (raw) {
        const list = JSON.parse(raw);
        if (Array.isArray(list)) setSavedAccounts(list);
      }
    } catch {}
  }, []);

  function persistAccount(account: SavedAccount) {
    try {
      localStorage.setItem(
        LOCAL_USER_KEY,
        JSON.stringify({
          name: account.name,
          email: account.email,
          provider: account.provider,
          loggedInAt: new Date().toISOString(),
        })
      );
      const nextList = [
        account,
        ...savedAccounts.filter((a) => a.email !== account.email),
      ].slice(0, 6);
      setSavedAccounts(nextList);
      localStorage.setItem(SAVED_ACCOUNTS_KEY, JSON.stringify(nextList));
      window.dispatchEvent(new Event("dreamfuel-auth-change"));
    } catch {}
  }

  async function handleGoogleLogin() {
    setMessage("");
    setBusy(true);

    if (supabase) {
      try {
        const { error } = await supabase.auth.signInWithOAuth({
          provider: "google",
          options: { redirectTo: `${window.location.origin}${nextPath}` },
        });
        if (error) throw error;
        return;
      } catch {
        // Fall through to local Google quick sign-in if OAuth isn't enabled in Supabase yet
      }
    }

    const googleEmail =
      email.trim().toLowerCase() ||
      window.prompt("Enter your Google email to continue:", "founder@gmail.com")?.trim().toLowerCase() ||
      "";
    if (!googleEmail) {
      setBusy(false);
      return;
    }

    persistAccount({
      name: googleEmail.split("@")[0],
      email: googleEmail,
      provider: "google",
      lastUsed: new Date().toLocaleDateString(),
    });
    setBusy(false);
    router.push(nextPath);
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");

    const cleanEmail = email.trim().toLowerCase();
    if (!cleanEmail || !password.trim()) {
      setMessage("Please enter your email and password.");
      return;
    }

    setBusy(true);

    if (supabase) {
      try {
        if (mode === "signup") {
          const { error } = await supabase.auth.signUp({
            email: cleanEmail,
            password,
            options: { data: { name: name.trim() } },
          });
          if (error) throw error;
          persistAccount({
            name: name.trim() || cleanEmail.split("@")[0],
            email: cleanEmail,
            password,
            provider: "email",
            lastUsed: new Date().toLocaleDateString(),
          });
          setMessage("Account created! Check your email or log in now.");
          setBusy(false);
          return;
        } else {
          const { error } = await supabase.auth.signInWithPassword({
            email: cleanEmail,
            password,
          });
          if (error) throw error;
          persistAccount({
            name: name.trim() || cleanEmail.split("@")[0],
            email: cleanEmail,
            password,
            provider: "email",
            lastUsed: new Date().toLocaleDateString(),
          });
          router.push(nextPath);
          return;
        }
      } catch (err: any) {
        setMessage(err?.message || "Could not sign in. Please check your details.");
        setBusy(false);
        return;
      }
    }

    persistAccount({
      name: name.trim() || cleanEmail.split("@")[0],
      email: cleanEmail,
      password,
      provider: "email",
      lastUsed: new Date().toLocaleDateString(),
    });
    setBusy(false);
    router.push(nextPath);
  }

  function quickLogin(acc: SavedAccount) {
    setEmail(acc.email);
    if (acc.password) setPassword(acc.password);
    persistAccount({ ...acc, lastUsed: new Date().toLocaleDateString() });
    router.push(nextPath);
  }

  return (
    <main className="mx-auto max-w-md py-10">
      <div className="rounded-3xl border border-[#A5A79B]/70 bg-[#FAF6F0] p-6 shadow-sm sm:p-8">
        <div className="text-center">
          <img
            src="/fuel.png"
            alt="Fuel"
            className="mx-auto h-14 w-14 rounded-full border-2 border-[#590907] bg-white object-cover"
          />
          <h1 className="mt-3 font-serif text-2xl font-extrabold text-[#590907]">
            {mode === "login" ? "Welcome Back to DreamFuel" : "Create Your Founder Account"}
          </h1>
          <p className="mt-1 text-xs text-[#3D312E]">
            Sign in with Google or email—your saved accounts stay ready on this device.
          </p>
        </div>

        {/* Google Login Button */}
        <button
          type="button"
          onClick={handleGoogleLogin}
          disabled={busy}
          className="mt-5 flex w-full items-center justify-center gap-2.5 rounded-xl border border-[#A5A79B] bg-white px-4 py-2.5 text-sm font-bold text-[#2C2220] shadow-sm transition hover:border-[#590907]"
        >
          <span className="text-base font-extrabold text-[#590907]">G</span>
          <span>Continue with Google</span>
        </button>

        <div className="my-4 flex items-center gap-3 text-[11px] font-bold uppercase tracking-wider text-[#6E625E]">
          <hr className="flex-1 border-[#A5A79B]/50" />
          <span>or</span>
          <hr className="flex-1 border-[#A5A79B]/50" />
        </div>

        <div className="grid grid-cols-2 gap-2 rounded-xl border border-[#A5A79B]/50 bg-white p-1">
          <button
            type="button"
            onClick={() => {
              setMode("login");
              setMessage("");
            }}
            className={`rounded-lg py-2 text-xs font-extrabold transition ${
              mode === "login" ? "bg-[#590907] text-[#FAF6F0]" : "text-[#3D312E]"
            }`}
          >
            Log In
          </button>
          <button
            type="button"
            onClick={() => {
              setMode("signup");
              setMessage("");
            }}
            className={`rounded-lg py-2 text-xs font-extrabold transition ${
              mode === "signup" ? "bg-[#590907] text-[#FAF6F0]" : "text-[#3D312E]"
            }`}
          >
            Sign Up
          </button>
        </div>

        <form onSubmit={handleSubmit} className="mt-4 space-y-3.5">
          {mode === "signup" && (
            <div>
              <label className="mb-1 block text-xs font-bold text-[#590907]">Your Name</label>
              <input
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g. Ayesha"
                className="w-full rounded-xl border border-[#A5A79B] bg-white px-3.5 py-2.5 text-sm focus:border-[#590907] focus:outline-none"
              />
            </div>
          )}

          <div>
            <label className="mb-1 block text-xs font-bold text-[#590907]">Email</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="you@example.com"
              className="w-full rounded-xl border border-[#A5A79B] bg-white px-3.5 py-2.5 text-sm focus:border-[#590907] focus:outline-none"
            />
          </div>

          <div>
            <label className="mb-1 block text-xs font-bold text-[#590907]">Password</label>
            <input
              type="password"
              required
              minLength={6}
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="At least 6 characters"
              className="w-full rounded-xl border border-[#A5A79B] bg-white px-3.5 py-2.5 text-sm focus:border-[#590907] focus:outline-none"
            />
          </div>

          {message && (
            <p className="rounded-xl bg-amber-100 p-3 text-xs font-semibold text-amber-900">
              {message}
            </p>
          )}

          <button
            type="submit"
            disabled={busy}
            className="btn-primary w-full justify-center !py-3 text-sm"
          >
            {busy
              ? "Please wait..."
              : mode === "login"
              ? "Log In & Enter Studio →"
              : "Create Account →"}
          </button>
        </form>

        {/* Saved Login Credentials on Device */}
        {savedAccounts.length > 0 && (
          <div className="mt-6 border-t border-[#A5A79B]/50 pt-4">
            <p className="text-[11px] font-extrabold uppercase tracking-wider text-[#590907]">
              Saved Accounts on This Device
            </p>
            <div className="mt-2 space-y-2">
              {savedAccounts.map((acc) => (
                <button
                  key={acc.email}
                  type="button"
                  onClick={() => quickLogin(acc)}
                  className="flex w-full items-center justify-between rounded-xl border border-[#A5A79B]/60 bg-white px-3 py-2 text-left text-xs transition hover:border-[#590907]"
                >
                  <div>
                    <p className="font-bold text-[#2C2220]">{acc.name}</p>
                    <p className="text-[11px] text-[#3D312E]">
                      {acc.email} · {acc.provider === "google" ? "Google" : "Email"}
                    </p>
                  </div>
                  <span className="font-extrabold text-[#590907]">Sign in →</span>
                </button>
              ))}
            </div>
          </div>
        )}
      </div>
    </main>
  );
}

export default function LoginPage() {
  return (
    <Suspense fallback={<p className="py-20 text-center text-sm">Loading login...</p>}>
      <LoginForm />
    </Suspense>
  );
}
