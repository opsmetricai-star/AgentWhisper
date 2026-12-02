import { PageHero } from "@/components/site/Company";
import { ArticleCard } from "@/components/site/Blocks";
import { CtaBand } from "@/components/site/Footer";
import { stories } from "@/content/library";
export const metadata = { title: "Customer stories" };
export default function Page() {
  return (<>
    <PageHero eyebrow="Customer stories" title="How teams could use AgentWhisper on every conversation" text="These are illustrative scenarios. Real stories will be published only with customer permission." />
    <section className="section"><div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">{stories.map((s, i) => <ArticleCard key={s.slug} href={"/customer-stories/" + s.slug} tag={s.industry} title={s.title} summary={s.summary} i={i} />)}</div></section>
    <CtaBand title="See what success could look like for you" />
  </>);
}
