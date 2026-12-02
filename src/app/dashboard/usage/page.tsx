import { Empty, Panel, Stat, Title, date } from "@/components/app/bits";
import { Bars } from "@/components/app/Charts";
import { getSession, usageThisMonth } from "@/lib/session";
export default async function Page() {
  const s = await getSession();
  const { events, used } = await usageThisMonth(s);
  const by = Object.entries(events.reduce<Record<string, number>>((m, e) => ((m[e.feature] = (m[e.feature] ?? 0) + e.credits), m), {})).map(([name, value]) => ({ name, value }));
  return (<><Title title="Usage" text="Credits reset at the start of each calendar month (UTC)." />
    <div className="grid gap-4 sm:grid-cols-3"><Stat label="Used" value={used} /><Stat label="Remaining" value={Math.max(0, s.plan.credits - used)} /><Stat label="Monthly limit" value={s.plan.credits} note={s.plan.name + " plan"} /></div>
    <Panel title="By feature" className="mt-4"><Bars data={by} label="Credits" /></Panel>
    <Panel title="Recent activity" className="mt-4">{events.slice(0, 30).map((e, i) => <p key={i} className="flex justify-between border-b border-line py-2 text-[13px]"><span>{e.feature.replace(/_/g, " ")}</span><span>{date(e.created_at)}</span></p>)}{!events.length && <Empty>No usage this month.</Empty>}</Panel></>);
}
