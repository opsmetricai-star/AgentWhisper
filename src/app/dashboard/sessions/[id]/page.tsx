import Link from "next/link";
import { ActionForm, Submit } from "@/components/app/ui";
import { Badge, Delete, Panel, Title, record } from "@/components/app/bits";
import { Thread } from "@/components/app/Thread";
import { resolveSession, sendToAgent, supervise } from "@/lib/actions";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const s = await record((await params).id, "session");
  return (<>
    <Title title={s.title}><div className="flex items-center gap-2"><Badge>{s.status}</Badge><Link href={"/dashboard/agents/" + s.parent_id} className="btn-light">Agent</Link>{s.status !== "closed" && <form action={resolveSession}><input type="hidden" name="id" value={s.id} /><Submit className="btn-dark">Close session</Submit></form>}<Delete id={s.id} back="/dashboard/operations" /></div></Title>
    {s.data.flag && <p className="mb-4 rounded-lg bg-red-50 p-3 text-[14px] text-red-800">Escalation: {s.data.flag}</p>}
    <Panel><Thread messages={s.data.messages} you="Customer" them="AI agent" />
      {s.status !== "closed" && <div className="mt-4 grid gap-4 md:grid-cols-2">
        <ActionForm action={sendToAgent}><input type="hidden" name="id" value={s.id} /><textarea name="message" className="input" rows={2} placeholder="Write as the customer" aria-label="Customer message" required /><Submit>Send to agent (1 credit)</Submit></ActionForm>
        <ActionForm action={supervise}><input type="hidden" name="id" value={s.id} /><textarea name="message" className="input" rows={2} placeholder="Take over: reply as a supervisor" aria-label="Supervisor reply" required /><Submit className="btn-light">Add supervisor reply</Submit></ActionForm>
      </div>}
    </Panel>
  </>);
}
