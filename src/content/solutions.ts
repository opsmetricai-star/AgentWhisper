import type { Page } from "./types";
import type { Kind } from "@/components/site/Visuals";

type R = [string, string, string[]];
const kinds: Kind[] = ["chat", "assist", "analytics"];
const rows = (r: R[], k: Kind[] = kinds) => ({ t: "rows" as const, rows: r.map(([title, text, points], i) => ({ title, text, points, kind: k[i % 3] })) });

function useCase(slug: string, name: string, title: string, intro: string, cta: string, r: R[]): Page {
  return { slug, name, title, intro, cta, hero: "center", blocks: [rows(r, ["assist", "analytics", "workflow"]), { t: "scenarios", title: "One AI partner across every customer use case" }] };
}
function industry(slug: string, name: string, title: string, intro: string, cta: string, r: R[], extra = false): Page {
  return { slug, name, title, intro, cta, hero: "industry", blocks: [{ t: "logos" }, rows(r), ...(extra ? [{ t: "scenarios" as const, title: `Scenarios for ${name.toLowerCase()} teams` }] : [])] };
}

export const solutionPages: Page[] = [
  useCase("sales", "Sales", "Grow revenue in every conversation", "Find the behaviours that win, close performance gaps with live guidance and add capacity with AI agents.", "Accelerate revenue growth", [
    ["Help every rep sell like your best", "Live prompts, answers and coaching fitted to the situation.", ["Reinforce strong discovery and closing", "Answer objections immediately", "Keep required statements on track"]],
    ["Find and spread what drives revenue", "Analysis shows which topics and moves appear in won conversations.", ["Compare behaviours by outcome", "Turn findings into coaching"]],
    ["Qualify sooner, close smarter", "An AI agent gathers needs and passes a ready summary to a person.", ["Structured qualification", "Clean hand-off"]],
  ]),
  useCase("customer-care", "Customer Care", "Brand-defining service for less", "Automate the routine, speed up the complex and learn from all of it.", "Deliver service that defines your brand", [
    ["Automate more without lowering quality", "Resolve repeat requests with grounded agents.", ["Guardrails on every reply", "Escalation when unsure"]],
    ["Resolve quickly and consistently", "Agents get sourced answers and steps.", ["Less searching", "Fewer transfers"]],
    ["Make every conversation useful", "Topics and causes become a priority list.", ["Root cause themes", "Quality trends"]],
  ]),
  useCase("retention", "Retention", "Turn churn risk into lasting loyalty", "Spot risk early and respond with the right offer and tone.", "Turn churn risk into loyalty", [
    ["Help every agent save more customers", "Guidance for cancellation conversations.", ["Understand the reason first", "Offer only what fits"]],
    ["Find the behaviours that build loyalty", "See what saved conversations have in common.", ["Churn reasons ranked", "Sentiment trends"]],
    ["Scale retention without losing results", "Automate the simple cases and route the delicate ones.", ["Risk flags", "Human approval for credits"]],
  ]),
  useCase("collections", "Collections", "Improve recovery and keep relationships intact", "Support clear, respectful and compliant collections conversations.", "Recover more and keep trust", [
    ["Handle hard calls with confidence and care", "Prompts for tone, options and disclosures.", ["Required wording checklist", "Hardship cues"]],
    ["Raise recovery with better information", "Learn which arrangements are kept.", ["Outcome tracking", "Objection themes"]],
    ["Automate without losing trust", "Routine reminders and arrangements with clear limits.", ["Escalate disputes", "Full transcript record"]],
  ]),
  industry("airlines", "Airlines", "Change the passenger experience", "Automate, assist and analyze from booking to disruption.", "Transform your passenger experience", [
    ["Automate passenger conversations at scale", "Changes, baggage and status without a queue.", ["Disruption-ready", "Clear hand-offs"]], ["Support agents when it matters", "Fare rules and rebooking options with sources.", ["Live guidance", "Automatic notes"]], ["Turn contacts into insight", "See what drives volume on bad days.", ["Cause themes", "Journey view"]]]),
  industry("automotive", "Automotive", "Change the experience across ownership", "From enquiry to roadside help and recalls.", "Transform your buyer experience", [
    ["Automate conversations at every turn", "Service bookings and status checks.", ["Always available", "Recall questions"]], ["Raise agent performance", "Warranty answers in seconds.", ["Sourced policy", "Offer prompts"]], ["Learn from every stop", "Find recurring faults early.", ["Trend alerts", "Dealer themes"]]]),
  industry("financial-services", "Financial Services", "Change the client experience with care", "Faster service with controls suited to regulated work.", "Transform your client experience", [
    ["Automate without sacrificing trust", "Routine account requests with firm limits.", ["Identity steps defined by you", "Escalation rules"]], ["Support agents in complex talks", "Disclosures and next steps in view.", ["Checklists", "Cited answers"]], ["Use insight that pays", "Complaint and dispute drivers.", ["Risk flags", "Scored calls"]]], true),
  industry("healthcare", "Healthcare", "Change the patient and member experience", "Quicker answers for scheduling, coverage and billing questions. Confirm your regulatory obligations before sending health data.", "Transform your patient experience", [
    ["Automate to improve care and cost", "Appointments and common questions.", ["No clinical advice", "Fast escalation"]], ["Help every agent perform", "Coverage rules at hand.", ["Plain-language answers", "Accurate notes"]], ["Find ways to improve care", "See where people get stuck.", ["Friction themes", "Satisfaction trends"]]]),
  industry("home-services", "Home Services", "Change the homeowner experience", "Booking, troubleshooting and renewal in one place.", "Transform your homeowner experience", [
    ["AI agents that cover every home", "Out-of-hours booking and triage.", ["Capture details", "Urgency routing"]], ["Give every agent expert knowledge", "Guided troubleshooting.", ["Fewer truck rolls", "Upsell prompts"]], ["Protect recurring revenue", "Spot cancellation signals.", ["Churn reasons", "Save tracking"]]]),
  industry("insurance", "Insurance", "Change the policyholder experience", "Support quotes, claims and renewals.", "Transform your policyholder experience", [
    ["Automate quote-to-claim journeys", "Gather facts and explain next steps.", ["Consistent intake", "Human decisions"]], ["Lift every agent", "Coverage answers with sources.", ["Compliance prompts", "Summaries"]], ["See what converts and retains", "Objections and renewal risk.", ["Theme ranking", "Scored calls"]]], true),
  industry("retail", "Retail", "Change the shopper experience", "Orders, returns and advice, including at peak.", "Transform your customer experience", [
    ["Personal automation true to your brand", "Order status and returns.", ["Brand voice", "Peak capacity"]], ["Better performance from every agent", "Product answers and offers.", ["Cross-sell prompts", "Fast wrap-up"]], ["Insight that drives loyalty", "Return reasons and defects.", ["Product themes", "Sentiment"]]], true),
  industry("telecommunications", "Telecommunications", "Change the subscriber experience", "Billing, outages and plan changes handled well.", "Transform your subscriber experience", [
    ["Automate journeys without hurting service", "Plan and billing requests.", ["Outage messaging", "Warm transfer"]], ["Resolve sooner and sell better", "Troubleshooting steps and offers.", ["Guided flows", "Retention prompts"]], ["Insight that lifts retention", "Repeat contact causes.", ["Journey view", "Churn signals"]]], true),
  industry("travel-hospitality", "Travel & Hospitality", "Change the guest experience", "From first enquiry to loyalty.", "Transform the guest experience", [
    ["Automation that improves stays", "Date changes and requests.", ["Any hour", "Multilingual"]], ["Five-star work from every agent", "Property knowledge and upgrade prompts.", ["Sourced answers", "Upsell timing"]], ["Learn what earns loyalty", "Complaint and praise themes.", ["Trends", "Recovery tracking"]]], true),
];
