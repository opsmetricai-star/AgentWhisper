import { ActionForm, Submit } from "@/components/app/ui";
import { Delete, Empty, Gate, Panel, Row, Title, date, records } from "@/components/app/bits";
import { saveScorecard } from "@/lib/actions";
export default async function Page() {
  const [cards, evals] = await Promise.all([records("scorecard"), records("evaluation", 100)]);
  return (<><Title title="Quality Management" text="Define weighted criteria, then score from any conversation. Totals are calculated in code." />
    <Gate plan="starter"><div className="grid gap-4 lg:grid-cols-[1fr_420px]">
      <Panel title="Evaluations">{evals.map((e) => <Row key={e.id} href={"/dashboard/conversations/" + e.parent_id} title={e.title} meta={e.data.agent + " · " + date(e.created_at)} status={e.data.score + "/100"} />)}{!evals.length && <Empty>No evaluations yet.</Empty>}</Panel>
      <div className="space-y-4"><Panel title="New scorecard"><ActionForm action={saveScorecard}><input name="name" className="input" placeholder="Support call scorecard" aria-label="Name" required /><textarea name="criteria" rows={6} className="input" aria-label="Criteria" defaultValue={"Greeted and identified the need|1\nGave accurate information|3\nCompleted required disclosures|3\nConfirmed resolution and next step|2"} required /><p className="text-[12px]">One criterion per line: name | weight</p><Submit>Create scorecard</Submit></ActionForm></Panel>
        <Panel title="Scorecards">{cards.map((c) => <div key={c.id} className="flex justify-between gap-2 border-b border-line py-3 text-[13px]"><div><b className="text-ink">{c.title}</b>{c.data.criteria.map((x: any) => <p key={x.name}>{x.name} ({x.weight})</p>)}</div><Delete id={c.id} /></div>)}{!cards.length && <Empty>None yet.</Empty>}</Panel></div>
    </div></Gate></>);
}
