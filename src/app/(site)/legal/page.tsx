import Link from "next/link";
import { PageHero } from "@/components/site/Company";
import { legal } from "@/content/library";
export const metadata = { title: "Legal" };
export default function Page() {
  return (<><PageHero eyebrow="Legal" title="AgentWhisper legal terms and documents" text="All documents are drafts pending review by counsel." /><div className="wrap section max-w-[860px]">{legal.map((d) => <Link key={d.slug} href={"/legal/" + d.slug} className="flex justify-between border-b border-line py-5 font-display text-[18px] text-ink hover:text-brand">{d.title}<span>→</span></Link>)}</div></>);
}
