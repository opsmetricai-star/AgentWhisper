import "server-only";
import { redirect } from "next/navigation";
import { cache } from "react";
import { serverClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/env";
import { planById, type PlanId } from "@/content/plans";

export const getSession = cache(async () => {
  if (!supabaseConfigured) redirect("/setup");
  const db = await serverClient();
  const { data: { user } } = await db.auth.getUser();
  if (!user) redirect("/login");
  const { data: m } = await db.from("memberships").select("org_id, role, organizations(name, brand_voice, playbook)").eq("user_id", user.id).limit(1).single();
  if (!m) throw new Error("No workspace found for this account. Check that the database migration has been applied.");
  const { data: sub } = await db.from("subscriptions").select("plan,status,updated_at").eq("org_id", m.org_id).single();
  const plan = planById((sub?.status === "active" ? sub.plan : "free") as PlanId);
  const org = m.organizations as unknown as { name: string; brand_voice: string; playbook: string };
  return { db, user, orgId: m.org_id as string, role: m.role as string, org, plan };
});

export type Session = Awaited<ReturnType<typeof getSession>>;

export async function usageThisMonth(s: Session) {
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { data, error } = await s.db.from("usage_events").select("feature,credits,created_at").eq("org_id", s.orgId).gte("created_at", start.toISOString()).order("created_at", { ascending: false }).limit(5000);
  if (error) throw new Error(error.message);
  return { events: data ?? [], used: (data ?? []).reduce((n, e) => n + e.credits, 0) };
}
