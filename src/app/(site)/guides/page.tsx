import { PageHero } from "@/components/site/Company";
import { ArticleCard } from "@/components/site/Blocks";
import { CtaBand } from "@/components/site/Footer";
import { guides as list } from "@/content/library";
export const metadata = { title: "Guides" };
export default function Page() {
  return (<>
    <PageHero eyebrow="Guides" title="AgentWhisper guides" />
    <section className="section"><div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">{list.map((a, i) => <ArticleCard key={a.slug} href={"/guides/" + a.slug} tag={a.tag} title={a.title} summary={a.summary} i={i} />)}</div></section>
    <CtaBand />
  </>);
}
