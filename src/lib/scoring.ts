export type Criterion = { name: string; weight: number };
export type Met = "yes" | "partly" | "no";
const value: Record<Met, number> = { yes: 1, partly: 0.5, no: 0 };

/** Deterministic weighted score (0-100). A criterion the judge skipped counts as not met. */
export function weightedScore(criteria: Criterion[], results: { met: Met }[]) {
  const total = criteria.reduce((n, c) => n + c.weight, 0);
  if (total <= 0) return 0;
  return Math.round((criteria.reduce((n, c, i) => n + c.weight * value[results[i]?.met ?? "no"], 0) / total) * 100);
}

/** "Name | weight" per line. */
export function parseCriteria(text: string): Criterion[] {
  return text.split("\n").map((l) => l.trim()).filter(Boolean).slice(0, 15).map((l) => {
    const [name, w] = l.split("|").map((s) => s.trim());
    const weight = Number(w);
    return { name: name.slice(0, 200), weight: Number.isFinite(weight) && weight > 0 ? Math.min(weight, 100) : 1 };
  });
}

export const pct = (n: number, d: number) => (d ? Math.round((n / d) * 100) : 0);
