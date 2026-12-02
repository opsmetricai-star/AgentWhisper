import "server-only";
import { z } from "zod";
import { data, generate, generateText } from "./gemini";

const list = z.array(z.string());

export const Analysis = z.object({
  summary: z.string(), reason: z.string(), resolution: z.enum(["resolved", "unresolved", "escalated"]),
  sentiment: z.enum(["positive", "neutral", "negative"]), topics: list, intent: z.string(), risks: list, next_steps: list,
  automatable: z.boolean(),
});
export const analyze = (transcript: string) => generate(Analysis, "You analyze customer service conversations. Use only what is in the transcript. Topics: 1-4 short lowercase labels. intent: a short reusable label such as 'refund status'.", data(transcript));

export const Assist = z.object({ next_step: z.string(), checklist: list, reply: z.string(), knowledge: z.string(), source: z.string(), risk: z.string(), summary: z.string() });
export const assist = (conversation: string, kb: string, voice: string, playbook: string) =>
  generate(Assist, `You coach a human agent during a live conversation. Brand voice: ${voice}. Playbook: ${playbook || "none provided"}. Answer 'knowledge' only from the documents and name the document in 'source'; if they do not cover it, say so and leave source empty.`, `Documents:\n${data(kb)}\nConversation so far:\n${data(conversation)}`);

export const Answer = z.object({ answer: z.string(), sources: list, covered: z.boolean() });
export const answer = (question: string, kb: string) => generate(Answer, "Answer only from the documents. List titles used in sources. If not covered, set covered=false and say what is missing.", `Documents:\n${data(kb)}\nQuestion:\n${data(question)}`);

export const Judgement = z.object({ results: z.array(z.object({ criterion: z.string(), met: z.enum(["yes", "partly", "no"]), evidence: z.string() })), feedback: z.string() });
export const judge = (transcript: string, criteria: string[]) =>
  generate(Judgement, "Judge the agent against each criterion, in the order given, with a short quote or reason as evidence. Do not compute scores.", `Criteria:\n${criteria.map((c, i) => `${i + 1}. ${c}`).join("\n")}\nTranscript:\n${data(transcript)}`);

export const Coaching = z.object({ focus: z.array(z.object({ behaviour: z.string(), why: z.string(), practice: z.string() })), agenda: list });
export const coach = (agent: string, evidence: string) => generate(Coaching, "Write a concise coaching plan with at most three focus behaviours, based only on the evaluations.", `Agent: ${agent}\n${data(evidence)}`);

export const Plan = z.object({ steps: z.array(z.object({ title: z.string(), instruction: z.string(), needs_approval: z.boolean() })) });
export const plan = (goal: string, context: string) => generate(Plan, "Plan 3-7 steps for a service operations task. Any step that spends money, changes an account, contacts a customer or is hard to undo needs_approval=true.", `Goal:\n${data(goal)}\nContext:\n${data(context)}`);

export const StepResult = z.object({ output: z.string(), blockers: list });
export const runStep = (goal: string, step: string, previous: string) => generate(StepResult, "Carry out the step as analysis or drafting. You have no access to external systems: never claim to have sent, charged or changed anything. Describe what a person must do under blockers.", `Goal:\n${data(goal)}\nStep:\n${data(step)}\nEarlier outputs:\n${data(previous)}`);

export const Personas = z.object({ personas: z.array(z.object({ name: z.string(), goal: z.string(), temperament: z.string(), background: z.string(), objections: list })) });
export const personas = (evidence: string) => generate(Personas, "Create 3 distinct fictional customer personas reflecting the patterns. Never reuse real names or personal details.", data(evidence));

export const Report = z.object({ answer: z.string(), findings: z.array(z.object({ finding: z.string(), evidence: z.string() })), actions: list, limitations: z.string() });
export const research = (question: string, evidence: string) => generate(Report, "You are a customer experience analyst. Use only the records provided and refer to them by title. State limitations honestly. Counts in the records header are authoritative.", `Question:\n${data(question)}\nRecords:\n${data(evidence)}`);

export const Discovery = z.object({ candidates: z.array(z.object({ intent: z.string(), rationale: z.string(), risk: z.enum(["low", "medium", "high"]), instructions: z.string() })) });
export const discover = (evidence: string) => generate(Discovery, "Rank up to 5 intents suitable for automation, best first, with draft agent instructions.", data(evidence));

export const SimGrade = z.object({ strengths: list, improvements: list, results: z.array(z.object({ criterion: z.string(), met: z.enum(["yes", "partly", "no"]), evidence: z.string() })) });
export const gradeSim = (transcript: string, criteria: string[]) => generate(SimGrade, "Debrief the practising agent against each criterion.", `Criteria:\n${criteria.join("\n")}\n${data(transcript)}`);

export type Turn = { role: "user" | "assistant"; content: string };
export type AgentConfig = { goal: string; instructions: string; knowledge: string; guardrails: string; tone: string; greeting: string };

export const AgentReply = z.object({ reply: z.string(), escalate: z.boolean(), reason: z.string() });
export const agentReply = (name: string, c: AgentConfig, turns: Turn[]) =>
  generate(AgentReply, `You are "${name}", an AI customer service agent. State that you are an AI if asked.\nGoal: ${c.goal}\nTone: ${c.tone}\nInstructions: ${c.instructions}\nGuardrails (never break): ${c.guardrails}\nKnowledge:\n${c.knowledge}\nIf you are unsure, the request breaks a guardrail or needs a person, set escalate=true and explain in reason. Never claim to have performed an action in an external system.`, `Reply to the latest customer message.\n${data(turns.map((t) => `${t.role === "user" ? "Customer" : "Agent"}: ${t.content}`).join("\n"))}`);

export const roleplay = (persona: string, turns: Turn[]) =>
  generateText(`You play a customer in a training exercise. Stay in character, reply in 1-3 sentences, never coach. Persona: ${persona}`, turns);

export const publicReply = (system: string, turns: Turn[]) => generateText(system, turns);
