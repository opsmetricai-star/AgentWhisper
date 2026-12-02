"use client";
import { useState } from "react";
import { ArrowRight, BedDouble, Send, ShoppingBag, Wifi } from "lucide-react";
import { Scene } from "./Visuals";

const scenes = [
  { key: "hospitality", label: "Hospitality", company: "Harbourview Hotels", text: "Guests extend stays, move dates and sort out loyalty questions.", Icon: BedDouble, people: [["Mika Torres", "A guest with a third-party booking who needs to change dates."], ["Priya Raman", "A loyalty member asking about a late checkout."]] },
  { key: "telecom", label: "Telecommunications", company: "Northline Broadband", text: "Subscribers fix connections, check bills and change plans.", Icon: Wifi, people: [["Sam Okafor", "Evening dropouts on a home connection."], ["Lena Fischer", "A bill that is higher than expected."]] },
  { key: "retail", label: "Retail", company: "Fieldstone Goods", text: "Shoppers track orders, return items and ask for advice.", Icon: ShoppingBag, people: [["Noor Haddad", "A parcel marked delivered that has not arrived."], ["Chris Bell", "A return outside the usual window."]] },
];

export type Msg = { role: "user" | "assistant"; content: string };

export async function askPublic(scenario: string, messages: Msg[]): Promise<string> {
  const r = await fetch("/api/public/chat", { method: "POST", headers: { "content-type": "application/json" }, body: JSON.stringify({ scenario, messages: messages.slice(-10) }) });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(j.error ?? "The assistant is unavailable right now.");
  return j.reply;
}

export function ChatBox({ scenario, greeting, className = "" }: { scenario: string; greeting: string; className?: string }) {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState("");
  async function send(e: React.FormEvent) {
    e.preventDefault();
    if (!text.trim() || busy) return;
    const next: Msg[] = [...msgs, { role: "user", content: text.trim() }];
    setMsgs(next); setText(""); setBusy(true); setErr("");
    try { setMsgs([...next, { role: "assistant", content: await askPublic(scenario, next) }]); }
    catch (x) { setErr((x as Error).message); }
    finally { setBusy(false); }
  }
  return (
    <div className={`flex flex-col text-ink ${className}`}>
      <div className="flex-1 space-y-2 overflow-y-auto p-3 text-[13.5px]" aria-live="polite">
        <p className="mr-8 rounded-xl bg-mist p-3">{greeting}</p>
        {msgs.map((m, i) => <p key={i} className={`whitespace-pre-wrap rounded-xl p-3 ${m.role === "user" ? "ml-8 bg-brand text-white" : "mr-8 bg-mist"}`}>{m.content}</p>)}
        {busy && <p className="text-[#888]">Typing…</p>}
        {err && <p role="alert" className="rounded-lg bg-red-50 p-2 text-red-700">{err}</p>}
      </div>
      <form onSubmit={send} className="flex gap-2 border-t border-line p-3"><input value={text} onChange={(e) => setText(e.target.value)} maxLength={600} placeholder="Type a message" aria-label="Message" className="input" /><button className="btn-blue !px-3" disabled={busy} aria-label="Send"><Send size={16} /></button></form>
    </div>
  );
}

export function Demo() {
  const [s, setS] = useState(0);
  const [p, setP] = useState(0);
  const [chat, setChat] = useState(false);
  const sc = scenes[s];
  const person = sc.people[p];
  return (
    <section className="px-3 pb-6 md:px-12">
      <div className="grain rounded-3xl px-4 py-12 text-center">
        <select aria-label="Industry" value={s} onChange={(e) => { setS(+e.target.value); setP(0); setChat(false); }} className="w-full max-w-[400px] rounded-full bg-white/10 px-5 py-3 font-display text-white [&>option]:text-ink">
          {scenes.map((x, i) => <option key={x.key} value={i}>{x.label}</option>)}
        </select>
        <p className="mt-4 font-display text-[18px] text-white">Try an AI agent: choose a scenario and start chatting</p>
        <div className="mx-auto mt-6 flex max-w-[860px] flex-col items-stretch gap-3 md:flex-row">
          <div className="flex h-[540px] flex-1 flex-col overflow-hidden rounded-2xl bg-white p-2 text-left">
            {chat ? <><button onClick={() => setChat(false)} className="self-end px-2 text-[12px] underline">Close chat</button><ChatBox key={`${s}-${p}`} scenario={sc.key} greeting={`Welcome to ${sc.company}. How can I help?`} className="min-h-0 flex-1" /></> : <>
              <div className="grid h-[260px] place-items-end justify-start rounded-xl p-6 text-white" style={{ background: "radial-gradient(circle at 15% 20%,#f28a32,transparent 60%),radial-gradient(circle at 90% 90%,#4f9d58,transparent 55%),#f6c65a" }}><sc.Icon size={44} /></div>
              <div className="flex flex-1 flex-col p-4"><h3 className="h3">{sc.company}</h3><p className="mt-3 text-[14px]">{sc.text}</p><p className="mt-1 text-[12px] text-[#999]">Fictional business for demonstration.</p><button onClick={() => setChat(true)} className="btn-dark mt-auto w-fit !rounded-full">Chat with AI agent <ArrowRight size={15} /></button></div></>}
          </div>
          <div className="flex-1 rounded-2xl bg-white/10 p-2 text-left text-white">
            <div className="relative h-[260px] overflow-hidden rounded-xl"><Scene i={s * 2 + p + 2} className="h-full" icon={<span className="font-display text-[80px]">{person[0].split(" ").map((w) => w[0]).join("")}</span>} /><p className="absolute bottom-4 left-4 font-display text-[22px]">{person[0]}</p></div>
            <div className="p-4"><p className="eyebrow !text-white/50 !text-[10px]">About</p><p className="mt-2 text-[14px]">{person[1]}</p>
              <p className="eyebrow mt-8 !text-white/50 !text-[10px]">Pick your character</p><div className="mt-2 flex gap-2">{sc.people.map((x, i) => <button key={x[0]} onClick={() => { setP(i); setChat(false); }} aria-label={x[0]} className={`grid size-10 place-items-center rounded-full bg-white/15 text-[12px] ${p === i ? "ring-2 ring-white" : ""}`}>{x[0].split(" ").map((w) => w[0]).join("")}</button>)}</div></div>
          </div>
        </div>
      </div>
    </section>
  );
}
