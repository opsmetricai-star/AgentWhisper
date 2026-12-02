import { ActionForm, Submit } from "@/components/app/ui";
import { Bullets, Delete, Empty, Gate, Panel, Title, records } from "@/components/app/bits";
import { getAssist } from "@/lib/actions";
export default async function Page() {
  const latest = (await records("assist", 30)).find((r) => r.data.type === "live");
  const r = latest?.data.result;
  return (<><Title title="Agent Assist" text="Add the conversation so far to get guidance, a sourced answer and a reply draft." />
    <Gate plan="starter"><div className="grid gap-4 lg:grid-cols-2">
      <Panel title="Live conversation"><ActionForm action={getAssist}><textarea key={latest?.id} name="conversation" rows={16} className="input" defaultValue={latest?.data.conversation} placeholder={"Customer: …\nAgent: …"} aria-label="Conversation" required /><Submit>Get guidance (1 credit)</Submit></ActionForm></Panel>
      <div className="space-y-4">{r ? <>
        <Panel title="Next step"><p className="rounded-lg border border-amber-400 bg-amber-50 p-3 text-[14px]">{r.next_step}</p>{r.risk && <p className="mt-2 text-[13px] text-red-700">Risk: {r.risk}</p>}</Panel>
        <Panel title="Suggested reply"><p className="whitespace-pre-wrap text-[14px] select-all">{r.reply}</p></Panel>
        <Panel title="Knowledge"><p className="text-[14px]">{r.knowledge}</p>{r.source && <p className="mt-1 text-[12px]">Source: {r.source}</p>}</Panel>
        <Panel><div className="space-y-3"><Bullets title="Checklist" items={r.checklist} /><p className="text-[14px]"><b>Summary so far:</b> {r.summary}</p><Delete id={latest!.id} /></div></Panel>
      </> : <Empty>Guidance appears here.</Empty>}</div>
    </div></Gate></>);
}
