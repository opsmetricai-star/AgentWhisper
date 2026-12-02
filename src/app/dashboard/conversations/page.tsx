import { ActionForm, Submit } from "@/components/app/ui";
import { Empty, Panel, Row, Title, date, records } from "@/components/app/bits";
import { addConversation } from "@/lib/actions";
export default async function Page({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  const { q = "" } = await searchParams;
  const all = await records("conversation", 500);
  const list = all.filter((c) => !q || (c.title + c.data.transcript).toLowerCase().includes(q.toLowerCase()));
  return (<>
    <Title title="Conversations" text="Paste or upload transcripts, then analyze them." />
    <div className="grid gap-4 lg:grid-cols-[1fr_400px]">
      <Panel><form className="mb-3"><input name="q" defaultValue={q} placeholder="Search transcripts" aria-label="Search" className="input" /></form>
        {list.map((c) => <Row key={c.id} href={"/dashboard/conversations/" + c.id} title={c.title} meta={[c.data.channel, c.data.agent, date(c.created_at)].filter(Boolean).join(" · ")} status={c.status} />)}
        {!list.length && <Empty>{q ? "No matches." : "No conversations yet."}</Empty>}</Panel>
      <Panel title="Add a conversation"><ActionForm action={addConversation}>
        <input name="title" className="input" placeholder="Title" aria-label="Title" maxLength={200} />
        <div className="grid grid-cols-2 gap-2"><input name="agent" className="input" placeholder="Agent name" aria-label="Agent name" /><input name="customer" className="input" placeholder="Customer ref" aria-label="Customer reference" /></div>
        <select name="channel" className="input" aria-label="Channel"><option value="chat">Chat</option><option value="voice">Voice</option><option value="email">Email</option><option value="sms">SMS</option></select>
        <textarea name="transcript" className="input" rows={8} placeholder={"Customer: …\nAgent: …"} aria-label="Transcript" />
        <label className="label">or upload a text file<input type="file" name="file" accept=".txt,.md,.csv,.json,.vtt,.srt" className="mt-1 block text-[13px]" /></label>
        <Submit>Save conversation</Submit></ActionForm></Panel>
    </div>
  </>);
}
