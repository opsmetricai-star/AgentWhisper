import "server-only";
// Best-effort, per server instance. Put a shared store or a WAF rule in front for strict limits.
const hits = new Map<string, number[]>();
export function limited(req: Request, bucket: string, max: number, windowMs = 60_000) {
  const key = bucket + ":" + (req.headers.get("x-forwarded-for")?.split(",")[0].trim() ?? "local");
  const now = Date.now();
  const list = (hits.get(key) ?? []).filter((t) => now - t < windowMs);
  list.push(now); hits.set(key, list);
  if (hits.size > 5000) hits.clear();
  return list.length > max;
}
