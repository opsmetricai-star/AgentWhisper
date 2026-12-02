import { NextResponse } from "next/server";
import { z } from "zod";
import { adminClient } from "@/lib/supabase/server";
import { limited } from "@/lib/ratelimit";
const t = z.string().trim().max(200).optional();
const Lead = z.object({ kind: z.enum(["demo", "contact", "partner", "careers"]), email: z.email().max(200), company: t, first_name: t, last_name: t, job_title: t, phone: t, message: z.string().max(2000).optional(), website: z.string().max(0).optional() });
export async function POST(req: Request) {
  if (limited(req, "lead", 5)) return NextResponse.json({ error: "Too many requests. Please wait a minute." }, { status: 429 });
  const p = Lead.safeParse(await req.json().catch(() => null));
  if (!p.success) return NextResponse.json({ error: "Please check the form fields." }, { status: 400 });
  const db = adminClient();
  if (!db) return NextResponse.json({ error: "This form is not connected yet, so nothing was sent." }, { status: 503 });
  const { kind, email, website: _w, ...details } = p.data;
  const { error } = await db.from("leads").insert({ kind, email, details });
  if (error) return NextResponse.json({ error: "Could not save your request." }, { status: 500 });
  return NextResponse.json({ ok: true });
}
