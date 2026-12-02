import Link from "next/link";
import { ActionForm, Submit } from "@/components/app/ui";
import { Panel, Title } from "@/components/app/bits";
import { saveSettings } from "@/lib/actions";
import { getSession } from "@/lib/session";
export default async function Page() {
  const s = await getSession();
  const { data: me } = await s.db.from("profiles").select("full_name").eq("id", s.user.id).single();
  return (<><Title title="Settings" text="Account and workspace" />
    <Panel className="max-w-[640px]"><ActionForm action={saveSettings}>
      <label className="label">Your name<input name="full_name" className="input mt-1" defaultValue={me?.full_name} /></label>
      <label className="label">Email<input className="input mt-1 bg-mist" value={s.user.email} readOnly /></label>
      <label className="label">Workspace name<input name="name" className="input mt-1" defaultValue={s.org.name} required /></label>
      <label className="label">Brand voice<input name="brand_voice" className="input mt-1" defaultValue={s.org.brand_voice} /></label>
      <label className="label">Agent playbook<textarea name="playbook" rows={6} className="input mt-1" defaultValue={s.org.playbook} placeholder="Rules Agent Assist should reinforce" /></label>
      <Submit>Save settings</Submit></ActionForm>
      <p className="mt-5 text-[13px]"><Link href="/reset-password" className="text-brand underline">Change password</Link></p></Panel></>);
}
