import { ActionForm, Submit } from "@/components/app/ui";
import { Empty, Gate, Panel, Row, Title, date, records } from "@/components/app/bits";
import { createWorkflow } from "@/lib/actions";
export default async function Page() {
  const list = await records("workflow");
  return (<><Title title="Deputy Agent" text="Describe a goal. Review the plan, approve sensitive steps and run it." />
    <Gate plan="plus"><div className="grid gap-4 lg:grid-cols-[1fr_420px]">
      <Panel>{list.map((w) => <Row key={w.id} href={"/dashboard/deputy/" + w.id} title={w.title} meta={date(w.created_at)} status={w.status} />)}{!list.length && <Empty>No workflows yet.</Empty>}</Panel>
      <Panel title="New workflow"><ActionForm action={createWorkflow}><textarea name="goal" rows={3} className="input" placeholder="Prepare a response to a duplicate charge complaint" aria-label="Goal" required /><textarea name="context" rows={7} className="input" placeholder="Case details, policy, history" aria-label="Context" /><Submit>Create plan (1 credit)</Submit></ActionForm></Panel>
    </div></Gate></>);
}
