import { ActionForm, Submit } from "@/components/app/ui";
import { Badge, Bullets, Delete, Empty, Panel, Title, date, record, records } from "@/components/app/bits";
import { analyzeConversation, evaluate } from "@/lib/actions";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const c = await record((await params).id, "conversation");
  const [cards, evals] = await Promise.all([records("scorecard"), records("evaluation", 50, c.id)]);
  const a = c.data.analysis;
  return (<>
    <Title title={c.title} text={date(c.created_at) + " · " + c.data.channel}><div className="flex gap-2"><a className="btn-light" download={"conversation-" + c.id + ".json"} href={"data:application/json;charset=utf-8," + encodeURIComponent(JSON.stringify(c.data, null, 2))}>Export JSON</a><Delete id={c.id} back="/dashboard/conversations" /></div></Title>
    <div className="grid gap-4 lg:grid-cols-2">
      <Panel title="Transcript"><pre className="max-h-[620px] overflow-auto whitespace-pre-wrap font-sans text-[14px] leading-relaxed">{c.data.transcript}</pre></Panel>
      <div className="space-y-4">
        <Panel title="Analysis">{a ? <div className="space-y-4"><div className="flex gap-2"><Badge>{a.resolution}</Badge><Badge>{a.sentiment}</Badge><Badge>{a.intent}</Badge></div><p className="text-[14px]">{a.summary}</p><p className="text-[14px]"><b>Reason:</b> {a.reason}</p><Bullets title="Topics" items={a.topics} /><Bullets title="Risks" items={a.risks} /><Bullets title="Next steps" items={a.next_steps} /></div> : <Empty>Not analyzed yet.</Empty>}
          <ActionForm action={analyzeConversation} className="mt-4 space-y-2"><input type="hidden" name="id" value={c.id} /><Submit>{a ? "Re-analyze" : "Analyze"} (1 credit)</Submit></ActionForm></Panel>
        <Panel title="Quality evaluations">
          {evals.map((e) => <div key={e.id} className="mb-4 border-b border-line pb-3"><p className="font-display text-[22px] text-ink">{e.data.score}/100</p><p className="text-[13px]">{e.data.feedback}</p><ul className="mt-2 space-y-1 text-[13px]">{e.data.results.map((r: any, i: number) => <li key={i}><b>{r.criterion}</b>: {r.met} — {r.evidence}</li>)}</ul></div>)}
          {cards.length ? <ActionForm action={evaluate}><input type="hidden" name="conversation" value={c.id} /><select name="scorecard" className="input" aria-label="Scorecard">{cards.map((k) => <option key={k.id} value={k.id}>{k.title}</option>)}</select><Submit>Score (1 credit)</Submit></ActionForm> : <p className="text-[13px]">Create a scorecard under Quality to score this conversation.</p>}
        </Panel>
      </div>
    </div>
  </>);
}
