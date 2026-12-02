import Link from "next/link";
import { Check } from "lucide-react";
import { plans } from "@/content/plans";
import { Faq } from "@/components/site/Blocks";
import { CtaBand } from "@/components/site/Footer";
import { PageHero } from "@/components/site/Company";
export const metadata = { title: "Pricing" };
export default function Pricing() {
  return (<>
    <PageHero eyebrow="Pricing" title="Plans that grow with your conversations" text="Monthly subscriptions. One credit covers one AI action." />
    <section className="py-16"><div className="wrap grid gap-5 md:grid-cols-2 xl:grid-cols-4">
      {plans.map((p) => (
        <article key={p.id} className={"card flex flex-col p-7 " + (p.id === "plus" ? "!border-brand ring-2 ring-brand/20" : "")}>
          <h2 className="h3">{p.name}</h2><p className="mt-2 min-h-10 text-[14px]">{p.blurb}</p>
          <p className="mt-5 font-display text-[44px] font-medium text-ink">${p.price}<span className="text-[15px] text-body"> /month</span></p>
          <Link href={p.id === "free" ? "/signup" : "/dashboard/billing?plan=" + p.id} className={"mt-5 " + (p.id === "plus" ? "btn-blue" : "btn-dark")}>{p.id === "free" ? "Start free" : "Choose " + p.name}</Link>
          <ul className="mt-7 space-y-3">{p.features.map((f) => <li key={f} className="flex gap-2.5 text-[14px]"><Check size={17} className="shrink-0 text-brand" />{f}</li>)}</ul>
        </article>))}
    </div></section>
    <section className="pb-16"><div className="wrap overflow-x-auto"><table className="w-full min-w-[560px] text-left text-[14px]"><thead><tr className="border-b border-line"><th className="py-3">Limits</th>{plans.map((p) => <th key={p.id}>{p.name}</th>)}</tr></thead><tbody><tr className="border-b border-line"><td className="py-3">AI credits per month</td>{plans.map((p) => <td key={p.id}>{p.credits.toLocaleString("en-US")}</td>)}</tr><tr className="border-b border-line"><td className="py-3">AI agents</td>{plans.map((p) => <td key={p.id}>{p.agents}</td>)}</tr></tbody></table></div></section>
    <Faq items={[["When is my plan activated?", "After Stripe confirms payment to our server, or an administrator verifies it. Returning from checkout alone does not change your plan."], ["Which email should I use at checkout?", "The email on your AgentWhisper account."], ["What happens at my credit limit?", "AI actions pause until the next month or an upgrade. Your data stays available."], ["How do I cancel?", "Use the link in your Stripe receipt or contact us."]]} />
    <CtaBand />
  </>);
}
