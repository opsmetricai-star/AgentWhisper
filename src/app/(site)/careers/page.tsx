import { Grid, PageHero } from "@/components/site/Company";
import { CtaBand } from "@/components/site/Footer";
import { Suspense } from "react";
import { LeadForm } from "@/components/site/LeadForm";
export const metadata = { title: "Careers" };
export default function Page() {
  return (<>

    <PageHero eyebrow="Careers" title="Help build people-centred AI" text="Our mission is to turn every conversation into an advantage for customers and the teams serving them." />
    <Grid cols={4} title="Why work here" items={[["Mission led", "The work affects everyday service."], ["Curious team", "New problems every week."], ["Built to ship", "Small teams, short loops."], ["Room to grow", "Own an area early."]]} />
    <Grid tone="mist" cols={4} title="Operating principles" items={[["Mission first", "Decide by what serves it."], ["Patient and urgent", "Long view, fast steps."], ["Help customers win", "Their result is the measure."], ["Go further", "Finish the job."], ["Practise the craft", "Keep learning."], ["Be candid", "Say the hard thing kindly."], ["Stay lean", "Add only what helps."], ["Step in", "If you see it, pick it up."]]} />
    <Grid title="How we work" items={[["Remote friendly", "Work where you think best."], ["Written decisions", "Context travels."], ["Customer contact", "Everyone hears real conversations."]]} />
    <section className="section bg-mist"><div className="wrap max-w-[760px] text-center"><h2 className="h2">Find your place</h2><p className="mt-4">There are no open roles listed right now. Introduce yourself and we will keep your note.</p><div className="card mt-8 p-6"><Suspense><LeadForm kind="careers" button="Send introduction" /></Suspense></div></div></section>
    <CtaBand />
  </>);
}
