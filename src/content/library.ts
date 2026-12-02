import type { Item } from "./types";

export type Article = { slug: string; title: string; summary: string; tag: string; body: Item[] };
const a = (slug: string, tag: string, title: string, summary: string, body: Item[]): Article => ({ slug, tag, title, summary, body });

export const blog: Article[] = [
  a("grounding-agents-in-conversations", "Product", "Ground AI agents in real conversations", "Why transcripts beat whiteboard flows.", [["Start with evidence", "Teams often design flows from memory. Transcripts show what customers actually say, in which order, and where they give up."], ["Pick narrow wins", "Choose requests that are frequent, repetitive and low risk. Leave judgement calls with people until you can test them."], ["Close the loop", "Score sessions after launch and feed failures back into instructions."]]),
  a("testing-with-synthetic-customers", "Engineering", "Test agents against difficult synthetic customers", "A happy path proves very little.", [["Write the awkward cases", "Interruptions, missing information and anger should all be in the suite."], ["Grade against written criteria", "If success is not written down, a score means nothing."], ["Re-run after every change", "Small instruction edits can break distant behaviour."]]),
  a("deterministic-scoring", "Engineering", "Why we calculate quality scores in code", "Models judge criteria; arithmetic stays deterministic.", [["Split the work", "The model decides whether each criterion was met and quotes evidence."], ["Compute totals", "Weights are applied by ordinary code, so identical judgements give identical totals."], ["Keep it reviewable", "Reviewers can see every input to the number."]]),
  a("human-approval-gates", "Product", "Design approval gates people will actually use", "Control without a bottleneck.", [["Gate by consequence", "Require approval for money, commitments and anything hard to undo."], ["Show the evidence", "An approver needs the plan and prior outputs on one screen."], ["Measure waiting time", "A gate nobody watches is a queue."]]),
  a("after-call-work", "Operations", "Getting after-call work close to zero", "Summaries that people trust.", [["Fix the format", "Reason, actions, outcome and next step."], ["Let agents edit", "Trust grows when corrections are easy."], ["Reuse the data", "Structured summaries power reporting."]]),
  a("voice-and-chat-differ", "Design", "Why spoken and written agents should behave differently", "One policy, two manners.", [["Brevity matters aloud", "Long lists work on screen and fail on a call."], ["Confirm differently", "Read back critical details in speech."], ["Share the rules", "Guardrails stay identical across both."]]),
];

export const guides: Article[] = [
  a("build-or-buy-support-agents", "Buying", "Build or buy AI support agents", "Questions to settle first.", [["Count the real work", "The model call is the small part; testing, supervision and reporting are the rest."], ["Decide what is yours", "Keep your knowledge and standards portable."], ["Pilot narrowly", "One intent, clear success measures, four weeks."]]),
  a("automating-contact-center-workflows", "Playbook", "A guide to automating contact center workflows", "From transcript to live workflow.", [["Map", "List the steps people take today."], ["Mark risk", "Flag steps needing approval."], ["Launch and review", "Read every run in the first week."]]),
  a("quality-scorecard-design", "Quality", "Designing a scorecard that predicts outcomes", "Fewer, sharper criteria.", [["Observable behaviour", "Score what can be quoted from the conversation."], ["Weight deliberately", "Compliance and resolution usually deserve most."], ["Prune", "Remove criteria that never change decisions."]]),
  a("coaching-cadence", "Coaching", "A weekly coaching rhythm that lasts", "Small, regular and specific.", [["One behaviour", "Pick a single focus."], ["Practice", "Rehearse in the simulator."], ["Check", "Look at scores the following week."]]),
  a("responsible-rollout", "Governance", "A responsible AI rollout checklist", "Before customers meet your agent.", [["Disclosure", "State that it is AI."], ["Escape hatch", "Offer a person."], ["Data limits", "Collect only what you need."]]),
  a("knowledge-base-hygiene", "Knowledge", "Seven habits for a usable knowledge base", "Answers are only as good as sources.", [["One owner per article", "Someone is responsible."], ["Date policies", "Make staleness visible."], ["Write for questions", "Use customer phrasing."], ["Split long files", "Smaller documents retrieve better."]]),
];

export const news: Article[] = [
  a("early-access", "Announcement", "AgentWhisper opens early access", "The platform is available to first teams.", [["What is included", "AI agents, agent assistance, workflows, quality, coaching, simulation and analysis."], ["How to join", "Create an account or book a demo."]]),
];

export const stories: (Article & { industry: string; targets: [string, string][] })[] = [
  ["resort-booking-revenue", "Travel & Hospitality", "Lifting booking revenue across a resort group", "Live upsell guidance for reservation teams."],
  ["lender-quality-management", "Financial Services", "Scoring every call at a consumer lender", "From sampled review to full coverage."],
  ["cruise-chat-containment", "Travel & Hospitality", "Resolving routine cruise chats end to end", "An AI agent with warm hand-off."],
  ["finance-autonomous-resolution", "Financial Services", "Automating account requests at a payments firm", "Narrow scope, strong limits."],
  ["home-security-retention", "Home Services", "Saving more cancellations in home services", "Guidance and coaching on retention calls."],
  ["telecom-call-reduction", "Telecommunications", "Removing repeat billing calls at a carrier", "Fixing the journey rather than the queue."],
].map(([slug, industry, title, summary]) => ({
  slug, industry, title, summary, tag: "Illustrative scenario",
  targets: [["Primary measure", "Resolution or conversion"], ["Guardrail measure", "Satisfaction and compliance"], ["Review rhythm", "Weekly"]] as [string, string][],
  body: [["The situation", `A hypothetical ${industry.toLowerCase()} team faces rising contact volume and uneven results between its strongest and newest people.`], ["The approach", "They upload recent conversations, find the main drivers, write a scorecard, then pilot guidance and one narrowly scoped automation."], ["What they would measure", "A baseline from four weeks before launch, compared with the same measures after. We publish no results here because this is not a real customer."]],
}));

export const legal: Article[] = ([
  ["terms-of-service", "Terms of Service"], ["privacy-policy", "Privacy Policy"], ["applicant-privacy-notice", "Applicant Privacy Notice"], ["data-processing-addendum", "Data Processing Addendum"], ["service-level-agreement", "Service Level Agreement"],
] as const).map(([slug, title]) => a(slug, "Legal", title, "Draft template pending legal review.", [
  ["Status of this document", "This is a placeholder draft. It is not a binding agreement and must be reviewed and completed by qualified counsel before commercial launch."],
  ["Scope", `This ${title.toLowerCase()} will govern use of the AgentWhisper service by customers and visitors.`],
  ["Data we handle", "Account details, workspace content such as conversation transcripts and documents, usage records and billing status. AI requests are processed by a third-party model provider."],
  ["Your choices", "You may request access, correction, export or deletion of your data by contacting us through the contact page."],
  ["To be completed", "Legal entity, governing law, retention periods, subprocessors, liability, service levels and contact address."],
]));

export const helpTopics: Item[] = [
  ["How do I analyze a conversation?", "Open Conversations, paste or upload a transcript, then choose Analyze. Each analysis uses one credit."],
  ["Why does AI return an error?", "The server needs a Gemini API key whose Google project has billing enabled. The error message shown in the app comes from the provider."],
  ["How do I upgrade?", "Open Billing and choose a plan. Your plan changes after the payment is confirmed by Stripe's webhook or by an administrator."],
  ["Which email should I pay with?", "Use the same email as your AgentWhisper account so the payment can be matched."],
  ["How do I send conversations by API?", "Create a key under Integrations and POST to /api/v1/conversations with it as a bearer token."],
  ["When do credits reset?", "Usage is counted per calendar month (UTC)."],
];
