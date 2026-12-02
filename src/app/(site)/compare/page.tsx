import { Grid, PageHero } from "@/components/site/Company";
import { CtaBand } from "@/components/site/Footer";
import { Check, Minus } from "lucide-react";
const rows = ["AI agents for customers", "Live assistance for staff", "Long-running workflows with approvals", "Quality scoring and coaching", "Simulation with synthetic customers", "One shared conversation record"];
export const metadata = { title: "Compare" };
export default function Page() {
  return (<>

    <PageHero eyebrow="Compare" title="How AgentWhisper compares" text="Compared with categories of tool rather than named vendors." />
    <section className="py-16"><div className="wrap overflow-x-auto"><table className="w-full min-w-[640px] text-[14px]"><thead><tr className="border-b border-line text-left"><th className="py-4">Capability</th><th>AgentWhisper</th><th>Chatbot builder</th><th>Analytics tool</th></tr></thead><tbody>{rows.map((r, i) => <tr key={r} className="border-b border-line"><td className="py-4 text-ink">{r}</td><td><Check className="text-brand" size={18} /></td><td>{i === 0 ? <Check size={18} /> : <Minus size={18} />}</td><td>{i === 3 ? <Check size={18} /> : <Minus size={18} />}</td></tr>)}</tbody></table><p className="mt-3 text-[12px]">Typical category coverage; individual products vary.</p></div></section>
    <Grid tone="mist" title="Three things every comparison comes down to" items={[["Can it act safely?", "Look for approvals and limits."], ["Can you check it?", "Look for evidence behind outputs."], ["Does learning carry over?", "Look for one record across products."]]} />
    <CtaBand title="Still comparing?" />
  </>);
}
