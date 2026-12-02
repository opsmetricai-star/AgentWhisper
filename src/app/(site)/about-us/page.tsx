import { Grid, PageHero } from "@/components/site/Company";
import { CtaBand } from "@/components/site/Footer";
import Link from "next/link";
import { news } from "@/content/library";
export const metadata = { title: "About" };
export default function Page() {
  return (<>

    <PageHero eyebrow="About" title="Changing customer experience with an AI operating system" text="We think every conversation holds the information needed to make the next one better." />
    <Grid title="AgentWhisper at a glance" cols={4} items={[["3 pillars", "Automate, augment and analyze."], ["1 record", "A shared history of conversations behind every product."], ["9 industries", "Dedicated solution guidance."], ["4 plans", "Start free and grow monthly."]]} />
    <Grid tone="mist" title="Turning conversations into an advantage" items={[["Understand", "Know what customers need."], ["Improve", "Help people do their best work."], ["Automate", "Remove repetitive effort responsibly."]]} />
    <section className="section"><div className="wrap grid gap-10 lg:grid-cols-2"><h2 className="h2">Our story</h2><div className="space-y-4 leading-relaxed"><p>Most service teams learn about their customers from a small sample of reviews and an occasional survey. The rest of what customers say goes unread.</p><p>AgentWhisper was created to put that information to work: to analyze it, to help the person in the conversation, and to automate what is ready to be automated.</p><p>We are an early-stage product. Leadership, adviser and investor details will appear here when we have them to publish.</p></div></div></section>
    <section className="section bg-mist"><div className="wrap"><h2 className="h2">AgentWhisper news</h2>{news.map((n) => <Link key={n.slug} href={"/news/" + n.slug} className="card mt-8 block p-6"><p className="eyebrow">{n.tag}</p><h3 className="h3 mt-3">{n.title}</h3></Link>)}</div></section>
    <CtaBand title="Come and build with us" />
  </>);
}
