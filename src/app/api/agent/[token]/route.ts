import { NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/server";
import { agentReply } from "@/lib/ai/tasks";
import { AIError } from "@/lib/ai/gemini";
import { limited } from "@/lib/ratelimit";
import { planById } from "@/content/plans";
export const maxDuration = 60;
const Body = z.object({ session: z.uuid().optional(), message: z.string().trim().min(1).max(1500) });
const fail = (error: string, status: number) => NextResponse.json({ error }, { status });

export async function POST(req: Request, { params }: { params: Promise<{ token: string }> }) {
  if (limited(req, "agent", 10)) return fail("Too many messages. Please wait a minute.", 429);
  const { token } = await params;
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success || !/^[\w-]{20,40}$/.test(token)) return fail("Invalid request.", 400);
  const db = adminClient();
  if (!db) return fail("This agent is not available.", 503);
  const { data: agent } = await db.from("records").select("*").eq("kind", "agent").eq("status", "live").eq("data->>public_token", token).maybeSingle();
  if (!agent) return fail("This agent is not available.", 404);

  let ses = null;
  if (p.data.session) ses = (await db.from("records").select("*").eq("id", p.data.session).eq("parent_id", agent.id).eq("kind", "session").maybeSingle()).data;
  const messages = [...(ses?.data.messages ?? [{ role: "assistant", content: agent.data.greeting }]), { role: "user", content: p.data.message }];
  if (messages.length > 40 || ses?.status === "closed") return fail("This conversation has ended. Reload to start a new one.", 409);

  // Credits are charged to the agent's organization.
  const { data: sub } = await db.from("subscriptions").select("plan,status").eq("org_id", agent.org_id).single();
  const start = new Date(); start.setUTCDate(1); start.setUTCHours(0, 0, 0, 0);
  const { count } = await db.from("usage_events").select("*", { count: "exact", head: true }).eq("org_id", agent.org_id).gte("created_at", start.toISOString());
  if ((count ?? 0) >= planById(sub?.status === "active" ? sub.plan : "free").credits) return fail("This agent is temporarily unavailable.", 429);
  await db.from("usage_events").insert({ org_id: agent.org_id, feature: "public_agent" });

  try {
    const r = await agentReply(agent.title, agent.data, messages.slice(-20));
    messages.push({ role: "assistant", content: r.reply });
    const data = { ...(ses?.data ?? { source: "public" }), messages, flag: r.escalate ? r.reason : ses?.data.flag };
    const status = r.escalate ? "flagged" : ses?.status ?? "open";
    let id = ses?.id;
    if (id) await db.from("records").update({ data, status }).eq("id", id);
    else id = (await db.from("records").insert({ org_id: agent.org_id, kind: "session", parent_id: agent.id, title: "Web chat with " + agent.title, data, status }).select("id").single()).data?.id;
    if (r.escalate) await db.from("notifications").insert({ org_id: agent.org_id, body: "A web chat needs a person", href: "/dashboard/sessions/" + id });
    return NextResponse.json({ reply: r.reply, session: id, escalated: r.escalate });
  } catch (e) { console.error(e); return fail(e instanceof AIError ? "The assistant is unavailable right now." : "Something went wrong.", 503); }
}
