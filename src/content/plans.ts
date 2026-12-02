export type PlanId = "free" | "starter" | "plus" | "pro";
export const plans: { id: PlanId; name: string; price: number; credits: number; agents: number; seats: string; blurb: string; features: string[]; link?: string }[] = [
  { id: "free", name: "Free", price: 0, credits: 25, agents: 1, seats: "1 workspace", blurb: "Try the platform with your own transcripts.", features: ["25 AI credits a month", "1 AI agent", "Conversation analysis", "Knowledge answers"] },
  { id: "starter", name: "Starter", price: 47, credits: 500, agents: 3, seats: "Small teams", blurb: "For teams beginning to score and assist.", features: ["500 AI credits a month", "3 AI agents", "Agent Assist workspace", "Quality scorecards and coaching", "Ingestion API"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_STARTER },
  { id: "plus", name: "Plus", price: 57, credits: 1500, agents: 10, seats: "Growing teams", blurb: "For teams automating real work.", features: ["1,500 AI credits a month", "10 AI agents", "Deputy Agent workflows", "Training Simulator", "AI Analyst reports"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_PLUS },
  { id: "pro", name: "Pro", price: 97, credits: 5000, agents: 50, seats: "Operations at scale", blurb: "For high-volume operations.", features: ["5,000 AI credits a month", "50 AI agents", "Synthetic customers", "Automation discovery", "Priority support"], link: process.env.NEXT_PUBLIC_STRIPE_LINK_PRO },
];
export const planById = (id: string) => plans.find((p) => p.id === id) ?? plans[0];
export const rank: Record<PlanId, number> = { free: 0, starter: 1, plus: 2, pro: 3 };
