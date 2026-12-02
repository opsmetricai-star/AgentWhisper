import { ActionForm, Submit } from "@/components/app/ui";
import { Bullets, Delete, Panel, Title, record } from "@/components/app/bits";
import { Thread } from "@/components/app/Thread";
import { simulationTurn } from "@/lib/actions";
export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  const s = await record((await params).id, "simulation");
  const g = s.data.grade;
  return (<><Title title="Exercise" text={s.data.scenario}><Delete id={s.id} back="/dashboard/training" /></Title>
    <Panel><Thread messages={s.data.messages} you="You" them="Customer" />
      {!g && <ActionForm action={simulationTurn} className="mt-4 space-y-2"><input type="hidden" name="id" value={s.id} /><textarea key={s.data.messages.length} name="message" rows={2} className="input" placeholder="Your reply" aria-label="Your reply" /><div className="flex gap-2"><Submit name="intent" value="reply">Reply (1 credit)</Submit><Submit className="btn-light" name="intent" value="grade">Finish and debrief</Submit></div></ActionForm>}</Panel>
    {g && <Panel title={"Debrief: " + g.score + "/100"} className="mt-4"><div className="space-y-3"><Bullets title="Strengths" items={g.strengths} /><Bullets title="Improve" items={g.improvements} /><Bullets title="Criteria" items={g.results.map((r: any) => r.criterion + ": " + r.met + " — " + r.evidence)} /></div></Panel>}
  </>);
}
