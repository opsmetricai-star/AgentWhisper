import Link from "next/link";
import { PageHero } from "@/components/site/Company";
import { Faq } from "@/components/site/Blocks";
import { helpTopics } from "@/content/library";
export const metadata = { title: "Help center" };
export default function Page() {
  return (<><PageHero eyebrow="Help center" title="Setup and troubleshooting" /><Faq items={helpTopics} /><p className="pb-20 text-center">Still stuck? <Link href="/contact-us" className="text-brand underline">Contact us</Link>.</p></>);
}
