import { createHash } from "node:crypto";
import { NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/server";
import { limited } from "@/lib/ratelimit";
const Body = z.object({ title: z.string().min(1).max(200), transcript: z.string().min(20).max(40000), channel: z.enum(["chat", "voice", "email", "sms"]).default("chat"), agent: z.string().max(100).default(""), customer: z.string().max(100).default("") });
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });
export async function POST(req: Request) {
  if (limited(req, "ingest", 60)) return fail("rate limited", 429);
  const key = req.headers.get("authorization")?.match(/^Bearer (aw_[\w-]+)$/)?.[1];
  if (!key) return fail("missing API key", 401);
  const db = adminClient();
  if (!db) return fail("ingestion is not configured", 503);
  const { data: k } = await db.from("api_keys").select("id,org_id").eq("key_hash", createHash("sha256").update(key).digest("hex")).maybeSingle();
  if (!k) return fail("invalid API key", 401);
  const { data: sub } = await db.from("subscriptions").select("plan,status").eq("org_id", k.org_id).single();
  if (!sub || sub.plan === "free" || sub.status !== "active") return fail("a paid plan is required", 402);
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return fail(p.error.issues.map((i) => i.path.join(".") + ": " + i.message).join("; "), 400);
  const { title, ...data } = p.data;
  const { data: row, error } = await db.from("records").insert({ org_id: k.org_id, kind: "conversation", title, status: "new", data }).select("id").single();
  if (error) return fail("could not save", 500);
  await db.from("api_keys").update({ last_used_at: new Date().toISOString() }).eq("id", k.id);
  return NextResponse.json({ id: row.id }, { status: 201 });
}
