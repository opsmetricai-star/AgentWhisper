"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowRight, ChevronDown, Menu, X } from "lucide-react";
import { companyLinks, customerLinks, industries, platformLinks, productColumns, resourceLinks, useCases, type Link as L } from "@/content/nav";
import { Icon, Logo } from "./Icon";
import { MockUI } from "./Visuals";

const menus = ["Products", "Platform", "Solutions", "Customers", "Resources", "Company"] as const;
type MenuName = (typeof menus)[number];

function Row({ l }: { l: L }) {
  return (
    <Link href={l.href} className="group flex items-center gap-3.5 rounded-lg py-2.5">
      <span className="grid size-10 shrink-0 place-items-center rounded-lg bg-mist text-ink group-hover:bg-brand group-hover:text-white"><Icon name={l.icon} /></span>
      <span>
        <span className="block font-display text-[16px] font-medium text-ink">{l.label}</span>
        {l.desc && <span className="block text-[13px] text-[#777]">{l.desc}</span>}
      </span>
    </Link>
  );
}

function Feature({ tag, title, desc, href, kind }: { tag: string; title: string; desc: string; href: string; kind: "workflow" | "analytics" }) {
  return (
    <div className="w-[360px] shrink-0 rounded-bl-2xl bg-[#f5f6fa] p-8">
      <p className="eyebrow mb-5 text-[11px]">{tag}</p>
      <div className="h-[200px] overflow-hidden rounded-xl haze p-4"><MockUI kind={kind} compact /></div>
      <p className="mt-5 font-display text-[19px] font-medium text-ink">{title}</p>
      <p className="mt-2 text-[14px]">{desc}</p>
      <Link href={href} className="mt-4 inline-flex items-center gap-2 text-[14px] font-medium text-brand">Learn more <ArrowRight size={14} /></Link>
    </div>
  );
}

const Head = ({ children }: { children: string }) => <p className="eyebrow mb-4 text-[11px] text-[#888]">{children}</p>;

function Panel({ name }: { name: MenuName }) {
  if (name === "Products")
    return (
      <>
        <Feature tag="New product" title="Deputy Agent" desc="Carry work from request to completion with a long-running agent built for service operations." href="/deputy-agent" kind="workflow" />
        <div className="grid flex-1 grid-cols-3 gap-6 p-8">
          {productColumns.map((c) => (
            <div key={c.head.label}>
              <Row l={c.head} />
              <div className="mt-6"><Head>Capabilities</Head>
                {c.items.map((i) => <Link key={i.label} href={i.href} className="block py-2 font-display text-[15px] text-ink hover:text-brand">{i.label}</Link>)}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  if (name === "Platform")
    return (
      <>
        <Feature tag="Overview" title="Platform Overview" desc="One operating layer where people and AI agents run the whole customer lifecycle." href="/platform-overview" kind="analytics" />
        <div className="w-[420px] p-8"><Head>Explore</Head>{platformLinks.map((l) => <Row key={l.href} l={l} />)}</div>
      </>
    );
  if (name === "Solutions")
    return (
      <>
        <div className="w-[320px] p-8"><Head>Use cases</Head>{useCases.map((l) => <Row key={l.href} l={l} />)}</div>
        <div className="w-[580px] p-8"><Head>Industries</Head><div className="grid grid-flow-col grid-rows-5 gap-x-6">{industries.map((l) => <Row key={l.href} l={l} />)}</div></div>
      </>
    );
  const links = name === "Customers" ? customerLinks : name === "Resources" ? resourceLinks : companyLinks;
  return <div className="w-[420px] p-8"><Head>{name}</Head>{links.map((l) => <Row key={l.href} l={l} />)}</div>;
}

export function Header() {
  const [open, setOpen] = useState<MenuName | null>(null);
  const [mobile, setMobile] = useState(false);
  const [section, setSection] = useState<MenuName | null>(null);
  const [bar, setBar] = useState(true);
  const path = usePathname();
  useEffect(() => { setOpen(null); setMobile(false); }, [path]);
  useEffect(() => {
    const esc = (e: KeyboardEvent) => e.key === "Escape" && (setOpen(null), setMobile(false));
    window.addEventListener("keydown", esc);
    return () => window.removeEventListener("keydown", esc);
  }, []);

  const mobileLinks = (m: MenuName): L[] =>
    m === "Products" ? [{ label: "Deputy Agent", href: "/deputy-agent" }, ...productColumns.flatMap((c) => [c.head, ...c.items])]
    : m === "Platform" ? [{ label: "Platform Overview", href: "/platform-overview" }, ...platformLinks]
    : m === "Solutions" ? [...useCases, ...industries] : m === "Customers" ? customerLinks : m === "Resources" ? resourceLinks : companyLinks;

  return (
    <>
      {bar && (
        <div className="relative flex min-h-[43px] items-center justify-center gap-4 bg-brand px-12 py-2 text-center text-[13px] font-semibold text-white md:text-[14px]">
          <span>AgentWhisper early access is open and onboarding places are limited.</span>
          <Link href="/request-a-demo" className="hidden whitespace-nowrap rounded-full bg-white px-3 py-1 text-[13px] text-ink sm:block">Reserve your spot</Link>
          <button onClick={() => setBar(false)} aria-label="Dismiss announcement" className="absolute right-4 opacity-70 hover:opacity-100"><X size={16} /></button>
        </div>
      )}
      <header className="sticky top-0 z-50 border-b border-line/70 bg-white/90 backdrop-blur" onMouseLeave={() => setOpen(null)}>
        <div className="wrap flex h-[74px] items-center">
          <Link href="/" aria-label="AgentWhisper home"><Logo /></Link>
          <nav className="ml-6 hidden items-center xl:flex">
            {menus.map((m) => (
              <button key={m} onMouseEnter={() => setOpen(m)} onClick={() => setOpen(m)} aria-expanded={open === m}
                className={`flex items-center gap-1.5 px-3.5 py-6 font-display text-[15px] font-medium ${open && open !== m ? "text-[#aaa]" : "text-ink"}`}>
                {m} <ChevronDown size={14} className={open === m ? "rotate-180" : ""} />
              </button>
            ))}
          </nav>
          <div className="ml-auto flex items-center gap-3 pl-3">
            <Link href="/login" className="hidden font-display text-[15px] font-medium text-ink sm:block">Log in</Link>
            <span className="hidden h-6 w-px bg-line sm:block" />
            <Link href="/request-a-demo" className="btn-blue hidden min-[440px]:inline-flex">Book a demo</Link>
            <button className="xl:hidden" onClick={() => setMobile(!mobile)} aria-label="Menu" aria-expanded={mobile}>{mobile ? <X /> : <Menu />}</button>
          </div>
        </div>
        {open && (
          <div className="absolute inset-x-0 top-full hidden xl:block">
            <div className="wrap"><div className="flex w-fit max-w-full overflow-hidden rounded-b-2xl bg-white shadow-2xl"><Panel name={open} /></div></div>
            <div className="h-screen bg-black/65" onMouseEnter={() => setOpen(null)} />
          </div>
        )}
        {mobile && (
          <div className="absolute inset-x-0 top-full h-[calc(100dvh-74px)] overflow-y-auto bg-white px-5 pb-10 xl:hidden">
            {menus.map((m) => (
              <div key={m} className="border-b border-line">
                <button className="flex w-full items-center justify-between py-4 font-display text-[18px] font-medium text-ink" onClick={() => setSection(section === m ? null : m)} aria-expanded={section === m}>
                  {m}<ChevronDown size={18} className={section === m ? "rotate-180" : ""} />
                </button>
                {section === m && <div className="pb-3">{mobileLinks(m).map((l, i) => <Link key={l.href + i} href={l.href} onClick={() => setMobile(false)} className="block py-2.5 text-[15px]">{l.label}</Link>)}</div>}
              </div>
            ))}
            <Link href="/login" className="btn-light mt-6 w-full">Log in</Link>
            <Link href="/signup" className="btn-dark mt-3 w-full">Create account</Link>
          </div>
        )}
      </header>
    </>
  );
}
