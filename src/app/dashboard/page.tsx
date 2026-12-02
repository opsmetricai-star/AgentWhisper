import Link from "next/link";
import { Empty, Panel, Row, Stat, Title, date, records } from "@/components/app/bits";
import { Bars } from "@/components/app/Charts";
import { getSession, usageThisMonth } from "@/lib/session";
import { pct } from "@/lib/scoring";
export default async function Overview() {
  const s = await getSession();
  const [convos, agents, sessions, evals, { used }] = await Promise.all([records("conversation", 500), records("agent"), records("session", 200), records("evaluation", 200), usageThisMonth(s)]);
  const done = convos.filter((c) => c.data.analysis);
  const days = Array.from({ length: 14 }, (_, i) => { const d = new Date(Date.now() - (13 - i) * 864e5).toISOString().slice(0, 10); return { name: d.slice(5), value: convos.filter((c) => c.created_at.startsWith(d)).length }; });
  return (<>
    <Title title="Overview" text={"Welcome back to " + s.org.name + "."}><Link href="/dashboard/conversations" className="btn-blue">Add conversation</Link></Title>
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
      <Stat label="Conversations" value={convos.length} note={done.length + " analyzed"} />
      <Stat label="Resolution rate" value={done.length ? pct(done.filter((c) => c.data.analysis.resolution === "resolved").length, done.length) + "%" : "–"} note="of analyzed" />
      <Stat label="Average quality" value={evals.length ? Math.round(evals.reduce((n, e) => n + e.data.score, 0) / evals.length) : "–"} note={evals.length + " evaluations"} />
      <Stat label="Credits used" value={used + " / " + s.plan.credits} note="this month" />
    </div>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <Panel title="Conversations, last 14 days"><Bars data={days} label="Conversations" /></Panel>
      <Panel title="Needs attention">{sessions.filter((x) => x.status === "flagged").slice(0, 5).map((x) => <Row key={x.id} href={"/dashboard/sessions/" + x.id} title={x.title} meta={x.data.flag} status="flagged" />)}{!sessions.some((x) => x.status === "flagged") && <Empty>No flagged agent sessions.</Empty>}</Panel>
      <Panel title="Recent conversations">{convos.slice(0, 5).map((c) => <Row key={c.id} href={"/dashboard/conversations/" + c.id} title={c.title} meta={date(c.created_at)} status={c.status} />)}{!convos.length && <Empty>Nothing yet. Paste a transcript to begin.</Empty>}</Panel>
      <Panel title="AI agents">{agents.slice(0, 5).map((a) => <Row key={a.id} href={"/dashboard/agents/" + a.id} title={a.title} meta={a.data.goal} status={a.status} />)}{!agents.length && <Empty><Link href="/dashboard/agents" className="text-brand">Create your first agent</Link></Empty>}</Panel>
    </div>
  </>);
}
