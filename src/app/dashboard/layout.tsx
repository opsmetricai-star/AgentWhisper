import Link from "next/link";
import { Sidebar } from "@/components/app/Sidebar";
import { getSession, usageThisMonth } from "@/lib/session";
import { signOut } from "@/lib/actions";
import { isAdminEmail } from "@/lib/env";
export const dynamic = "force-dynamic";
export const maxDuration = 60;
export const metadata = { title: "Dashboard" };
export default async function Layout({ children }: { children: React.ReactNode }) {
  const s = await getSession();
  const [{ used }, { count }] = await Promise.all([usageThisMonth(s), s.db.from("notifications").select("*", { count: "exact", head: true }).eq("org_id", s.orgId).eq("read", false)]);
  return (
    <div className="min-h-screen bg-[#f7f7f9] lg:flex">
      <Sidebar org={s.org.name} plan={s.plan.name} used={used} limit={s.plan.credits} unread={count ?? 0} admin={isAdminEmail(s.user.email)} />
      <div className="min-w-0 flex-1">
        <header className="flex justify-end gap-4 border-b border-line bg-white px-5 py-3 text-[13px]"><span className="truncate">{s.user.email}</span><Link href="/help" className="text-brand">Help</Link><form action={signOut}><button className="font-semibold text-ink">Log out</button></form></header>
        <main className="mx-auto max-w-[1180px] p-5 md:p-8">{children}</main>
      </div>
    </div>
  );
}
