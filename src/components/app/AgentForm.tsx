import { ActionForm, Submit } from "@/components/app/ui";
import { saveAgent } from "@/lib/actions";
export function AgentForm({ a }: { a?: { id: string; title: string; data: any } }) {
  const f = (name: string, label: string, rows: number, ph: string, required = false) => <label className="label">{label}{rows ? <textarea name={name} rows={rows} className="input mt-1" placeholder={ph} defaultValue={a?.data[name]} required={required} /> : <input name={name} className="input mt-1" placeholder={ph} defaultValue={a?.data[name]} required={required} />}</label>;
  return (
    <ActionForm action={saveAgent}>
      {a && <input type="hidden" name="id" value={a.id} />}
      <label className="label">Name<input name="name" className="input mt-1" defaultValue={a?.title} required maxLength={80} /></label>
      {f("goal", "Goal", 2, "Resolve booking changes", true)}{f("instructions", "Instructions", 5, "Steps to follow", true)}{f("knowledge", "Knowledge", 5, "Policies and facts the agent may rely on")}{f("guardrails", "Guardrails", 3, "Things the agent must never do")}{f("tone", "Tone", 0, "Warm and concise")}{f("greeting", "Greeting", 0, "Hi, I'm an AI assistant. How can I help?")}
      <Submit>{a ? "Save changes" : "Create agent"}</Submit>
    </ActionForm>
  );
}
