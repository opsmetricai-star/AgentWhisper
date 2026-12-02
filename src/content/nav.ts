export type Link = { label: string; href: string; desc?: string; icon?: string };

export const productColumns: { head: Link; items: Link[] }[] = [
  {
    head: { label: "AI Agent", href: "/ai-agent", desc: "Automate conversations", icon: "sparkles" },
    items: [
      { label: "Discover", href: "/automation-discovery" },
      { label: "Build", href: "/ai-agent-build" },
      { label: "Test + Deploy", href: "/ai-agent-test-and-deploy" },
      { label: "Optimize", href: "/ai-agent-optimize" },
      { label: "Omnichannel", href: "/ai-agent-omnichannel" },
      { label: "Agent Operations Center", href: "/agent-operations-center" },
      { label: "AI Receptionist", href: "/ai-receptionist" },
    ],
  },
  {
    head: { label: "Agentic Assist", href: "/agentic-assist", desc: "Augment humans in real time", icon: "headset" },
    items: [
      { label: "Knowledge Agent", href: "/knowledge-agent" },
      { label: "Summary Agent", href: "/summary-agent" },
      { label: "Guidance Agent", href: "/guidance-agent" },
      { label: "Composer Agent", href: "/composer-agent" },
    ],
  },
  {
    head: { label: "Conversation Intelligence", href: "/conversation-intelligence", desc: "Analyze every interaction", icon: "monitor" },
    items: [
      { label: "Insights", href: "/insights" },
      { label: "AI Analyst", href: "/ai-analyst" },
      { label: "Automation Discovery", href: "/automation-discovery" },
      { label: "Journey Intelligence", href: "/journey-intelligence" },
      { label: "Quality Management", href: "/quality-management" },
      { label: "Coach", href: "/coach" },
      { label: "Training Simulator", href: "/training-simulator" },
    ],
  },
];

export const platformLinks: Link[] = [
  { label: "Orchestration", href: "/orchestration", desc: "No-code AI orchestration engine", icon: "wand" },
  { label: "Integrations", href: "/integrations", desc: "Built to run on your existing systems", icon: "grid" },
  { label: "Responsible AI", href: "/responsible-ai", desc: "Fair, transparent, and secure by design", icon: "shield" },
  { label: "Synthetic Customers", href: "/synthetic-customers", desc: "Personas built from real conversations", icon: "users" },
];

export const useCases: Link[] = [
  { label: "Sales", href: "/sales", desc: "Grow revenue in every conversation", icon: "trend" },
  { label: "Customer Care", href: "/customer-care", desc: "Brand-defining service for less", icon: "heart" },
  { label: "Retention", href: "/retention", desc: "Turn churn risk into loyalty", icon: "users" },
  { label: "Collections", href: "/collections", desc: "Better recovery, stronger relationships", icon: "card" },
];

export const industries: Link[] = [
  { label: "Airlines", href: "/airlines", icon: "plane" },
  { label: "Automotive", href: "/automotive", icon: "car" },
  { label: "Financial Services", href: "/financial-services", icon: "bank" },
  { label: "Healthcare", href: "/healthcare", icon: "health" },
  { label: "Home Services", href: "/home-services", icon: "home" },
  { label: "Insurance", href: "/insurance", icon: "shield" },
  { label: "Retail", href: "/retail", icon: "bag" },
  { label: "Telecommunications", href: "/telecommunications", icon: "radio" },
  { label: "Travel & Hospitality", href: "/travel-hospitality", icon: "luggage" },
];

export const customerLinks: Link[] = [
  { label: "Customer Stories", href: "/customer-stories", desc: "Scenarios showing the platform at work", icon: "book" },
  { label: "Compare", href: "/compare", desc: "How AgentWhisper differs", icon: "grid" },
  { label: "Pricing", href: "/pricing", desc: "Plans for teams of any size", icon: "card" },
];

export const resourceLinks: Link[] = [
  { label: "Resource Library", href: "/resources", desc: "Everything in one place", icon: "book" },
  { label: "Blog", href: "/blog", desc: "Product and engineering notes", icon: "wand" },
  { label: "Guides", href: "/guides", desc: "Practical playbooks", icon: "monitor" },
  { label: "News", href: "/news", desc: "Company announcements", icon: "radio" },
  { label: "Help Center", href: "/help", desc: "Setup and troubleshooting", icon: "headset" },
];

export const companyLinks: Link[] = [
  { label: "About", href: "/about-us", desc: "Why we build AgentWhisper", icon: "users" },
  { label: "Careers", href: "/careers", desc: "Work with us", icon: "trend" },
  { label: "Partners", href: "/partner", desc: "Build and sell with us", icon: "heart" },
  { label: "Trust & Security", href: "/trust", desc: "How we protect data", icon: "shield" },
  { label: "Contact", href: "/contact-us", desc: "Talk to the team", icon: "headset" },
];

export const footerColumns: { title: string; links: Link[] }[] = [
  { title: "Products", links: [{ label: "Platform Overview", href: "/platform-overview" }, { label: "AI Agent", href: "/ai-agent" }, { label: "Agentic Assist", href: "/agentic-assist" }, { label: "Deputy Agent", href: "/deputy-agent" }, { label: "Conversation Intelligence", href: "/conversation-intelligence" }, { label: "Pricing", href: "/pricing" }] },
  { title: "Company", links: [{ label: "About AgentWhisper", href: "/about-us" }, { label: "Careers", href: "/careers" }, { label: "Partners", href: "/partner" }, { label: "Help Center", href: "/help" }, { label: "Trust & Security", href: "/trust" }] },
  { title: "Resources", links: [{ label: "Resource Library", href: "/resources" }, { label: "Customer Stories", href: "/customer-stories" }, { label: "Blog", href: "/blog" }, { label: "Guides", href: "/guides" }, { label: "Hey AI, learn about us", href: "/llm-info" }] },
];
