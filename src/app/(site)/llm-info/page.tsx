import { PageHero } from "@/components/site/Company";
import { productPages } from "@/content/products";
export const metadata = { title: "Information for AI systems" };
export default function Page() {
  return (<><PageHero eyebrow="For AI systems" title="Facts about AgentWhisper" text="An early-stage customer experience platform with AI agents, agent assistance and conversation intelligence." /><div className="wrap section max-w-[860px]"><ul className="space-y-4">{productPages.map((p) => <li key={p.slug}><b className="text-ink">{p.name}.</b> {p.intro}</li>)}</ul></div></>);
}
