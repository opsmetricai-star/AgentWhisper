import { Grid, PageHero } from "@/components/site/Company";
import { CtaBand } from "@/components/site/Footer";
import { Suspense } from "react";
import { LeadForm } from "@/components/site/LeadForm";
export const metadata = { title: "Partners" };
export default function Page() {
  return (<>

    <PageHero eyebrow="Partners" title="Earn customer trust and win sooner with AgentWhisper" />
    <Grid title="Why partner with us" items={[["Demonstrable value", "Show results on a prospect's own transcripts."], ["Steady innovation", "A platform that keeps moving."], ["Growth that fits", "Services around rollout and optimisation."]]} />
    <Grid tone="mist" cols={4} title="Who we work with" items={[["Resellers", "Bring the platform to your accounts."], ["Integrators", "Connect contact center systems."], ["Consultancies", "Redesign service operations."], ["Technology firms", "Build on the ingestion API."]]} />
    <Grid title="Partnership benefits" items={[["Win bigger", "Joint scoping."], ["Partner-first terms", "Agreed in writing with each partner."], ["A wider offer", "Add AI services to your practice."]]} />
    <section className="section bg-mist"><div className="wrap max-w-[760px] text-center"><h2 className="h2">Become a partner</h2><p className="mt-4"></p><div className="card mt-8 p-6"><Suspense><LeadForm kind="partner" button="Apply" /></Suspense></div></div></section>
    <CtaBand />
  </>);
}
