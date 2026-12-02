"use client";
import { useState } from "react";
export function PublicChat({ token }: { token: string }) {
  const [msgs, setMsgs] = useState<{ me: boolean; text: string }[]>([]);
  const [session, setSession] = useState<string>();
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function send(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget, message = String(new FormData(form).get("m") ?? "").trim();
    if (!message || busy) return;
    setBusy(true); setErr(""); setMsgs((m) => [...m, { me: true, text: message }]); form.reset();
    const r = await fetch("/api/agent/" + token, { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ message, session }) }).catch(() => null);
    const j = await r?.json().catch(() => null);
    if (r?.ok) { setSession(j.session); setMsgs((m) => [...m, { me: false, text: j.reply + (j.escalated ? "\n\n(A team member has been notified.)" : "") }]); }
    else setErr(j?.error ?? "Could not send.");
    setBusy(false);
  }
  return (
    <main className="dawn flex min-h-screen justify-center p-4"><div className="card flex h-[calc(100dvh-32px)] w-full max-w-[560px] flex-col">
      <p className="border-b border-line p-4 text-[14px]">You are chatting with an AI assistant powered by AgentWhisper.</p>
      <div className="flex-1 space-y-2 overflow-y-auto p-4" aria-live="polite">{msgs.map((m, i) => <p key={i} className={"max-w-[85%] whitespace-pre-wrap rounded-xl p-3 text-[14px] " + (m.me ? "ml-auto bg-brand text-white" : "bg-mist")}>{m.text}</p>)}{busy && <p className="text-[13px]">Typing…</p>}{err && <p role="alert" className="text-[13px] text-red-700">{err}</p>}</div>
      <form onSubmit={send} className="flex gap-2 border-t border-line p-3"><input name="m" className="input" placeholder="Type a message" aria-label="Message" maxLength={1500} /><button className="btn-blue" disabled={busy}>Send</button></form>
    </div></main>
  );
}
