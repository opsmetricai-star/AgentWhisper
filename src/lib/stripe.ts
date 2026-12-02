import { createHmac, timingSafeEqual } from "node:crypto";
/** Verifies a Stripe-Signature header (v1 scheme) against the raw request body. */
export function verifyStripe(raw: string, header: string, secret: string, now = Date.now() / 1000) {
  const parts = header.split(",").map((p) => p.split("="));
  const t = Number(parts.find((p) => p[0] === "t")?.[1]);
  if (!t || Math.abs(now - t) > 300) return false;
  const expected = Buffer.from(createHmac("sha256", secret).update(t + "." + raw).digest("hex"));
  return parts.some(([k, v]) => { if (k !== "v1" || !v) return false; const got = Buffer.from(v); return got.length === expected.length && timingSafeEqual(got, expected); });
}
/** Amount in cents to plan. Anything else is left for manual review. */
export const planForAmount = (cents: number, currency: string) => currency === "usd" ? ({ 4700: "starter", 5700: "plus", 9700: "pro" } as Record<number, string>)[cents] ?? null : null;
