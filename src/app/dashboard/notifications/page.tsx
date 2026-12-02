import Link from "next/link";
import { Submit } from "@/components/app/ui";
import { Empty, Panel, Title, date } from "@/components/app/bits";
import { markRead } from "@/lib/actions";
import { getSession } from "@/lib/session";
export default async function Page() {
  const s = await getSession();
  const { data } = await s.db.from("notifications").select("*").eq("org_id", s.orgId).order("created_at", { ascending: false }).limit(100);
  return (<><Title title="Notifications"><form action={markRead}><Submit className="btn-light">Mark all read</Submit></form></Title>
    <Panel>{data?.map((n) => <Link key={n.id} href={n.href?.startsWith("/") ? n.href : "/dashboard"} className="block border-b border-line py-3 text-[14px]"><span className={n.read ? "" : "font-semibold text-ink"}>{n.body}</span><span className="block text-[12px] text-[#888]">{date(n.created_at)}</span></Link>)}{!data?.length && <Empty>You are all caught up.</Empty>}</Panel></>);
}
