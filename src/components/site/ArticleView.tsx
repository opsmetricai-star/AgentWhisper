import Link from "next/link";
import type { Article } from "@/content/library";
import { CtaBand } from "./Footer";
import { PageHero } from "./Company";

export function ArticleView({ a, back, backLabel, children }: { a: Article; back: string; backLabel: string; children?: React.ReactNode }) {
  return (<>
    <PageHero eyebrow={a.tag} title={a.title} text={a.summary} />
    <article className="section"><div className="wrap max-w-[860px]"><Link href={back} className="text-[14px] text-brand">← {backLabel}</Link>{children}{a.body.map(([h, t]) => <section key={h} className="mt-10"><h2 className="h3">{h}</h2><p className="mt-3 leading-[1.8]">{t}</p></section>)}</div></article>
    <CtaBand />
  </>);
}
