import { NextResponse } from "next/server";
import { serverClient } from "@/lib/supabase/server";
import { supabaseConfigured } from "@/lib/env";
export async function GET(req: Request) {
  const url = new URL(req.url);
  const code = url.searchParams.get("code");
  const next = url.searchParams.get("next") ?? "/dashboard";
  const safe = next === "/reset-password" || next === "/dashboard" ? next : "/dashboard";
  if (code && supabaseConfigured) {
    const { error } = await (await serverClient()).auth.exchangeCodeForSession(code);
    if (!error) return NextResponse.redirect(new URL(safe, url.origin));
  }
  return NextResponse.redirect(new URL("/login?error=link", url.origin));
}
