import { NextResponse } from "next/server";
import { adminClient } from "@/lib/supabase/server";
import { planForAmount, verifyStripe } from "@/lib/stripe";
export async function POST(req: Request) {
  const secret = process.env.STRIPE_WEBHOOK_SECRET, db = adminClient();
  if (!secret || !db) return NextResponse.json({ error: "webhook not configured" }, { status: 503 });
  const raw = await req.text();
  if (!verifyStripe(raw, req.headers.get("stripe-signature") ?? "", secret)) return NextResponse.json({ error: "bad signature" }, { status: 400 });
  const event = JSON.parse(raw);
  const o = event.data?.object ?? {};
  const { data: seen } = await db.from("payment_events").select("applied").eq("id", event.id).maybeSingle();
  if (seen?.applied) return NextResponse.json({ received: true });

  let applied = false, orgId: string | null = null;
  const must = (r: { error: unknown }) => { if (r.error) throw r.error; };
  if ((event.type === "checkout.session.completed" || event.type === "checkout.session.async_payment_succeeded") && o.payment_status === "paid") {
    const plan = planForAmount(o.amount_subtotal, o.currency);
    // client_reference_id is set by our billing page. The payer is upgrading that workspace with their own money.
    if (/^[0-9a-f-]{36}$/.test(o.client_reference_id ?? "")) orgId = (await db.from("organizations").select("id").eq("id", o.client_reference_id).maybeSingle()).data?.id ?? null;
    if (plan && orgId) {
      must(await db.from("subscriptions").update({ plan, status: "active", stripe_customer_id: o.customer, stripe_subscription_id: o.subscription, updated_at: new Date().toISOString() }).eq("org_id", orgId));
      must(await db.from("notifications").insert({ org_id: orgId, body: "Payment confirmed. You are now on the " + plan + " plan.", href: "/dashboard/billing" }));
      applied = true;
    }
  } else if (event.type === "customer.subscription.deleted" || event.type === "customer.subscription.updated") {
    const status = event.type.endsWith("deleted") || !["active", "trialing"].includes(o.status) ? "inactive" : "active";
    const r = await db.from("subscriptions").update({ status, updated_at: new Date().toISOString() }).eq("stripe_subscription_id", o.id).select("org_id");
    must(r); orgId = r.data?.[0]?.org_id ?? null; applied = Boolean(orgId);
  }
  must(await db.from("payment_events").upsert({ id: event.id, type: event.type, email: o.customer_details?.email ?? null, amount: o.amount_total ?? null, org_id: orgId, applied }));
  return NextResponse.json({ received: true });
}
