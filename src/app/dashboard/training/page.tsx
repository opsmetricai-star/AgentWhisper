import { ActionForm, Submit } from "@/components/app/ui";
import { Empty, Gate, Panel, Row, Title, date, records } from "@/components/app/bits";
import { startSimulation } from "@/lib/actions";
export default async function Page({ searchParams }: { searchParams: Promise<{ scenario?: string }> }) {
  const [{ scenario }, list] = await Promise.all([searchParams, records("simulation")]);
  return (<><Title title="Training Simulator" text="Practice with an AI customer and get a scored debrief." />
    <Gate plan="plus"><div className="grid gap-4 lg:grid-cols-[1fr_420px]">
      <Panel>{list.map((s) => <Row key={s.id} href={"/dashboard/training/" + s.id} title={s.title} meta={date(s.created_at)} status={s.data.grade ? s.data.grade.score + "/100" : s.status} />)}{!list.length && <Empty>No exercises yet.</Empty>}</Panel>
      <Panel title="New exercise"><ActionForm action={startSimulation}><textarea name="scenario" rows={5} className="input" aria-label="Scenario" defaultValue={scenario?.slice(0, 1400) ?? "A customer was charged twice and is annoyed because this is the second time they have called."} required /><textarea name="criteria" rows={4} className="input" aria-label="Criteria" placeholder="Criterion | weight (optional)" /><Submit>Start (1 credit)</Submit></ActionForm></Panel>
    </div></Gate></>);
}
