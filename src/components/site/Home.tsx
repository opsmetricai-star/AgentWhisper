"use client";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, ArrowUp, ArrowUpRight, Building2, Lightbulb, Loader2 } from "lucide-react";
import { industries } from "@/content/nav";
import { industryBlurbs, outcomes, scenarios } from "@/content/home";
import { Icon } from "./Icon";
import { MockUI, Scene, type Kind } from "./Visuals";

export function EmailCapture() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  return (
    <div className="mt-9 flex flex-col items-center justify-center gap-3 sm:flex-row">
      <form onSubmit={(e) => { e.preventDefault(); router.push(`/request-a-demo?email=${encodeURIComponent(email)}`); }}
        className="flex w-full max-w-[400px] items-center rounded-2xl border border-line bg-white p-1.5 shadow-[0_6px_24px_rgba(0,0,0,.06)]">
        <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Business Email*" aria-label="Business email" className="min-w-0 flex-1 px-4 text-[14px] outline-none" />
        <button className="btn-blue !rounded-xl !py-3 uppercase !text-[14px]">Book a demo</button>
      </form>
      <Link href="/signup" className="btn-dark !rounded-xl !py-3.5">Try it yourself <ArrowRight size={16} /></Link>
    </div>
  );
}

const pillars: { name: string; text: string; href: string; kind: Kind }[] = [
  { name: "Automate", text: "AI agents resolve routine requests from start to finish.", href: "/ai-agent", kind: "chat" },
  { name: "Augment", text: "Live guidance and answers while your people are talking.", href: "/agentic-assist", kind: "assist" },
  { name: "Analyze", text: "Every conversation scored, searchable and explained.", href: "/conversation-intelligence", kind: "analytics" },
];

export function HeroCarousel() {
  const [a, setA] = useState(0);
  const [paused, setPaused] = useState(false);
  useEffect(() => { if (paused) return; const t = setInterval(() => setA((v) => (v + 1) % 3), 6000); return () => clearInterval(t); }, [paused]);
  return (
    <div className="mt-10 overflow-hidden" onMouseEnter={() => setPaused(true)} onMouseLeave={() => setPaused(false)}>
      <div className="flex gap-3 pl-5 transition-transform duration-700 md:pl-[61px]" style={{ transform: `translateX(calc(${-a} * (min(70vw, 956px) + 12px)))` }}>
        {[...pillars, ...pillars.slice(0, 2)].map((p, i) => (
          <button key={i} onClick={() => setA(i % 3)} className="relative h-[420px] w-[70vw] max-w-[956px] shrink-0 overflow-hidden rounded-2xl text-left md:h-[520px]">
            <Scene i={i % 3 + 1} className="absolute inset-0" />
            {i !== a && <div className="absolute inset-0 bg-black/35" />}
            <div className="absolute left-5 top-6 z-10 md:left-8 md:top-9"><p className="font-display text-[24px] font-medium text-white">{p.name}</p><p className="mt-1 max-w-[300px] text-[14px] text-white/75">{p.text}</p></div>
            <div className="absolute inset-x-4 bottom-6 top-32 md:left-auto md:right-10 md:w-[400px]"><MockUI kind={p.kind} /></div>
            <Link href={p.href} onClick={(e) => e.stopPropagation()} aria-label={`Explore ${p.name}`} className="absolute bottom-5 left-5 hidden size-9 place-items-center rounded-full border border-white/60 text-white md:grid"><ArrowRight size={15} /></Link>
          </button>
        ))}
      </div>
    </div>
  );
}

const stages = ["Understand", "Fix", "Automate", "Augment"];
const insights = ["Confusing refund terms are driving escalations", "Policy page rewritten and flagged for review", "Refund status is now handled end to end", "Agents see the refund checklist mid-call"];
const feed = ["Loading past conversations", "Reading company policies", "Syncing CRM records", "Predicting outcomes"];

function Chips({ title, items }: { title: string; items: string[] }) {
  return <div><p className="eyebrow mb-2 !text-white/45 !text-[10px]">{title}</p><div className="flex flex-wrap gap-1.5">{items.map((i) => <span key={i} className="rounded-md bg-white/8 px-2.5 py-1 text-[12px] text-white/85">{i}</span>)}</div></div>;
}

export function PlatformDiagram() {
  const [s, setS] = useState(0);
  const [auto, setAuto] = useState(true);
  useEffect(() => { if (!auto) return; const t = setInterval(() => setS((v) => (v + 1) % 4), 3500); return () => clearInterval(t); }, [auto]);
  const box = "rounded-2xl border border-white/5 bg-white/[0.06] p-4 md:p-6";
  return (
    <section className="grain py-20 text-white md:py-[130px]">
      <div className="wrap max-w-[1000px] text-center">
        <h2 className="h2 !text-white">One platform. Every interaction.<br className="hidden md:block" /> Returns that compound.</h2>
        <p className="mt-8 text-[14px] text-white/60">Follow how the parts connect</p>
        <div className="mt-4 flex justify-center gap-1 md:gap-4" role="tablist">
          {stages.map((n, i) => <button key={n} role="tab" aria-selected={s === i} onClick={() => { setS(i); setAuto(false); }} className={`rounded-full px-3 py-1.5 font-display text-[15px] font-medium md:text-[17px] ${s === i ? "bg-white/12" : "text-white/80"}`}>{n}</button>)}
        </div>
        <div className="mt-8 space-y-4 rounded-[28px] border border-white/15 p-3 text-left md:rounded-[56px] md:p-9">
          <div className={box}>
            <p className="flex items-center gap-2 font-display font-medium"><Building2 size={16} /> Your business</p>
            <div className="mt-4 overflow-hidden"><div className="marquee gap-8 pr-8">{[...feed, ...feed, ...feed, ...feed].map((f, i) => <span key={i} className="flex items-center gap-2 whitespace-nowrap text-[13px] text-white/70"><Loader2 size={14} />{f}</span>)}</div></div>
            <div className={`mt-5 grid gap-4 border-t border-white/10 pt-4 md:grid-cols-3 ${s === 0 ? "" : "opacity-50"}`}>
              <Chips title="Conversations" items={["Voice", "Chat", "Email", "SMS"]} />
              <Chips title="Systems" items={["CRM", "Contact center", "ERP", "Warehouse"]} />
              <Chips title="Business context" items={["Knowledge", "Policies", "Products", "Journeys"]} />
            </div>
          </div>
          <div className={`${box} text-center`}>
            <p className="flex items-center gap-2 text-left font-display font-medium"><Icon name="sparkles" size={16} /> The AgentWhisper Platform</p>
            <span className="mt-5 inline-flex items-center gap-1.5 rounded-md bg-iris px-3 py-1 text-[12px]"><Lightbulb size={13} /> {s === 0 ? "Insight discovered" : stages[s]}</span>
            <p className="mx-auto mt-3 w-fit rounded-lg bg-ink px-3 py-1.5 text-[13px] font-semibold">{insights[s]}</p>
            <div className="mt-6 grid gap-3 md:grid-cols-3">
              {[["Automating workflows", "In-conversation · Multi-conversation · Back office", 1], ["Automating conversations", "Omnichannel · Inbound · Outbound", 2], ["Augmenting people", "Agents · Supervisors · Leaders", 3]].map(([t, d, n]) => (
                <div key={t as string} className={`rounded-lg border p-3 transition ${s === n ? "border-white/50 bg-white/15" : "border-white/10 bg-white/5"}`}><p className="text-[13px] font-semibold">{t}</p><p className="mt-1 text-[11px] text-white/55">{d}</p></div>
              ))}
            </div>
          </div>
          <div className={`${box} flex flex-wrap items-center justify-between gap-3`}>
            <p className="font-display font-medium">Outcomes</p>
            <div className="flex flex-wrap gap-5 text-[13px]">{["Revenue", "CSAT", "Resolution", "Cost"].map((o) => <span key={o} className="flex items-center gap-2"><span className="grid size-5 place-items-center rounded-full bg-iris/70">{o === "Cost" ? <ArrowDown size={12} /> : <ArrowUp size={12} />}</span>{o}</span>)}</div>
          </div>
        </div>
        <p className="mt-6 text-[14px] text-white/80">{scenarios[s].headline} <Link href={`/customer-stories/${scenarios[s].slug}`} className="ml-2 border-b border-white/40 font-semibold">Read the scenario</Link></p>
      </div>
    </section>
  );
}

const products: { name: string; href: string; text: string; kind: Kind }[] = [
  { name: "AI Agent", href: "/ai-agent", text: "Offer always-available, personal service that customers like and your business can stand behind, across channels and languages.", kind: "chat" },
  { name: "Deputy Agent", href: "/deputy-agent", text: "Take work from request to done with a long-running agent that plans, acts and asks for sign-off.", kind: "workflow" },
  { name: "Agentic Assist", href: "/agentic-assist", text: "Put context-aware guidance, answers and automation beside your team in every conversation.", kind: "assist" },
  { name: "Conversation Intelligence", href: "/conversation-intelligence", text: "Find out what really drives great experiences, then act on it.", kind: "analytics" },
];

export function ProductAccordion() {
  const [a, setA] = useState(0);
  return (
    <section className="section">
      <div className="wrap">
        <p className="eyebrow">Products</p>
        <h2 className="h2 mt-4 max-w-[560px]">Analyze, assist and automate the whole customer lifecycle</h2>
        <div className="mt-8 flex w-fit gap-2 rounded-full bg-mist px-3 py-2.5">{products.map((p, i) => <button key={p.name} aria-label={`Show ${p.name}`} onClick={() => setA(i)} className={`h-1.5 rounded-full transition-all ${a === i ? "w-6 bg-[#999]" : "w-1.5 bg-[#bbb]"}`} />)}</div>
        <div className="mt-9 flex flex-col gap-3 lg:h-[437px] lg:flex-row">
          {products.map((p, i) => a === i ? (
            <div key={p.name} className="haze relative flex min-h-[420px] flex-col overflow-hidden rounded-2xl p-5 lg:flex-[4]">
              <div className="flex-1"><MockUI kind={p.kind} /></div>
              <div className="mt-4 rounded-xl bg-white/85 p-4"><h3 className="h3">{p.name}</h3><p className="mt-1 text-[14px]">{p.text}</p><Link href={p.href} className="mt-2 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand">Explore <ArrowRight size={14} /></Link></div>
            </div>
          ) : (
            <button key={p.name} onClick={() => setA(i)} onMouseEnter={() => setA(i)} className="haze flex items-start justify-center rounded-2xl p-4 opacity-70 transition lg:flex-1">
              <span className="rounded-md bg-white/80 px-1.5 py-2 font-display text-[13px] font-medium text-ink lg:[writing-mode:vertical-rl]">{p.name}</span>
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}

export function IndustryCarousel() {
  const [a, setA] = useState(1);
  const n = industries.length;
  const go = (d: number) => setA((v) => (v + d + n) % n);
  return (
    <section className="section overflow-hidden text-center">
      <p className="eyebrow">Deep domain expertise</p>
      <h2 className="h2 mt-4 px-5">Changing the experience in every industry</h2>
      <div className="wrap mt-9 flex items-center justify-between">
        <button onClick={() => go(-1)} aria-label="Previous industry" className="grid size-9 place-items-center rounded-full bg-mist"><ArrowLeft size={15} /></button>
        <div className="flex gap-1.5 rounded-full bg-mist px-3 py-2.5">{industries.map((x, i) => <button key={x.href} aria-label={x.label} onClick={() => setA(i)} className={`h-1.5 rounded-full ${a === i ? "w-6 bg-[#999]" : "w-1.5 bg-[#bbb]"}`} />)}</div>
        <button onClick={() => go(1)} aria-label="Next industry" className="grid size-9 place-items-center rounded-full bg-mist"><ArrowRight size={15} /></button>
      </div>
      <div className="relative mt-8 h-[480px]">
        {industries.map((x, i) => {
          let d = i - a; if (d > n / 2) d -= n; if (d < -n / 2) d += n;
          return (
            <div key={x.href} className="absolute left-1/2 top-0 w-[78vw] max-w-[460px] text-left transition-all duration-500" style={{ transform: `translateX(calc(-50% + ${d} * (min(78vw, 460px) + 38px)))`, opacity: Math.abs(d) > 2 ? 0 : 1, pointerEvents: Math.abs(d) > 1 ? "none" : "auto" }} aria-hidden={d !== 0}>
              <button onClick={() => setA(i)} className="relative block w-full overflow-hidden rounded-2xl" tabIndex={d === 0 ? 0 : -1}>
                <Scene i={i} icon={<Icon name={x.icon} size={96} />} className={d === 0 ? "h-[340px]" : "h-[262px]"} />
                <span className="absolute left-4 top-4 rounded-md bg-white px-3 py-1 font-display text-[13px] font-medium text-ink">{x.label}</span>
              </button>
              {d === 0 && <div className="mt-4"><p className="text-[15px]">{industryBlurbs[x.href]}</p><Link href={x.href} className="mt-3 inline-flex items-center gap-1.5 text-[14px] font-semibold text-brand">See more <ArrowRight size={14} /></Link></div>}
            </div>
          );
        })}
      </div>
    </section>
  );
}

export function Outcomes() {
  const row = (items: typeof outcomes, rev: boolean) => (
    <div className="overflow-hidden"><div className={`marquee gap-4 pr-4 ${rev ? "marquee-rev" : ""}`}>
      {[...items, ...items].map((o, i) => (
        <Link key={i} href={`/customer-stories/${o.slug}`} className={`flex h-[154px] shrink-0 flex-col justify-between rounded-2xl border border-line p-5 ${o.stat ? "w-[200px] bg-gradient-to-br from-white to-[#c5d4f6]" : "w-[330px] bg-white"}`}>
          {o.stat ? <div><p className="font-display text-[34px] font-medium text-ink">{o.stat}</p><p className="text-[13px]">{o.text}</p></div> : <p className="text-[13.5px] leading-relaxed text-ink">{o.text}</p>}
          <p className="flex items-center justify-between font-mono text-[11px] uppercase">{o.tag}<ArrowUpRight size={14} /></p>
        </Link>
      ))}
    </div></div>
  );
  return (
    <section className="section overflow-hidden bg-mist text-center">
      <p className="eyebrow">Built for production</p>
      <h2 className="h2 mx-auto mt-4 max-w-[520px] px-5">Turning good conversations into measurable results</h2>
      <p className="mt-3 text-[13px] text-[#777]">Illustrative scenarios and targets, not customer testimonials.</p>
      <div className="mt-12 space-y-4 text-left">{row(outcomes.slice(0, 6), false)}{row(outcomes.slice(6), true)}</div>
    </section>
  );
}
