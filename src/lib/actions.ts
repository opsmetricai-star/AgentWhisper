"use server";
import { createHash, randomBytes } from "node:crypto";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { z } from "zod";
import * as ai from "@/lib/ai/tasks";
import { AIError } from "@/lib/ai/gemini";
import { getSession, type Session } from "@/lib/session";
import { adminClient } from "@/lib/supabase/server";
import { isAdminEmail } from "@/lib/env";
import { parseCriteria, weightedScore, type Criterion } from "@/lib/scoring";
import { rank, type PlanId } from "@/content/plans";

export type State = { error?: string; ok?: string; secret?: string };
type Rec = { id: string; title: string; status: string; parent_id: string | null; data: any; created_at: string };

class UserError extends Error {}

/** Wraps an action: authenticates, converts known errors into form messages. */
async function run(fn: (s: Session) => Promise<State | void>): Promise<State> {
  const s = await getSession();
  try { return (await fn(s)) ?? { ok: "Saved." }; }
  catch (e) {
    if (e instanceof UserError || e instanceof AIError) return { error: e.message };
    if (e instanceof z.ZodError) return { error: e.issues.map((i) => `${i.path.join(".") || "input"}: ${i.message}`).join("; ") };
    if ((e as { digest?: string }).digest?.startsWith("NEXT_REDIRECT")) throw e;
    console.error(e);
    return { error: "Something went wrong. Please try again." };
  } finally { revalidatePath("/dashboard", "layout"); }
}

const field = (f: FormData, k: string, max = 4000, min = 1) => {
  const v = String(f.get(k) ?? "").trim();
  if (v.length < min) throw new UserError(`${k.replace(/_/g, " ")} is required.`);
  if (v.length > max) throw new UserError(`${k.replace(/_/g, " ")} is too long (max ${max} characters).`);
  return v;
};
const uuid = (f: FormData, k = "id") => z.uuid().parse(f.get(k));

async function get(s: Session, id: string, kind: string): Promise<Rec> {
  const { data } = await s.db.from("records").select("*").eq("id", id).eq("org_id", s.orgId).eq("kind", kind).single();
  if (!data) throw new UserError("Item not found.");
  return data;
}
async function many(s: Session, kind: string, limit = 50): Promise<Rec[]> {
  const { data, error } = await s.db.from("records").select("*").eq("org_id", s.orgId).eq("kind", kind).order("created_at", { ascending: false }).limit(limit);
  if (error) throw new UserError(error.message);
  return data ?? [];
}
async function insert(s: Session, kind: string, title: string, data: object, extra: { status?: string; parent_id?: string } = {}) {
  const { data: row, error } = await s.db.from("records").insert({ org_id: s.orgId, kind, title: title.slice(0, 200), data, ...extra }).select("id").single();
  if (error) throw new UserError(/agent limit/.test(error.message) ? "Your plan's AI agent limit is reached. Upgrade in Billing." : error.message);
  return row.id as string;
}
async function update(s: Session, id: string, patch: { title?: string; status?: string; data?: object }) {
  const { error } = await s.db.from("records").update(patch).eq("id", id).eq("org_id", s.orgId);
  if (error) throw new UserError(error.message);
}
const notify = (s: Session, body: string, href: string) => s.db.from("notifications").insert({ org_id: s.orgId, body, href });

function need(s: Session, plan: PlanId) {
  if (rank[s.plan.id] < rank[plan]) throw new UserError(`This feature is included from the ${plan[0].toUpperCase() + plan.slice(1)} plan. Upgrade in Billing.`);
}
async function spend(s: Session, feature: string) {
  const { error } = await s.db.rpc("consume_credit", { p_org: s.orgId, p_feature: feature });
  if (error) throw new UserError(/limit/.test(error.message) ? "You have used all AI credits for this month. Upgrade in Billing." : error.message);
}
const knowledge = async (s: Session) => (await many(s, "document", 40)).map((d) => `## ${d.title}\n${d.data.content}`).join("\n\n").slice(0, 60000) || "(no documents added)";

async function readUpload(s: Session, f: FormData) {
  const file = f.get("file");
  if (!(file instanceof File) || !file.size) return null;
  if (file.size > 500_000) throw new UserError("Files must be 500 KB or smaller.");
  if (!/\.(txt|md|csv|json|vtt|srt)$/i.test(file.name)) throw new UserError("Upload a text file: .txt, .md, .csv, .json, .vtt or .srt.");
  const text = await file.text();
  const path = `${s.orgId}/${crypto.randomUUID()}-${file.name.replace(/[^\w.-]/g, "_").slice(-80)}`;
  const { error } = await s.db.storage.from("uploads").upload(path, file, { contentType: "text/plain" });
  if (error) throw new UserError(`File upload failed: ${error.message}`);
  return { text, path, name: file.name };
}

/* ---------- conversations ---------- */
export async function addConversation(_: State, f: FormData) {
  return run(async (s) => {
    const up = await readUpload(s, f);
    const transcript = up?.text.trim() || field(f, "transcript", 40000, 20);
    if (transcript.length > 40000) throw new UserError("Transcript is too long (max 40,000 characters).");
    const id = await insert(s, "conversation", String(f.get("title") || up?.name || "Conversation"), {
      transcript, channel: String(f.get("channel") || "chat").slice(0, 20), agent: String(f.get("agent") || "").slice(0, 100), customer: String(f.get("customer") || "").slice(0, 100), file: up?.path,
    }, { status: "new" });
    redirect(`/dashboard/conversations/${id}`);
  });
}
export async function analyzeConversation(_: State, f: FormData) {
  return run(async (s) => {
    const c = await get(s, uuid(f), "conversation");
    await spend(s, "analysis");
    const analysis = await ai.analyze(c.data.transcript);
    await update(s, c.id, { status: "analyzed", data: { ...c.data, analysis } });
    if (analysis.risks.length) await notify(s, `Risk found in “${c.title}”`, `/dashboard/conversations/${c.id}`);
    return { ok: "Analysis complete." };
  });
}

/* ---------- generic delete / status ---------- */
export async function removeRecord(f: FormData) {
  const s = await getSession();
  const id = uuid(f);
  const { data } = await s.db.from("records").select("data").eq("id", id).eq("org_id", s.orgId).single();
  if (data?.data?.file) await s.db.storage.from("uploads").remove([data.data.file]);
  await s.db.from("records").delete().eq("id", id).eq("org_id", s.orgId);
  const back = String(f.get("back") || "");
  revalidatePath("/dashboard", "layout");
  if (back.startsWith("/dashboard")) redirect(back);
}

/* ---------- AI agents ---------- */
const agentData = (f: FormData) => ({
  goal: field(f, "goal", 1000), instructions: field(f, "instructions", 6000), knowledge: String(f.get("knowledge") || "").slice(0, 12000),
  guardrails: String(f.get("guardrails") || "Do not give legal, medical or financial advice. Do not invent policy.").slice(0, 3000),
  tone: String(f.get("tone") || "Warm and concise").slice(0, 200), greeting: String(f.get("greeting") || "Hi, I'm an AI assistant. How can I help?").slice(0, 300),
});
export async function saveAgent(_: State, f: FormData) {
  return run(async (s) => {
    const name = field(f, "name", 80);
    if (!f.get("id")) { const id = await insert(s, "agent", name, agentData(f), { status: "draft" }); redirect(`/dashboard/agents/${id}`); }
    const a = await get(s, uuid(f), "agent");
    await update(s, a.id, { title: name, data: { ...a.data, ...agentData(f) } });
    return { ok: "Agent saved." };
  });
}
export async function setAgentStatus(f: FormData) {
  const s = await getSession();
  const status = z.enum(["draft", "live"]).parse(f.get("status"));
  const a = await get(s, uuid(f), "agent");
  const data = { ...a.data, public_token: a.data.public_token ?? randomBytes(18).toString("base64url") };
  await update(s, a.id, { status, data });
  revalidatePath("/dashboard", "layout");
}
export async function startSession(f: FormData) {
  const s = await getSession();
  const a = await get(s, uuid(f), "agent");
  const id = await insert(s, "session", `Test of ${a.title}`, { messages: [{ role: "assistant", content: a.data.greeting }], source: "test" }, { parent_id: a.id });
  redirect(`/dashboard/sessions/${id}`);
}
export async function sendToAgent(_: State, f: FormData) {
  return run(async (s) => {
    const ses = await get(s, uuid(f), "session");
    const a = await get(s, ses.parent_id!, "agent");
    const messages = [...ses.data.messages, { role: "user", content: field(f, "message", 2000) }];
    if (messages.length > 60) throw new UserError("This session is full. Start a new one.");
    await spend(s, "agent_reply");
    const r = await ai.agentReply(a.title, a.data, messages.slice(-20));
    messages.push({ role: "assistant", content: r.reply });
    await update(s, ses.id, { status: r.escalate ? "flagged" : ses.status, data: { ...ses.data, messages, flag: r.escalate ? r.reason : ses.data.flag } });
    if (r.escalate) await notify(s, `${a.title} asked for a person: ${r.reason}`.slice(0, 300), `/dashboard/sessions/${ses.id}`);
    return { ok: "" };
  });
}
export async function supervise(_: State, f: FormData) {
  return run(async (s) => {
    const ses = await get(s, uuid(f), "session");
    const messages = [...ses.data.messages, { role: "assistant", content: field(f, "message", 2000), human: true }];
    await update(s, ses.id, { data: { ...ses.data, messages } });
    return { ok: "Reply added as a supervisor." };
  });
}
export async function resolveSession(f: FormData) {
  const s = await getSession();
  const ses = await get(s, uuid(f), "session");
  await update(s, ses.id, { status: "closed" });
  revalidatePath("/dashboard", "layout");
}

/* ---------- knowledge and assist ---------- */
export async function addDocument(_: State, f: FormData) {
  return run(async (s) => {
    const up = await readUpload(s, f);
    const content = (up?.text || field(f, "content", 30000, 10)).slice(0, 30000);
    await insert(s, "document", String(f.get("title") || up?.name || "Document"), { content, file: up?.path });
    return { ok: "Document added." };
  });
}
export async function askKnowledge(_: State, f: FormData) {
  return run(async (s) => {
    const q = field(f, "question", 1000, 3);
    await spend(s, "knowledge");
    const result = await ai.answer(q, await knowledge(s));
    await insert(s, "assist", q, { type: "answer", result });
    return { ok: "Answered below." };
  });
}
export async function getAssist(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "starter");
    const conversation = field(f, "conversation", 20000, 10);
    await spend(s, "assist");
    const result = await ai.assist(conversation, await knowledge(s), s.org.brand_voice, s.org.playbook);
    await insert(s, "assist", conversation.slice(0, 80), { type: "live", conversation, result });
    return { ok: "Guidance updated." };
  });
}

/* ---------- deputy workflows ---------- */
export async function createWorkflow(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "plus");
    const goal = field(f, "goal", 1500, 10), context = String(f.get("context") || "").slice(0, 10000);
    await spend(s, "workflow_plan");
    const p = await ai.plan(goal, context);
    const id = await insert(s, "workflow", goal.slice(0, 100), { goal, context, steps: p.steps.slice(0, 8).map((x) => ({ ...x, state: "pending" })) }, { status: "planned" });
    redirect(`/dashboard/deputy/${id}`);
  });
}
export async function advanceWorkflow(_: State, f: FormData) {
  return run(async (s) => {
    const w = await get(s, uuid(f), "workflow");
    const steps = w.data.steps as any[];
    const i = steps.findIndex((x) => x.state !== "done");
    if (i < 0 || w.status === "cancelled") throw new UserError("Nothing left to run.");
    if (f.get("intent") === "approve") {
      steps[i] = { ...steps[i], state: "approved", approved_by: s.user.email };
      await update(s, w.id, { status: "running", data: w.data });
      return { ok: "Step approved." };
    }
    if (steps[i].needs_approval && steps[i].state !== "approved") throw new UserError("This step needs approval first.");
    await spend(s, "workflow_step");
    const out = await ai.runStep(w.data.goal, `${steps[i].title}: ${steps[i].instruction}`, [w.data.context, ...steps.slice(0, i).map((x) => `${x.title}: ${x.output}`)].join("\n").slice(-12000));
    steps[i] = { ...steps[i], state: "done", ...out };
    const done = i === steps.length - 1;
    await update(s, w.id, { status: done ? "completed" : "running", data: w.data });
    if (done) await notify(s, `Workflow completed: ${w.title}`, `/dashboard/deputy/${w.id}`);
    return { ok: "Step completed." };
  });
}
export async function cancelWorkflow(f: FormData) {
  const s = await getSession();
  await update(s, (await get(s, uuid(f), "workflow")).id, { status: "cancelled" });
  revalidatePath("/dashboard", "layout");
}

/* ---------- quality and coaching ---------- */
export async function saveScorecard(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "starter");
    const criteria = parseCriteria(field(f, "criteria", 3000));
    await insert(s, "scorecard", field(f, "name", 100), { criteria });
    return { ok: "Scorecard created." };
  });
}
export async function evaluate(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "starter");
    const c = await get(s, uuid(f, "conversation"), "conversation");
    const card = await get(s, uuid(f, "scorecard"), "scorecard");
    const criteria = card.data.criteria as Criterion[];
    await spend(s, "evaluation");
    const j = await ai.judge(c.data.transcript, criteria.map((x) => x.name));
    const score = weightedScore(criteria, j.results);
    await insert(s, "evaluation", `${c.title} · ${card.title}`, { agent: c.data.agent || "Unassigned", score, criteria, ...j }, { parent_id: c.id });
    return { ok: `Scored ${score}/100.` };
  });
}
export async function createCoaching(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "starter");
    const agent = field(f, "agent", 100);
    const evals = (await many(s, "evaluation", 100)).filter((e) => e.data.agent === agent).slice(0, 10);
    if (!evals.length) throw new UserError("This agent has no evaluations yet.");
    await spend(s, "coaching");
    const p = await ai.coach(agent, JSON.stringify(evals.map((e) => ({ score: e.data.score, results: e.data.results, feedback: e.data.feedback }))));
    await insert(s, "coaching", `Plan for ${agent}`, { agent, ...p, based_on: evals.length }, { status: "active" });
    return { ok: "Coaching plan created." };
  });
}
export async function completeCoaching(f: FormData) {
  const s = await getSession();
  await update(s, (await get(s, uuid(f), "coaching")).id, { status: "completed" });
  revalidatePath("/dashboard", "layout");
}

/* ---------- synthetic customers and training ---------- */
async function evidence(s: Session) {
  const rows = (await many(s, "conversation", 100)).filter((c) => c.data.analysis);
  if (!rows.length) throw new UserError("Analyze at least one conversation first.");
  const count = (k: string) => Object.entries(rows.reduce<Record<string, number>>((m, r) => { const v = r.data.analysis[k]; m[v] = (m[v] ?? 0) + 1; return m; }, {})).map(([a, b]) => `${a}: ${b}`).join(", ");
  return `Analyzed conversations: ${rows.length}. Resolution — ${count("resolution")}. Sentiment — ${count("sentiment")}.\n` + rows.slice(0, 60).map((r) => `- "${r.title}" [${r.data.analysis.intent}; ${r.data.analysis.resolution}; ${r.data.analysis.sentiment}] ${r.data.analysis.summary}`).join("\n");
}
export async function generatePersonas(_: State, _f: FormData) {
  return run(async (s) => {
    need(s, "pro");
    const e = await evidence(s);
    await spend(s, "personas");
    for (const p of (await ai.personas(e)).personas.slice(0, 3)) await insert(s, "persona", p.name, p);
    return { ok: "Personas created." };
  });
}
export async function startSimulation(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "plus");
    const scenario = field(f, "scenario", 1500, 10);
    const criteria = parseCriteria(String(f.get("criteria") || "Acknowledged the concern|2\nAsked clarifying questions|2\nGave an accurate next step|3\nStayed courteous|1"));
    await spend(s, "simulation");
    const first = await ai.roleplay(scenario, [{ role: "user", content: "(The agent answers.) Hello, how can I help you?" }]);
    const id = await insert(s, "simulation", scenario.slice(0, 100), { scenario, criteria, messages: [{ role: "assistant", content: first }] });
    redirect(`/dashboard/training/${id}`);
  });
}
export async function simulationTurn(_: State, f: FormData) {
  return run(async (s) => {
    const sim = await get(s, uuid(f), "simulation");
    if (sim.status === "graded") throw new UserError("This exercise is finished.");
    const msgs = sim.data.messages as ai.Turn[];
    if (f.get("intent") === "grade") {
      if (!msgs.some((m) => m.role === "user")) throw new UserError("Reply at least once before finishing.");
      await spend(s, "simulation_grade");
      const g = await ai.gradeSim(msgs.map((m) => `${m.role === "user" ? "Agent" : "Customer"}: ${m.content}`).join("\n"), sim.data.criteria.map((c: Criterion) => c.name));
      await update(s, sim.id, { status: "graded", data: { ...sim.data, grade: { ...g, score: weightedScore(sim.data.criteria, g.results) } } });
      return { ok: "Debrief ready." };
    }
    const next: ai.Turn[] = [...msgs, { role: "user", content: field(f, "message", 1500) }];
    if (next.length > 40) throw new UserError("Finish the exercise to get your debrief.");
    await spend(s, "simulation_turn");
    next.push({ role: "assistant", content: await ai.roleplay(sim.data.scenario, [{ role: "user", content: "(Begin.)" }, ...next]) });
    await update(s, sim.id, { data: { ...sim.data, messages: next } });
    return { ok: "" };
  });
}

/* ---------- analyst and discovery ---------- */
export async function askAnalyst(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "plus");
    const q = field(f, "question", 1000, 5), e = await evidence(s);
    await spend(s, "analyst");
    await insert(s, "report", q, await ai.research(q, e));
    return { ok: "Report ready." };
  });
}
export async function runDiscovery(_: State, _f: FormData) {
  return run(async (s) => {
    need(s, "pro");
    const e = await evidence(s);
    await spend(s, "discovery");
    await insert(s, "discovery", `Discovery ${new Date().toISOString().slice(0, 10)}`, await ai.discover(e));
    return { ok: "Candidates ranked." };
  });
}
export async function agentFromCandidate(_: State, f: FormData) {
  return run(async (s) => {
    const intent = field(f, "intent", 80), instructions = field(f, "instructions", 6000);
    const form = new FormData(); form.set("goal", `Resolve requests about ${intent}`); form.set("instructions", instructions);
    const id = await insert(s, "agent", intent, agentData(form), { status: "draft" });
    redirect(`/dashboard/agents/${id}`);
  });
}

/* ---------- workspace ---------- */
export async function saveSettings(_: State, f: FormData) {
  return run(async (s) => {
    const { error: p } = await s.db.from("profiles").update({ full_name: String(f.get("full_name") || "").slice(0, 100) }).eq("id", s.user.id);
    if (p) throw new UserError(p.message);
    if (s.role !== "member") {
      const { error } = await s.db.from("organizations").update({ name: field(f, "name", 120), brand_voice: String(f.get("brand_voice") || "").slice(0, 500), playbook: String(f.get("playbook") || "").slice(0, 5000) }).eq("id", s.orgId);
      if (error) throw new UserError(error.message);
    }
    return { ok: "Settings saved." };
  });
}
export async function createApiKey(_: State, f: FormData) {
  return run(async (s) => {
    need(s, "starter");
    if (s.role === "member") throw new UserError("Only owners and admins can create keys.");
    const secret = "aw_" + randomBytes(24).toString("base64url");
    const { error } = await s.db.from("api_keys").insert({ org_id: s.orgId, name: field(f, "name", 60), prefix: secret.slice(0, 10), key_hash: createHash("sha256").update(secret).digest("hex") });
    if (error) throw new UserError(error.message);
    return { ok: "Copy this key now. It will not be shown again.", secret };
  });
}
export async function revokeApiKey(f: FormData) {
  const s = await getSession();
  if (s.role === "member") return;
  await s.db.from("api_keys").delete().eq("id", uuid(f)).eq("org_id", s.orgId);
  revalidatePath("/dashboard", "layout");
}
export async function markRead() {
  const s = await getSession();
  await s.db.from("notifications").update({ read: true }).eq("org_id", s.orgId).eq("read", false);
  revalidatePath("/dashboard", "layout");
}
export async function signOut() {
  const s = await getSession();
  await s.db.auth.signOut();
  redirect("/login");
}

/* ---------- administrator: manual payment verification ---------- */
export async function adminSetPlan(_: State, f: FormData) {
  return run(async (s) => {
    if (!isAdminEmail(s.user.email) || !s.user.email_confirmed_at) throw new UserError("Not allowed.");
    const db = adminClient();
    if (!db) throw new UserError("SUPABASE_SERVICE_ROLE_KEY is not configured.");
    const email = z.email().parse(f.get("email"));
    const plan = z.enum(["free", "starter", "plus", "pro"]).parse(f.get("plan"));
    const { data: p } = await db.from("profiles").select("id").eq("email", email.toLowerCase()).single();
    if (!p) throw new UserError("No account with that email.");
    const { data: m } = await db.from("memberships").select("org_id").eq("user_id", p.id).eq("role", "owner").limit(1).single();
    if (!m) throw new UserError("That account owns no workspace.");
    const { error } = await db.from("subscriptions").update({ plan, status: "active", updated_at: new Date().toISOString() }).eq("org_id", m.org_id);
    if (error) throw new UserError(error.message);
    return { ok: `${email} is now on ${plan}.` };
  });
}
