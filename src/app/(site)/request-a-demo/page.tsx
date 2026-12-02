import { Suspense } from "react";
import { CheckCircle2 } from "lucide-react";
import { LeadForm } from "@/components/site/LeadForm";
import { Outcomes } from "@/components/site/Home";
import { CtaBand } from "@/components/site/Footer";
import { Icon } from "@/components/site/Icon";
import { industries } from "@/content/nav";
export const metadata = { title: "Book a demo" };
export default function Demo() {
  return (<>
    <section className="bg-mist px-3 pt-1 md:px-6">
      <div className="dusk grid gap-10 rounded-3xl px-5 py-16 text-white md:px-14 md:py-24 lg:grid-cols-2">
        <div><h1 className="h1 max-w-[420px] !text-white md:!text-[56px]">Turn service into a competitive edge</h1>
          <p className="mt-8 font-display">See how AgentWhisper can help you:</p>
          <ul className="mt-4 space-y-4">{["Cut cost without cutting satisfaction, using people-centred AI agents", "Lift agent performance with real-time guidance", "Decide faster with insight you can act on"].map((t) => <li key={t} className="flex max-w-[440px] gap-3 text-[14px] font-semibold"><CheckCircle2 size={18} className="shrink-0" />{t}</li>)}</ul>
        </div>
        <div className="rounded-2xl bg-[#ecf0f5] p-6 text-center md:p-8"><h2 className="h2 mx-auto mb-7 max-w-[340px] !text-[30px]">Find out what AgentWhisper can do for your team</h2><Suspense><LeadForm kind="demo" /></Suspense></div>
      </div>
    </section>
    <section className="py-16 text-center"><h2 className="h2">Built for demanding industries</h2><div className="wrap mt-10 flex flex-wrap justify-center gap-8">{industries.map((i) => <span key={i.href} className="flex items-center gap-2 font-display"><Icon name={i.icon} />{i.label}</span>)}</div></section>
    <Outcomes />
    <CtaBand />
  </>);
}
