import Link from "next/link";
import { Lock, Trash2 } from "lucide-react";
import { removeRecord } from "@/lib/actions";
import { getSession } from "@/lib/session";
import { rank, type PlanId } from "@/content/plans";
import { Submit } from "./ui";

export const Title = ({ title, text, children }: { title: string; text?: string; children?: React.ReactNode }) => (
  <div className="mb-6 flex flex-wrap items-end justify-between gap-3"><div><h1 className="text-[27px] tracking-tight">{title}</h1>{text && <p className="mt-1 text-[14px]">{text}</p>}</div>{children}</div>
);
export const Panel = ({ title, children, className = "" }: { title?: string; children: React.ReactNode; className?: string }) => (
  <section className={`card p-5 ${className}`}>{title && <h2 className="mb-4 text-[17px]">{title}</h2>}{children}</section>
);
export const Empty = ({ children }: { children: React.ReactNode }) => <p className="rounded-xl border border-dashed border-line p-8 text-center text-[14px]">{children}</p>;
export const Stat = ({ label, value, note }: { label: string; value: React.ReactNode; note?: string }) => (
  <div className="card p-5"><p className="eyebrow !text-[10px]">{label}</p><p className="mt-3 font-display text-[30px] font-medium text-ink">{value}</p>{note && <p className="text-[12px]">{note}</p>}</div>
);
const tones: Record<string, string> = { flagged: "bg-red-100 text-red-800", live: "bg-emerald-100 text-emerald-800", completed: "bg-emerald-100 text-emerald-800", analyzed: "bg-emerald-100 text-emerald-800", running: "bg-blue-100 text-blue-800", active: "bg-blue-100 text-blue-800" };
export const Badge = ({ children }: { children: string }) => <span className={`rounded-full px-2.5 py-0.5 text-[11px] font-semibold capitalize ${tones[children] ?? "bg-mist text-ink"}`}>{children}</span>;
export const Bullets = ({ title, items }: { title: string; items?: string[] }) => items?.length ? <div><p className="eyebrow !text-[10px]">{title}</p><ul className="mt-2 list-disc space-y-1 pl-5 text-[14px]">{items.map((x, i) => <li key={i}>{x}</li>)}</ul></div> : null;

export function Row({ href, title, meta, status }: { href: string; title: string; meta?: string; status?: string }) {
  return <Link href={href} className="flex items-center justify-between gap-3 border-b border-line py-3 last:border-0 hover:text-brand"><span className="min-w-0"><span className="block truncate text-[14px] font-medium text-ink">{title}</span>{meta && <span className="block text-[12px] text-[#888]">{meta}</span>}</span>{status && <Badge>{status}</Badge>}</Link>;
}
export const Delete = ({ id, back }: { id: string; back?: string }) => (
  <form action={removeRecord}><input type="hidden" name="id" value={id} />{back && <input type="hidden" name="back" value={back} />}<Submit className="btn-light !px-2.5 !py-1.5 text-red-700"><Trash2 size={14} /><span className="sr-only">Delete</span></Submit></form>
);
export const date = (s: string) => new Date(s).toLocaleString("en-US", { month: "short", day: "numeric", hour: "2-digit", minute: "2-digit", timeZone: "UTC" }) + " UTC";

/** Shows an upgrade prompt instead of a module the plan does not include. Actions enforce this too. */
export async function Gate({ plan, children }: { plan: PlanId; children: React.ReactNode }) {
  const s = await getSession();
  if (rank[s.plan.id] >= rank[plan]) return <>{children}</>;
  return <Panel className="text-center"><Lock className="mx-auto text-brand" /><h2 className="mt-3 text-[19px] capitalize">Included from the {plan} plan</h2><p className="mt-2 text-[14px]">You are on the {s.plan.name} plan.</p><Link href={`/dashboard/billing?plan=${plan}`} className="btn-blue mt-4">View upgrade</Link></Panel>;
}

export async function records(kind: string, limit = 100, parent?: string) {
  const s = await getSession();
  let q = s.db.from("records").select("*").eq("org_id", s.orgId).eq("kind", kind).order("created_at", { ascending: false }).limit(limit);
  if (parent) q = q.eq("parent_id", parent);
  const { data, error } = await q;
  if (error) throw new Error(error.message);
  return (data ?? []) as { id: string; title: string; status: string; parent_id: string | null; data: any; created_at: string }[];
}
export async function record(id: string, kind: string) {
  const s = await getSession();
  const { data } = await s.db.from("records").select("*").eq("id", id).eq("org_id", s.orgId).eq("kind", kind).maybeSingle();
  if (!data) (await import("next/navigation")).notFound();
  return data as { id: string; title: string; status: string; parent_id: string | null; data: any; created_at: string };
}
