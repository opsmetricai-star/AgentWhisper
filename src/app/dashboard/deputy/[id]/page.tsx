import { ActionForm, Submit } from "@/components/app/ui";
import { Badge, Bullets, Delete, Panel, Title, record } from "@/components/app/bits";
import { advanceWorkflow, cancelWorkflow } from "@/lib/actions";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const w = await record((await params).id, "workflow");
  const next = w.data.steps.findIndex((s: any) => s.state !== "done");
  const open = next >= 0 && w.status !== "cancelled";
  return (<><Title title={w.title} text={w.data.goal}><div className="flex items-center gap-2"><Badge>{w.status}</Badge>{open && <form action={cancelWorkflow}><input type="hidden" name="id" value={w.id} /><Submit className="btn-light">Cancel</Submit></form>}<Delete id={w.id} back="/dashboard/deputy" /></div></Title>
    <ol className="space-y-3">{w.data.steps.map((s: any, i: number) => <li key={i}><Panel>
      <div className="flex justify-between gap-3"><h2 className="text-[16px]">{i + 1}. {s.title}</h2><Badge>{s.state}</Badge></div><p className="mt-1 text-[14px]">{s.instruction}</p>
      {s.needs_approval && <p className="mt-1 text-[12px] text-amber-700">Requires approval{s.approved_by ? " · approved by " + s.approved_by : ""}</p>}
      {s.output && <div className="mt-3 space-y-3 rounded-lg bg-mist p-3"><p className="whitespace-pre-wrap text-[14px]">{s.output}</p><Bullets title="For a person to do" items={s.blockers} /></div>}
      {open && i === next && <ActionForm action={advanceWorkflow} className="mt-3 space-y-2"><input type="hidden" name="id" value={w.id} />{s.needs_approval && s.state !== "approved" ? <Submit className="btn-dark" name="intent" value="approve">Approve step</Submit> : <Submit name="intent" value="run">Run step (1 credit)</Submit>}</ActionForm>}
    </Panel></li>)}</ol></>);
}
