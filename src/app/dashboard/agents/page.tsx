import { Empty, Panel, Row, Title, records } from "@/components/app/bits";
import { AgentForm } from "@/components/app/AgentForm";
import { getSession } from "@/lib/session";
export default async function Page() {
  const [list, s] = await Promise.all([records("agent"), getSession()]);
  return (<>
    <Title title="AI Agents" text={list.length + " of " + s.plan.agents + " agents on your plan"} />
    <div className="grid gap-4 lg:grid-cols-[1fr_440px]">
      <Panel>{list.map((a) => <Row key={a.id} href={"/dashboard/agents/" + a.id} title={a.title} meta={a.data.goal} status={a.status} />)}{!list.length && <Empty>No agents yet.</Empty>}</Panel>
      <Panel title="Build a new agent"><AgentForm /></Panel>
    </div>
  </>);
}
