import { ActionForm, Submit } from "@/components/app/ui";
import { Badge, Bullets, Delete, Empty, Gate, Panel, Title, records } from "@/components/app/bits";
import { completeCoaching, createCoaching } from "@/lib/actions";
export default async function Page() {
  const [plans, evals] = await Promise.all([records("coaching"), records("evaluation", 200)]);
  const agents = [...new Set(evals.map((e) => e.data.agent))];
  return (<><Title title="Coaching" text="Plans built from each agent's evaluations." />
    <Gate plan="starter"><div className="space-y-4">
      <Panel title="Team">{agents.length ? <><div className="mb-4 grid gap-2 sm:grid-cols-3">{agents.map((a) => { const mine = evals.filter((e) => e.data.agent === a); return <div key={a} className="rounded-lg bg-mist p-3 text-[13px]"><b className="text-ink">{a}</b><p>Average {Math.round(mine.reduce((n, e) => n + e.data.score, 0) / mine.length)} across {mine.length}</p></div>; })}</div><ActionForm action={createCoaching} className="flex flex-wrap gap-2"><select name="agent" className="input !w-64" aria-label="Agent">{agents.map((a) => <option key={a}>{a}</option>)}</select><Submit>Create plan (1 credit)</Submit></ActionForm></> : <Empty>Score some conversations first.</Empty>}</Panel>
      {plans.map((p) => <Panel key={p.id}><div className="flex justify-between gap-2"><h2 className="text-[17px]">{p.title}</h2><div className="flex items-center gap-2"><Badge>{p.status}</Badge>{p.status === "active" && <form action={completeCoaching}><input type="hidden" name="id" value={p.id} /><Submit className="btn-light !py-1.5">Mark done</Submit></form>}<Delete id={p.id} /></div></div>
        <div className="mt-3 grid gap-3 md:grid-cols-3">{p.data.focus.map((f: any) => <div key={f.behaviour} className="rounded-lg border border-line p-3 text-[13px]"><b className="text-ink">{f.behaviour}</b><p className="mt-1">{f.why}</p><p className="mt-2 text-brand">Practice: {f.practice}</p></div>)}</div><div className="mt-3"><Bullets title="Session agenda" items={p.data.agenda} /></div></Panel>)}
    </div></Gate></>);
}
