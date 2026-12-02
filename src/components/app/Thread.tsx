export function Thread({ messages, you, them }: { messages: { role: string; content: string; human?: boolean }[]; you: string; them: string }) {
  return <div className="max-h-[520px] space-y-2 overflow-y-auto">{messages.map((m, i) => <div key={i} className={"max-w-[85%] rounded-xl p-3 text-[14px] " + (m.role === "user" ? "ml-auto bg-brand text-white" : "bg-mist text-ink")}><p className="text-[11px] font-semibold opacity-70">{m.role === "user" ? you : m.human ? "Supervisor" : them}</p><p className="whitespace-pre-wrap">{m.content}</p></div>)}</div>;
}
