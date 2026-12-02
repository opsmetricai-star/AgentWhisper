import { ActionForm, Submit } from "@/components/app/ui";
import { Bullets, Delete, Gate, Panel, Stat, Title, records } from "@/components/app/bits";
import { Bars } from "@/components/app/Charts";
import { askAnalyst } from "@/lib/actions";
import { pct } from "@/lib/scoring";
export default async function Page() {
  const [convos, reports] = await Promise.all([records("conversation", 1000), records("report", 20)]);
  const a = convos.filter((c) => c.data.analysis).map((c) => ({ ...c.data.analysis, customer: c.data.customer }));
  const tally = (values: string[]) => Object.entries(values.reduce<Record<string, number>>((m, v) => ((m[v] = (m[v] ?? 0) + 1), m), {})).map(([name, value]) => ({ name, value })).sort((x, y) => y.value - x.value);
  const journeys = tally(a.map((x) => x.customer).filter(Boolean)).filter((x) => x.value > 1);
  return (<><Title title="Insights & AI Analyst" text="Calculated from your analyzed conversations." />
    <div className="grid gap-4 sm:grid-cols-4"><Stat label="Analyzed" value={a.length} /><Stat label="Resolved" value={pct(a.filter((x) => x.resolution === "resolved").length, a.length) + "%"} /><Stat label="Negative" value={pct(a.filter((x) => x.sentiment === "negative").length, a.length) + "%"} /><Stat label="With risk" value={pct(a.filter((x) => x.risks.length).length, a.length) + "%"} /></div>
    <div className="mt-4 grid gap-4 lg:grid-cols-2">
      <Panel title="Top topics"><Bars label="Conversations" data={tally(a.flatMap((x) => x.topics)).slice(0, 8)} /></Panel>
      <Panel title="Top intents"><Bars label="Conversations" data={tally(a.map((x) => x.intent)).slice(0, 8)} /></Panel>
      <Panel title="Sentiment"><Bars label="Conversations" data={tally(a.map((x) => x.sentiment))} /></Panel>
      <Panel title="Repeat-contact journeys">{journeys.length ? journeys.slice(0, 10).map((j) => <p key={j.name} className="flex justify-between border-b border-line py-2 text-[14px]"><span>{j.name}</span><span>{j.value} contacts</span></p>) : <p className="text-[13px]">Add a customer reference to conversations to see repeat contacts.</p>}</Panel>
    </div>
    <div className="mt-4"><Gate plan="plus"><Panel title="Ask the AI Analyst"><ActionForm action={askAnalyst}><input name="question" className="input" placeholder="Why are customers contacting us about refunds?" aria-label="Question" required /><Submit>Research (1 credit)</Submit></ActionForm>
      {reports.map((r) => <article key={r.id} className="mt-5 space-y-3 border-t border-line pt-4 text-[14px]"><div className="flex justify-between gap-3"><h3 className="text-[16px]">{r.title}</h3><Delete id={r.id} /></div><p>{r.data.answer}</p><Bullets title="Findings" items={r.data.findings.map((f: any) => f.finding + " — " + f.evidence)} /><Bullets title="Actions" items={r.data.actions} /><p className="text-[12px]">Limitations: {r.data.limitations}</p></article>)}</Panel></Gate></div></>);
}
