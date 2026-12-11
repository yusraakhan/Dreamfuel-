"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { supabase } from "@/lib/supabase";

export default function Login() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "signup">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [busy, setBusy] = useState(false);

  if (!supabase) {
    return (
      <div className="card mx-auto max-w-md text-center">
        <h1 className="text-xl font-bold">Accounts are not set up yet</h1>
        <p className="mt-2 text-sm text-slate-600">
          Add <code>NEXT_PUBLIC_SUPABASE_URL</code> and <code>NEXT_PUBLIC_SUPABASE_ANON_KEY</code> to <code>.env.local</code> to turn on login.
          Until then, roadmaps are saved in this browser.
        </p>
        <Link href="/onboarding" className="btn-primary mt-4">Continue without an account</Link>
      </div>
    );
  }

  async function onSubmit(e: React.FormEvent) {
    e.preventDefault();
    setMessage("");
    setBusy(true);
    const client = supabase!;
    if (mode === "signup") {
      const { data, error } = await client.auth.signUp({ email, password });
      if (error) setMessage(error.message);
      else if (!data.session) setMessage("Check your email to confirm your account, then log in.");
      else router.push("/dashboard");
    } else {
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error) setMessage(error.message);
      else router.push("/dashboard");
    }
    setBusy(false);
  }

  async function google() {
    await supabase!.auth.signInWithOAuth({
      provider: "google",
      options: { redirectTo: `${window.location.origin}/dashboard` },
    });
  }

  return (
    <div className="card mx-auto max-w-md space-y-4">
      <h1 className="text-2xl font-extrabold">{mode === "login" ? "Welcome back" : "Create your account"}</h1>
      <form onSubmit={onSubmit} className="space-y-3">
        <div>
          <label className="label" htmlFor="email">Email</label>
          <input id="email" type="email" required className="input" value={email} onChange={(e) => setEmail(e.target.value)} />
        </div>
        <div>
          <label className="label" htmlFor="password">Password (6+ characters)</label>
          <input id="password" type="password" required minLength={6} className="input" value={password} onChange={(e) => setPassword(e.target.value)} />
        </div>
        {message && <p className="rounded-xl bg-amber-50 p-3 text-sm font-semibold text-amber-800">{message}</p>}
        <button className="btn-primary w-full" disabled={busy}>{busy ? "Please wait..." : mode === "login" ? "Log in" : "Sign up"}</button>
      </form>
      <button onClick={google} className="btn-secondary w-full">Continue with Google</button>
      <p className="text-center text-sm text-slate-600">
        {mode === "login" ? "New here? " : "Already have an account? "}
        <button className="font-semibold text-[#641E35] hover:text-[#4D172A]" onClick={() => setMode(mode === "login" ? "signup" : "login")}>
          {mode === "login" ? "Create an account" : "Log in"}
        </button>
      </p>
    </div>
  );
}
