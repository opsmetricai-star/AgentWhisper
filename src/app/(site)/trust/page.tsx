import { Grid, PageHero } from "@/components/site/Company";
import { CtaBand } from "@/components/site/Footer";

export const metadata = { title: "Trust & Security" };
export default function Page() {
  return (<>

    <PageHero eyebrow="Trust" title="AgentWhisper security and data privacy" text="What is in place today, stated plainly." />
    <Grid title="Security and trust" items={[["Secure foundation", "Managed Postgres and authentication from Supabase."], ["Reducing risk", "Input validation, usage caps and rate limits on public endpoints."], ["Controlled access", "Row level security separates organizations; secrets stay on the server."]]} />
    <Grid tone="mist" title="Certifications" items={[["SOC 2", "Not currently certified."], ["ISO 27001", "Not currently certified."], ["HIPAA", "Not offered. Do not send protected health information."]]} />
    <Grid tone="dark" cols={4} title="Our standard for responsible AI" items={[["Fairness", "Readable scoring criteria."], ["Privacy", "Data used to serve your workspace."], ["Transparency", "Reasons and sources."], ["Risk controls", "Validation and approvals."]]} />
    <CtaBand title="Built to earn trust" />
  </>);
}
