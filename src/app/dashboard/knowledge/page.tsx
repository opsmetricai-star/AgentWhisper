import { ActionForm, Submit } from "@/components/app/ui";
import { Delete, Empty, Panel, Title, records } from "@/components/app/bits";
import { addDocument, askKnowledge } from "@/lib/actions";
export default async function Page() {
  const [docs, asked] = await Promise.all([records("document"), records("assist", 40)]);
  return (<><Title title="Knowledge" text="Documents here ground answers and Agent Assist." />
    <div className="grid gap-4 lg:grid-cols-2">
      <div className="space-y-4">
        <Panel title="Ask a question"><ActionForm action={askKnowledge}><input name="question" className="input" placeholder="What is our refund window?" aria-label="Question" required /><Submit>Ask (1 credit)</Submit></ActionForm>
          {asked.filter((a) => a.data.type === "answer").slice(0, 6).map((a) => <div key={a.id} className="mt-4 border-t border-line pt-3 text-[14px]"><div className="flex justify-between gap-2"><b className="text-ink">{a.title}</b><Delete id={a.id} /></div><p className="mt-1">{a.data.result.answer}</p><p className="mt-1 text-[12px]">{a.data.result.covered ? "Sources: " + a.data.result.sources.join(", ") : "Not covered by your documents."}</p></div>)}</Panel>
        <Panel title="Documents">{docs.map((d) => <details key={d.id} className="border-b border-line py-3"><summary className="cursor-pointer text-[14px] font-medium text-ink">{d.title}</summary><pre className="my-2 max-h-60 overflow-auto whitespace-pre-wrap font-sans text-[13px]">{d.data.content}</pre><Delete id={d.id} /></details>)}{!docs.length && <Empty>No documents yet.</Empty>}</Panel>
      </div>
      <Panel title="Add a document" className="h-fit"><ActionForm action={addDocument}><input name="title" className="input" placeholder="Title" aria-label="Title" /><textarea name="content" rows={10} className="input" placeholder="Paste policy or article text" aria-label="Content" /><input type="file" name="file" accept=".txt,.md,.csv,.json" aria-label="Upload file" className="text-[13px]" /><Submit>Add document</Submit></ActionForm></Panel>
    </div></>);
}
