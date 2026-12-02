import Link from "next/link";
import { ActionForm, Submit } from "@/components/app/ui";
import { Bullets, Delete, Empty, Gate, Panel, Title, records } from "@/components/app/bits";
import { generatePersonas } from "@/lib/actions";
export default async function Page() {
  const list = await records("persona");
  return (<><Title title="Synthetic Customers" text="Fictional personas generated from patterns in your analyzed conversations." />
    <Gate plan="pro"><ActionForm action={generatePersonas} className="mb-4 space-y-2"><Submit>Generate 3 personas (1 credit)</Submit></ActionForm>
      <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">{list.map((p) => <Panel key={p.id} title={p.title}><div className="space-y-3 text-[14px]"><p><b>Goal:</b> {p.data.goal}</p><p><b>Temper:</b> {p.data.temperament}</p><p>{p.data.background}</p><Bullets title="Objections" items={p.data.objections} /><div className="flex gap-2"><Link className="btn-dark !py-1.5" href={"/dashboard/training?scenario=" + encodeURIComponent(p.title + ": " + p.data.goal + ". " + p.data.temperament + ". " + p.data.background)}>Practice</Link><Delete id={p.id} /></div></div></Panel>)}</div>
      {!list.length && <Empty>No personas yet.</Empty>}</Gate></>);
}
