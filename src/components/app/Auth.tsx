"use client";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useState } from "react";
import { createBrowserClient } from "@supabase/ssr";
import { SUPABASE_ANON, SUPABASE_URL, supabaseConfigured } from "@/lib/env";

type Mode = "login" | "signup" | "forgot" | "reset";
const titles = { login: "Log in", signup: "Create your account", forgot: "Reset your password", reset: "Choose a new password" };

export function AuthForm({ mode }: { mode: Mode }) {
  const router = useRouter();
  const q = useSearchParams();
  const [busy, setBusy] = useState(false);
  const [msg, setMsg] = useState<{ error?: boolean; text: string } | null>(q.get("error") ? { error: true, text: "That link is invalid or has expired." } : null);
  const raw = q.get("next") ?? "";
  const next = /^\/dashboard[\w\-/?=&]*$/.test(raw) ? raw : "/dashboard";

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (!supabaseConfigured) return setMsg({ error: true, text: "Accounts are not available yet: Supabase is not configured." });
    const f = new FormData(e.currentTarget);
    const email = String(f.get("email") ?? ""), password = String(f.get("password") ?? "");
    const db = createBrowserClient(SUPABASE_URL, SUPABASE_ANON);
    const callback = (to: string) => `${window.location.origin}/auth/callback?next=${encodeURIComponent(to)}`;
    setBusy(true); setMsg(null);
    try {
      if (mode === "login") {
        const { error } = await db.auth.signInWithPassword({ email, password });
        if (error) throw error;
        router.replace(next); router.refresh();
      } else if (mode === "signup") {
        const { data, error } = await db.auth.signUp({ email, password, options: { data: { full_name: f.get("full_name"), company: f.get("company") }, emailRedirectTo: callback("/dashboard") } });
        if (error) throw error;
        if (data.session) { router.replace(next); router.refresh(); }
        else setMsg({ text: "Check your email to confirm your account, then log in." });
      } else if (mode === "forgot") {
        const { error } = await db.auth.resetPasswordForEmail(email, { redirectTo: callback("/reset-password") });
        if (error) throw error;
        setMsg({ text: "If that address has an account, a reset link is on its way." });
      } else {
        const { error } = await db.auth.updateUser({ password });
        if (error) throw error;
        setMsg({ text: "Password updated." }); router.replace("/dashboard");
      }
    } catch (x) { setMsg({ error: true, text: (x as Error).message }); }
    finally { setBusy(false); }
  }

  return (
    <div className="card w-full max-w-[420px] p-7 shadow-xl">
      <h1 className="text-[27px] tracking-tight">{titles[mode]}</h1>
      <form onSubmit={submit} className="mt-6 space-y-3">
        {mode === "signup" && <><label className="label">Full name<input name="full_name" className="input mt-1" required maxLength={100} /></label><label className="label">Company<input name="company" className="input mt-1" required maxLength={120} /></label></>}
        {mode !== "reset" && <label className="label">Work email<input name="email" type="email" className="input mt-1" required autoComplete="email" /></label>}
        {mode !== "forgot" && <label className="label">{mode === "reset" ? "New password" : "Password"}<input name="password" type="password" className="input mt-1" required minLength={8} autoComplete={mode === "login" ? "current-password" : "new-password"} /></label>}
        {msg && <p role={msg.error ? "alert" : "status"} className={`rounded-lg p-3 text-[13px] ${msg.error ? "bg-red-50 text-red-700" : "bg-emerald-50 text-emerald-800"}`}>{msg.text}</p>}
        <button className="btn-blue w-full" disabled={busy}>{busy ? "Please wait…" : titles[mode]}</button>
      </form>
      <div className="mt-5 flex justify-between text-[13px] text-brand">
        {mode === "login" ? <><Link href="/forgot-password">Forgot password?</Link><Link href="/signup">Create account</Link></> : <Link href="/login">Back to log in</Link>}
      </div>
    </div>
  );
}
