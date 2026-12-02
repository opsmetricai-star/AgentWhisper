import { ActionForm, Submit } from "@/components/app/ui";
import { Badge, Delete, Empty, Gate, Panel, Title, records } from "@/components/app/bits";
import { agentFromCandidate, runDiscovery } from "@/lib/actions";
export default async function Page() {
  const list = await records("discovery", 10);
  return (<><Title title="Automation Discovery" text="Rank what is worth automating, then draft an agent from it." />
    <Gate plan="pro"><ActionForm action={runDiscovery} className="mb-4 space-y-2"><Submit>Run discovery (1 credit)</Submit></ActionForm>
      <div className="space-y-4">{list.map((d) => <Panel key={d.id}><div className="flex justify-between"><h2 className="text-[17px]">{d.title}</h2><Delete id={d.id} /></div>{d.data.candidates.map((c: any) => <div key={c.intent} className="mt-3 border-t border-line pt-3 text-[14px]"><div className="flex gap-2"><b className="text-ink">{c.intent}</b><Badge>{c.risk + " risk"}</Badge></div><p className="my-1">{c.rationale}</p><ActionForm action={agentFromCandidate} className="space-y-2"><input type="hidden" name="intent" value={c.intent} /><input type="hidden" name="instructions" value={c.instructions} /><Submit className="btn-light !py-1.5">Draft agent</Submit></ActionForm></div>)}</Panel>)}{!list.length && <Empty>No runs yet.</Empty>}</div></Gate></>);
}
