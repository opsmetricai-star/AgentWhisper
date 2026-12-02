import Link from "next/link";
import { PageHero } from "@/components/site/Company";
import { ArticleCard } from "@/components/site/Blocks";
import { CtaBand } from "@/components/site/Footer";
import { blog, guides, news, stories } from "@/content/library";
export const metadata = { title: "Resource library" };
export default function Page() {
  const groups = [["Blog", "blog", blog], ["Guides", "guides", guides], ["Scenarios", "customer-stories", stories], ["News", "news", news]] as const;
  return (<>
    <PageHero eyebrow="Resources" title="Resource library" text="Reading for people who run customer experience." />
    {groups.map(([n, p, list], g) => <section key={n} className={"py-16 " + (g % 2 ? "bg-mist" : "")}><div className="wrap"><div className="flex items-end justify-between"><h2 className="h2">{n}</h2><Link href={"/" + p} className="text-[14px] font-semibold text-brand">View all</Link></div><div className="mt-8 grid gap-5 md:grid-cols-3">{list.slice(0, 3).map((a, i) => <ArticleCard key={a.slug} href={"/" + p + "/" + a.slug} tag={a.tag} title={a.title} summary={a.summary} i={i + g * 2} />)}</div></div></section>)}
    <CtaBand />
  </>);
}
