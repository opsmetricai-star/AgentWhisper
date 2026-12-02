import { Check } from "lucide-react";
import { Badge, Panel, Title } from "@/components/app/bits";
import { getSession } from "@/lib/session";
import { plans, rank } from "@/content/plans";
export default async function Page({ searchParams }: { searchParams: Promise<{ plan?: string }> }) {
  const [{ plan }, s] = await Promise.all([searchParams, getSession()]);
  const checkout = (link: string) => { const u = new URL(link); u.searchParams.set("prefilled_email", s.user.email ?? ""); u.searchParams.set("client_reference_id", s.orgId); return u.toString(); };
  return (<><Title title="Billing" text={"Current plan: " + s.plan.name} />
    <p className="mb-4 rounded-lg bg-blue-50 p-3 text-[13px] text-blue-900">Your plan changes only after Stripe confirms the payment to our server or an administrator verifies it. This can take a moment; refresh this page afterwards.</p>
    <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-4">{plans.map((p) => <Panel key={p.id} className={plan === p.id ? "!border-brand ring-2 ring-brand/20" : ""}>
      <div className="flex justify-between"><h2 className="text-[18px]">{p.name}</h2>{s.plan.id === p.id && <Badge>active</Badge>}</div><p className="mt-3 font-display text-[32px] text-ink">${p.price}<span className="text-[13px]">/mo</span></p>
      <ul className="my-4 space-y-2">{p.features.map((f) => <li key={f} className="flex gap-2 text-[13px]"><Check size={15} className="shrink-0 text-brand" />{f}</li>)}</ul>
      {rank[p.id] > rank[s.plan.id] && (p.link ? <a href={checkout(p.link)} target="_blank" rel="noreferrer" className="btn-blue w-full">Upgrade</a> : <p className="text-[12px] text-red-700">Payment link not configured.</p>)}
    </Panel>)}</div>
    {s.plan.id !== "free" && <p className="mt-4 text-[13px]">To change or cancel, use the link in your Stripe receipt or contact us.</p>}</>);
}
