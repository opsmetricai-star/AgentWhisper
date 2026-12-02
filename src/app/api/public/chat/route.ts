import { NextResponse } from "next/server";
import { z } from "zod";
import { publicReply } from "@/lib/ai/tasks";
import { AIError } from "@/lib/ai/gemini";
import { limited } from "@/lib/ratelimit";
import { productPages } from "@/content/products";
import { plans } from "@/content/plans";
const Body = z.object({ scenario: z.enum(["site", "hospitality", "telecom", "retail"]), messages: z.array(z.object({ role: z.enum(["user", "assistant"]), content: z.string().min(1).max(1500) })).min(1).max(10) });
const facts = productPages.map((p) => p.name + ": " + p.intro).join("\n") + "\nPlans (USD per month): " + plans.map((p) => p.name + " " + p.price + " (" + p.credits + " credits)").join(", ");
const systems = {
  site: "You answer questions about AgentWhisper using only these facts. If unsure, suggest the contact page. Be brief.\n" + facts,
  hospitality: "You are the demo AI agent of the fictional Harbourview Hotels. Help with stays and bookings with invented demo details, say it is a demo if asked, be brief, stay on topic.",
  telecom: "You are the demo AI agent of the fictional Northline Broadband. Help with connection, billing and plans, say it is a demo if asked, be brief, stay on topic.",
  retail: "You are the demo AI agent of the fictional Fieldstone Goods shop. Help with orders and returns, say it is a demo if asked, be brief, stay on topic.",
};
export async function POST(req: Request) {
  if (limited(req, "chat", 12) || limited(new Request(req.url), "chat-all", 120)) return NextResponse.json({ error: "Too many messages. Please wait a minute." }, { status: 429 });
  const p = Body.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Invalid message." }, { status: 400 });
  try { return NextResponse.json({ reply: await publicReply(systems[p.data.scenario], p.data.messages) }); }
  catch (e) { return NextResponse.json({ error: e instanceof AIError ? "The assistant is unavailable right now." : "Something went wrong." }, { status: 503 }); }
}
