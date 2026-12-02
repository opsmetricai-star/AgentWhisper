import Link from "next/link";
import { ArrowRight, Check, CheckCircle2, ChevronDown } from "lucide-react";
import type { Block, Page } from "@/content/types";
import { blog, guides, stories } from "@/content/library";
import { industries } from "@/content/nav";
import { MockUI, Scene } from "./Visuals";
import { Icon } from "./Icon";
import { CtaBand } from "./Footer";
import { Demo } from "./Demo";

const Points = ({ points }: { points?: string[] }) =>
  points?.length ? <ul className="mt-6 space-y-3">{points.map((p) => <li key={p} className="flex gap-3 text-[14.5px]"><CheckCircle2 size={18} className="mt-0.5 shrink-0 text-emerald-600" />{p}</li>)}</ul> : null;

export function Faq({ items }: { items: [string, string][] }) {
  return (
    <section className="section"><div className="wrap max-w-[920px]"><h2 className="h2 text-center">Frequently asked questions</h2>
      <div className="mt-12">{items.map(([q, a]) => (
        <details key={q} className="group border-b border-line py-5">
          <summary className="flex cursor-pointer list-none items-center justify-between gap-4"><h3 className="font-display text-[18px]">{q}</h3><ChevronDown size={18} className="shrink-0 group-open:rotate-180" /></summary>
          <p className="mt-3 text-[15px] leading-relaxed">{a}</p>
        </details>
      ))}</div>
    </div></section>
  );
}

export function ArticleCard({ href, tag, title, summary, i }: { href: string; tag: string; title: string; summary: string; i: number }) {
  return (
    <Link href={href} className="card group overflow-hidden">
      <Scene i={i} className="h-[180px]" />
      <div className="p-5"><p className="eyebrow !text-[10px]">{tag}</p><h3 className="mt-3 font-display text-[18px] leading-snug group-hover:text-brand">{title}</h3><p className="mt-2 text-[14px]">{summary}</p></div>
    </Link>
  );
}

function Render({ b, i }: { b: Block; i: number }) {
  switch (b.t) {
    case "demo": return <Demo />;
    case "logos": return (
      <section className="py-14"><p className="eyebrow text-center">Designed for teams in demanding industries</p>
        <div className="mt-8 overflow-hidden"><div className="marquee gap-14 pr-14">{[...industries, ...industries].map((x, n) => <span key={n} className="flex items-center gap-2.5 whitespace-nowrap font-display text-[18px] text-[#777]"><Icon name={x.icon} size={24} />{x.label}</span>)}</div></div>
      </section>);
    case "cards": {
      const dark = b.tone === "dark";
      return (
        <section className={`section ${dark ? "grain" : b.tone === "mist" ? "bg-mist" : ""}`}><div className="wrap">
          <h2 className={`h2 mx-auto max-w-[640px] text-center ${dark ? "!text-white" : ""}`}>{b.title}</h2>
          <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${b.cols === 4 ? "lg:grid-cols-4" : b.cols === 2 ? "" : "lg:grid-cols-3"}`}>
            {b.items.map(([t, d]) => <article key={t} className={`rounded-2xl border p-6 ${dark ? "border-white/10 bg-white/[0.07] text-white/75" : "border-line bg-white"}`}><span className="mb-5 grid size-9 place-items-center rounded-lg bg-brand text-white"><Check size={17} /></span><h3 className={`h3 ${dark ? "!text-white" : ""}`}>{t}</h3><p className="mt-3 text-[14px] leading-relaxed">{d}</p></article>)}
          </div></div></section>);
    }
    case "rows": return (
      <section className="section"><div className="wrap">
        {b.title && <h2 className="h2 mx-auto mb-16 max-w-[680px] text-center">{b.title}</h2>}
        <div className="space-y-16 md:space-y-28">{b.rows.map((r, n) => (
          <div key={r.title} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
            <div className={n % 2 ? "lg:order-2" : ""}><h3 className="h2">{r.title}</h3><p className="mt-5 text-[15.5px] leading-relaxed">{r.text}</p><Points points={r.points} /></div>
            <div className="haze h-[380px] overflow-hidden rounded-2xl p-6"><MockUI kind={r.kind} /></div>
          </div>))}
        </div></div></section>);
    case "feature": {
      const dark = b.tone === "dark";
      return (
        <section className={`py-14 md:py-20 ${dark ? "grain" : b.tone === "mist" ? "bg-mist" : ""}`}><div className="wrap grid items-center gap-8 lg:grid-cols-2 lg:gap-20">
          <div className={`${i % 2 ? "lg:order-2" : ""} ${dark ? "text-white/75" : ""}`}><h2 className={`h2 ${dark ? "!text-white" : ""}`}>{b.title}</h2><p className="mt-5 text-[15.5px] leading-relaxed">{b.text}</p><Points points={b.points} /></div>
          <div className={`h-[340px] overflow-hidden rounded-2xl p-6 ${dark ? "bg-white/10" : "haze"}`}><MockUI kind={b.kind} /></div>
        </div></section>);
    }
    case "scenarios": return (
      <section className="section bg-mist"><div className="wrap"><h2 className="h2 mx-auto max-w-[620px] text-center">{b.title}</h2><p className="mt-3 text-center text-[13px]">Illustrative scenarios, not real customer results.</p>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{stories.slice(i % 4, (i % 4) + 3).map((s, n) => <ArticleCard key={s.slug} href={`/customer-stories/${s.slug}`} tag={s.industry} title={s.title} summary={s.summary} i={n + i} />)}</div></div></section>);
    case "lifecycle": return (
      <section className="section"><div className="wrap text-center"><h2 className="h2">A disciplined lifecycle for AI agents</h2>
        <div className="mt-12 grid gap-4 text-left sm:grid-cols-2 lg:grid-cols-4">{[["Discover", "Find what to automate.", "/automation-discovery"], ["Build", "Define goals and guardrails.", "/ai-agent-build"], ["Test & Deploy", "Simulate, score and publish.", "/ai-agent-test-and-deploy"], ["Optimize", "Review and improve.", "/ai-agent-optimize"]].map(([t, d, h], n) => (
          <Link key={t} href={h} className="card p-6 hover:border-brand"><span className="eyebrow">0{n + 1}</span><h3 className="h3 mt-8">{t}</h3><p className="mt-2 text-[14px]">{d}</p><ArrowRight size={16} className="mt-4 text-brand" /></Link>))}</div></div></section>);
    case "faq": return <Faq items={b.items} />;
    case "resources": return (
      <section className="section"><div className="wrap"><h2 className="h2">Helpful resources</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-3">{[["/blog/" + blog[i % 6].slug, blog[i % 6]], ["/guides/" + guides[(i + 2) % 6].slug, guides[(i + 2) % 6]], ["/blog/" + blog[(i + 3) % 6].slug, blog[(i + 3) % 6]]].map(([h, x], n) => { const a = x as (typeof blog)[number]; return <ArticleCard key={n} href={h as string} tag={a.tag} title={a.title} summary={a.summary} i={n + 4} />; })}</div></div></section>);
  }
}

function Hero({ p }: { p: Page }) {
  const book = <Link href="/request-a-demo" className="btn-blue">Book a demo <ArrowRight size={16} /></Link>;
  if (p.hero === "split") return (
    <section className="wrap grid gap-8 pb-12 pt-16 md:pb-20 md:pt-[100px] lg:grid-cols-2 lg:gap-20">
      <div className="rise"><p className="eyebrow">{p.name}</p><h1 className="h1 mt-6 max-w-[540px]">{p.title}</h1><div className="mt-8">{book}</div></div>
      <p className="rise text-[16px] leading-relaxed lg:pt-14">{p.intro}</p>
    </section>);
  if (p.hero === "industry") {
    const n = industries.findIndex((x) => x.href === "/" + p.slug);
    return (
      <section className="px-3 pt-3 md:px-6"><div className="relative overflow-hidden rounded-3xl">
        <Scene i={n} className="absolute inset-0" />
        <div className="rise relative px-6 py-24 text-center text-white md:py-36"><p className="eyebrow !text-white/70">Automate · Analyze · Augment</p><h1 className="h1 mx-auto mt-5 max-w-[720px] !text-white">{p.title}</h1><p className="mx-auto mt-5 max-w-[600px] text-white/80">{p.intro}</p><div className="mt-8">{book}</div></div>
      </div></section>);
  }
  return (
    <section className="px-3 pt-1 md:px-6"><div className="dawn rise rounded-[32px] px-5 py-16 text-center md:py-24">
      <p className="eyebrow">{p.name}</p><h1 className="h1 mx-auto mt-5 max-w-[700px]">{p.title}</h1><p className="mx-auto mt-6 max-w-[640px] leading-relaxed">{p.intro}</p><div className="mt-8">{book}</div>
    </div></section>);
}

export function PageView({ p }: { p: Page }) {
  return (<><Hero p={p} />{p.blocks.map((b, i) => <Render key={i} b={b} i={i} />)}<CtaBand title={p.cta} /></>);
}
