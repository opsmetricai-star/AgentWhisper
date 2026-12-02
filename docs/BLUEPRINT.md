# AgentWhisper implementation blueprint

Reference audited: cresta.com on 2026-12-02 (sitemap, section structure of 50+ pages, desktop screenshots, computed styles).

## Design tokens (measured)
- Display: DM Sans 500, h1 46/55 -1.38px, h2 37/44 -1.11px. Body: Inter 16/24. Eyebrow: mono, uppercase, tracked.
- Ink #0b0b0b, body #3d3d47, blue #2158e0, navy #050a1f, grey #f2f2f2, insight purple #6d4bd8.
- Section padding 120px 80px; announcement bar 43px; nav 74px; large radii (14-20px).

## Homepage (same order as reference)
1. Announcement bar + header with 6 mega menus
2. Hero: headline, email capture, dark secondary button, pillar carousel (Automate / Augment / Analyze)
3. Trusted-by logo cards
4. Dark platform diagram (Understand / Fix / Automate / Augment)
5. Products accordion (4)
6. "Why choose" three cards
7. Industries carousel (9)
8. Outcomes marquee (two rows)
9. Final CTA band
10. Footer: socials, 3 columns, language, secondary CTA, offices panel, legal row
+ floating assistant launcher

## Page inventory
- Products: ai-agent, deputy-agent, agentic-assist, conversation-intelligence
- AI Agent capabilities: automation-discovery, ai-agent-build, ai-agent-test-and-deploy, ai-agent-optimize, ai-agent-omnichannel, agent-operations-center, ai-receptionist
- Assist capabilities: knowledge-agent, summary-agent, guidance-agent, composer-agent
- Intelligence capabilities: insights, ai-analyst, journey-intelligence, quality-management, coach, training-simulator
- Platform: platform-overview, orchestration, integrations, responsible-ai, synthetic-customers
- Use cases: sales, customer-care, retention, collections
- Industries: airlines, automotive, financial-services, healthcare, home-services, insurance, retail, telecommunications, travel-hospitality
- Company: about-us, careers, partner, trust, contact-us, compare, request-a-demo, pricing
- Content: customer-stories (+detail), resources, blog (+post), guides (+post), news, help
- Legal: terms-of-service, privacy-policy, applicant-privacy-notice, data-processing-addendum, service-level-agreement
- Auth: login, signup, forgot-password, reset-password

## Application modules
Overview, Conversations (+detail), AI Agents (+builder, test, evaluation), Operations Center, Agent Assist, Knowledge,
Deputy Agent workflows, Insights & AI Analyst, Quality, Coaching, Training Simulator, Synthetic Customers,
Automation Discovery, Integrations, Notifications, Usage, Billing, Settings, Admin.

## Deliberate differences from the reference
- No Cresta logo, photography, video, customer logos, quotes, people, office addresses or certifications. These are either
  proprietary or would be false claims for a new company. Layout slots are kept and filled with original CSS/SVG art and
  clearly labelled illustrative scenarios.
- Event, press-release, individual blog and award archives (900+ URLs) are not reproduced one for one.
- Spanish and Japanese locales are not built.
- A pricing page is added (the reference has none) for the three supplied Stripe plans.
