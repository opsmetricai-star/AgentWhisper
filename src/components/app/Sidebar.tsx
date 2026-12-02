"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, X } from "lucide-react";
import { Logo } from "@/components/site/Icon";

const groups: [string, [string, string][]][] = [
  ["Workspace", [["Overview", ""], ["Conversations", "/conversations"], ["Notifications", "/notifications"]]],
  ["Automate", [["AI Agents", "/agents"], ["Operations Center", "/operations"], ["Deputy Agent", "/deputy"], ["Automation Discovery", "/discovery"]]],
  ["Augment", [["Agent Assist", "/assist"], ["Knowledge", "/knowledge"], ["Training Simulator", "/training"]]],
  ["Analyze", [["Insights & Analyst", "/insights"], ["Quality", "/quality"], ["Coaching", "/coaching"], ["Synthetic Customers", "/personas"]]],
  ["Account", [["Integrations", "/integrations"], ["Usage", "/usage"], ["Billing", "/billing"], ["Settings", "/settings"]]],
];

export function Sidebar({ org, plan, used, limit, unread, admin }: { org: string; plan: string; used: number; limit: number; unread: number; admin: boolean }) {
  const path = usePathname();
  const [open, setOpen] = useState(false);
  return (
    <>
      <div className="flex items-center justify-between border-b border-line bg-white p-4 lg:hidden"><Logo /><button onClick={() => setOpen(!open)} aria-label="Menu" aria-expanded={open}>{open ? <X /> : <Menu />}</button></div>
      <aside className={`${open ? "block" : "hidden"} w-full shrink-0 overflow-y-auto border-r border-line bg-white p-4 lg:sticky lg:top-0 lg:block lg:h-screen lg:w-[248px]`}>
        <Link href="/" className="hidden lg:block"><Logo /></Link>
        <p className="mt-4 truncate rounded-lg bg-mist px-3 py-2 text-[13px] font-medium text-ink">{org}</p>
        {groups.map(([g, links]) => (
          <div key={g} className="mt-4"><p className="eyebrow px-3 !text-[10px] !text-[#999]">{g}</p>
            {links.map(([l, h]) => { const href = "/dashboard" + h; const on = h ? path.startsWith(href) : path === href; return (
              <Link key={l} href={href} onClick={() => setOpen(false)} aria-current={on ? "page" : undefined} className={`mt-0.5 flex justify-between rounded-lg px-3 py-1.5 text-[14px] ${on ? "bg-brand text-white" : "text-ink hover:bg-mist"}`}>{l}{h === "/notifications" && unread > 0 && <span className="rounded-full bg-iris px-1.5 text-[11px] text-white">{unread}</span>}</Link>); })}
          </div>))}
        {admin && <Link href="/dashboard/admin" className="mt-2 block px-3 py-1.5 text-[14px] text-iris">Admin</Link>}
        <Link href="/dashboard/billing" className="mt-5 block rounded-xl border border-line p-3 text-[12px]"><b className="text-ink">{plan} plan</b><div className="mt-2 h-1.5 rounded bg-mist"><div className="h-full rounded bg-brand" style={{ width: `${Math.min(100, (used / limit) * 100)}%` }} /></div><span className="mt-1 block">{used} / {limit} credits this month</span></Link>
      </aside>
    </>
  );
}
