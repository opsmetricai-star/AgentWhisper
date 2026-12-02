"use client";
import Link from "next/link";
import { useSearchParams } from "next/navigation";
import { useState } from "react";

export function LeadForm({ kind, button = "Book a demo" }: { kind: "demo" | "contact" | "partner" | "careers"; button?: string }) {
  const q = useSearchParams();
  const [state, setState] = useState<"idle" | "busy" | "done">("idle");
  const [err, setErr] = useState("");
  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault(); setState("busy"); setErr("");
    const data = Object.fromEntries(new FormData(e.currentTarget));
    const r = await fetch("/api/leads", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ ...data, kind }) }).catch(() => null);
    if (r?.ok) return setState("done");
    setErr((await r?.json().catch(() => null))?.error ?? "Could not send. Please try again."); setState("idle");
  }
  if (state === "done") return <p role="status" className="rounded-lg bg-emerald-50 p-4 text-center text-emerald-800">Thank you. Your request has been recorded.</p>;
  const f = (name: string, label: string, type = "text", required = true, value = "") => <input className="input" name={name} type={type} placeholder={label + (required ? "*" : "")} aria-label={label} required={required} defaultValue={value} maxLength={200} />;
  return (
    <form onSubmit={submit} className="grid gap-3 text-left sm:grid-cols-2">
      {f("email", "Business Email", "email", true, q.get("email") ?? "")}{f("company", "Company")}{f("first_name", "First Name")}{f("last_name", "Last Name")}{f("job_title", "Job Title", "text", false)}{f("phone", "Phone Number", "tel", false)}
      {kind !== "demo" && <textarea name="message" placeholder="How can we help?" aria-label="Message" className="input sm:col-span-2" rows={4} maxLength={2000} />}
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden />
      <p className="text-[12px] text-[#777] sm:col-span-2">By submitting this form, I confirm that I have read the <Link href="/legal/privacy-policy" className="underline">Privacy Policy</Link>.</p>
      {err && <p role="alert" className="text-[13px] text-red-700 sm:col-span-2">{err}</p>}
      <button className="btn-blue uppercase sm:col-span-2 !rounded-full" disabled={state === "busy"}>{state === "busy" ? "Sending…" : button}</button>
    </form>
  );
}
