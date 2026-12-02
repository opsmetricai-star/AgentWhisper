import { Submit } from "@/components/app/ui";
import { Badge, Delete, Empty, Panel, Row, Title, date, record, records } from "@/components/app/bits";
import { AgentForm } from "@/components/app/AgentForm";
import { setAgentStatus, startSession } from "@/lib/actions";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const a = await record((await params).id, "agent");
  const sessions = await records("session", 50, a.id);
  const live = a.status === "live";
  return (<>
    <Title title={a.title} text="Edit, test, then publish."><div className="flex items-center gap-2"><Badge>{a.status}</Badge>
      <form action={startSession}><input type="hidden" name="id" value={a.id} /><Submit className="btn-light">Test chat</Submit></form>
      <form action={setAgentStatus}><input type="hidden" name="id" value={a.id} /><input type="hidden" name="status" value={live ? "draft" : "live"} /><Submit>{live ? "Pause" : "Publish"}</Submit></form>
      <Delete id={a.id} back="/dashboard/agents" /></div></Title>
    {live && <Panel className="mb-4" title="Public chat link"><p className="text-[13px]">Anyone with this link can chat with the agent. Replies use your credits.</p><a className="mt-2 block break-all text-[14px] text-brand underline" href={"/chat/" + a.data.public_token} target="_blank">/chat/{a.data.public_token}</a></Panel>}
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="Configuration"><AgentForm a={a} /></Panel>
      <Panel title="Sessions">{sessions.map((x) => <Row key={x.id} href={"/dashboard/sessions/" + x.id} title={x.title} meta={x.data.source + " · " + date(x.created_at)} status={x.status} />)}{!sessions.length && <Empty>No sessions yet. Start a test chat.</Empty>}</Panel>
    </div>
  </>);
}
