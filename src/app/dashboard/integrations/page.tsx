import { ActionForm, Submit } from "@/components/app/ui";
import { Empty, Gate, Panel, Title, date } from "@/components/app/bits";
import { createApiKey, revokeApiKey } from "@/lib/actions";
import { getSession } from "@/lib/session";
export default async function Page() {
  const s = await getSession();
  const { data: keys } = await s.db.from("api_keys").select("id,name,prefix,created_at,last_used_at").eq("org_id", s.orgId).order("created_at", { ascending: false });
  const site = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";
  return (<><Title title="Integrations" text="Send conversations in from your own systems." />
    <Gate plan="starter"><div className="grid gap-4 lg:grid-cols-2">
      <Panel title="API keys"><ActionForm action={createApiKey}><input name="name" className="input" placeholder="Key name" aria-label="Key name" required /><Submit>Create key</Submit></ActionForm>
        {keys?.map((k) => <div key={k.id} className="mt-3 flex items-center justify-between border-t border-line pt-3 text-[13px]"><div><b className="text-ink">{k.name}</b> <code>{k.prefix}…</code><p>Created {date(k.created_at)}{k.last_used_at ? " · used " + date(k.last_used_at) : ""}</p></div><form action={revokeApiKey}><input type="hidden" name="id" value={k.id} /><Submit className="btn-light !py-1.5">Revoke</Submit></form></div>)}
        {!keys?.length && <div className="mt-3"><Empty>No keys.</Empty></div>}</Panel>
      <Panel title="Ingestion endpoint"><pre className="overflow-auto rounded-lg bg-ink p-4 text-[12px] text-white">{"curl -X POST " + site + "/api/v1/conversations \\\n  -H \"Authorization: Bearer aw_YOUR_KEY\" \\\n  -H \"Content-Type: application/json\" \\\n  -d '{\"title\":\"Call 1\",\"channel\":\"voice\",\"transcript\":\"Customer: ...\"}'"}</pre><p className="mt-3 text-[13px]">Prebuilt vendor connectors are not available yet.</p></Panel>
    </div></Gate></>);
}
