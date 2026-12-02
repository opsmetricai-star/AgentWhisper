import { Check } from "lucide-react";
import type { Item } from "@/content/types";

export function PageHero({ eyebrow, title, text }: { eyebrow: string; title: string; text?: string }) {
  return <section className="px-3 pt-1 md:px-6"><div className="dawn rise rounded-[32px] px-5 py-16 text-center md:py-24"><p className="eyebrow">{eyebrow}</p><h1 className="h1 mx-auto mt-5 max-w-[720px]">{title}</h1>{text && <p className="mx-auto mt-5 max-w-[620px] leading-relaxed">{text}</p>}</div></section>;
}
export function Grid({ title, items, tone, cols = 3 }: { title: string; items: Item[]; tone?: "mist" | "dark"; cols?: 3 | 4 }) {
  const dark = tone === "dark";
  return (
    <section className={`section ${dark ? "grain" : tone ? "bg-mist" : ""}`}><div className="wrap"><h2 className={`h2 text-center ${dark ? "!text-white" : ""}`}>{title}</h2>
      <div className={`mt-12 grid gap-5 sm:grid-cols-2 ${cols === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3"}`}>{items.map(([t, d]) => <article key={t} className={`rounded-2xl border p-6 ${dark ? "border-white/10 bg-white/[0.07] text-white/75" : "border-line bg-white"}`}><Check size={18} className={dark ? "text-white" : "text-brand"} /><h3 className={`h3 mt-5 ${dark ? "!text-white" : ""}`}>{t}</h3><p className="mt-3 text-[14px] leading-relaxed">{d}</p></article>)}</div>
    </div></section>
  );
}
