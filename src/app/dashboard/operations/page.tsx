import { Empty, Panel, Row, Stat, Title, date, records } from "@/components/app/bits";
export default async function Page() {
  const all = await records("session", 200);
  const by = (s: string) => all.filter((x) => x.status === s);
  return (<>
    <Title title="Operations Center" text="Agent sessions that are open, escalated or closed. Refresh to update." />
    <div className="grid gap-4 sm:grid-cols-3"><Stat label="Flagged" value={by("flagged").length} /><Stat label="Open" value={by("open").length} /><Stat label="Closed" value={by("closed").length} /></div>
    <div className="mt-4 space-y-4">{["flagged", "open", "closed"].map((st) => <Panel key={st} title={st[0].toUpperCase() + st.slice(1)}>{by(st).slice(0, 30).map((x) => <Row key={x.id} href={"/dashboard/sessions/" + x.id} title={x.title} meta={(x.data.messages.at(-1)?.content ?? "").slice(0, 120) + " · " + date(x.created_at)} status={x.status} />)}{!by(st).length && <Empty>None.</Empty>}</Panel>)}</div>
  </>);
}
