import { notFound } from "next/navigation";
import { ActionForm, Submit } from "@/components/app/ui";
import { Empty, Panel, Title, date } from "@/components/app/bits";
import { adminSetPlan } from "@/lib/actions";
import { getSession } from "@/lib/session";
import { isAdminEmail } from "@/lib/env";
import { adminClient } from "@/lib/supabase/server";
export default async function Page() {
  const s = await getSession();
  if (!isAdminEmail(s.user.email) || !s.user.email_confirmed_at) notFound();
  const db = adminClient();
  const [pay, leads] = db ? await Promise.all([db.from("payment_events").select("*").order("created_at", { ascending: false }).limit(50), db.from("leads").select("*").order("created_at", { ascending: false }).limit(50)]) : [null, null];
  return (<><Title title="Admin" text="Verify payments and read enquiries." />
    <Panel title="Set a plan after verifying payment" className="max-w-[560px]"><ActionForm action={adminSetPlan}><input name="email" type="email" className="input" placeholder="Account owner email" aria-label="Email" required /><select name="plan" className="input" aria-label="Plan"><option>starter</option><option>plus</option><option>pro</option><option>free</option></select><Submit>Apply</Submit></ActionForm></Panel>
    <Panel title="Payment events" className="mt-4">{pay?.data?.map((p) => <p key={p.id} className="border-b border-line py-2 text-[13px]">{date(p.created_at)} · {p.type} · {p.email} · {p.amount ? "$" + p.amount / 100 : ""} · {p.applied ? "applied" : "needs review"}</p>)}{!pay?.data?.length && <Empty>None.</Empty>}</Panel>
    <Panel title="Enquiries" className="mt-4">{leads?.data?.map((l) => <p key={l.id} className="border-b border-line py-2 text-[13px]">{date(l.created_at)} · {l.kind} · {l.email} · {JSON.stringify(l.details)}</p>)}{!leads?.data?.length && <Empty>None.</Empty>}</Panel></>);
}
