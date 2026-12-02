export const industryBlurbs: Record<string, string> = {
  "/airlines": "Ride out disruption days without adding headcount, and remove the avoidable contacts that push costs up.",
  "/automotive": "Turn owners into repeat buyers with roadside, warranty and recall support that matches the badge on the car.",
  "/financial-services": "Recover more per hour, close disputes sooner and convert more applications without extra compliance exposure.",
  "/healthcare": "Settle member and patient questions faster and more accurately, trimming handle time while satisfaction rises.",
  "/home-services": "Keep recurring customers, turn service calls into revenue and fix more problems without sending a van.",
  "/insurance": "Convert more quotes, keep policyholders through renewal and stay compliant on every contact.",
  "/retail": "Raise conversion and repeat purchase, and absorb seasonal peaks without a matching rise in support cost.",
  "/telecommunications": "Reduce churn, grow lifetime value with well-timed offers and resolve more on first contact.",
  "/travel-hospitality": "Hold on to loyalty when plans change and add revenue per booking with upgrades guests actually want.",
};

/* Illustrative scenarios. None of these are real customers. */
export const scenarios = [
  { slug: "resort-booking-revenue", tag: "Travel", headline: "Scenario: a resort group lifts booking revenue with live upsell guidance.", title: "Lifting booking revenue across a resort group", industry: "Travel & Hospitality" },
  { slug: "lender-quality-management", tag: "Lending", headline: "Scenario: a consumer lender moves quality review from samples to every call.", title: "Scoring every call at a consumer lender", industry: "Financial Services" },
  { slug: "cruise-chat-containment", tag: "Cruise", headline: "Scenario: a cruise line resolves routine chats without a hand-off.", title: "Resolving routine cruise chats end to end", industry: "Travel & Hospitality" },
  { slug: "finance-autonomous-resolution", tag: "Finance", headline: "Scenario: a payments firm automates its most repetitive account requests.", title: "Automating account requests at a payments firm", industry: "Financial Services" },
  { slug: "home-security-retention", tag: "Home", headline: "Scenario: a home services provider saves more cancellations.", title: "Saving more cancellations in home services", industry: "Home Services" },
  { slug: "telecom-call-reduction", tag: "Telecom", headline: "Scenario: a carrier removes repeat billing calls.", title: "Removing repeat billing calls at a carrier", industry: "Telecommunications" },
];

export const outcomes = [
  { stat: "+20 pt", text: "Target: satisfaction gain from live coaching", tag: "Home services", slug: "home-security-retention" },
  { stat: "", text: "A new hire hears the right question at the right moment, so ramp time stops depending on who sits next to them.", tag: "Sales scenario", slug: "resort-booking-revenue" },
  { stat: "", text: "A policy team asks why cancellations rose last week and gets themes with transcript evidence the same morning.", tag: "Insights scenario", slug: "telecom-call-reduction" },
  { stat: "100%", text: "Of uploaded conversations can be scored", tag: "Quality", slug: "lender-quality-management" },
  { stat: "", text: "An AI agent walks a guest through a date change, then hands over with a full summary when approval is needed.", tag: "Travel scenario", slug: "cruise-chat-containment" },
  { stat: "", text: "Supervisors see which conversations need a person now, instead of finding out from a complaint tomorrow.", tag: "Operations scenario", slug: "finance-autonomous-resolution" },
  { stat: "-30%", text: "Target: repeat contacts after a journey fix", tag: "Telecom", slug: "telecom-call-reduction" },
  { stat: "", text: "Agents stop typing wrap-up notes. The summary, outcome and next step are drafted before the call ends.", tag: "Care scenario", slug: "finance-autonomous-resolution" },
  { stat: "", text: "Compliance reviewers filter straight to the calls where a required disclosure was missed.", tag: "Lending scenario", slug: "lender-quality-management" },
  { stat: "3x", text: "Target: more conversations coached per lead", tag: "Coaching", slug: "home-security-retention" },
  { stat: "", text: "Before launch, the new agent is tested against synthetic customers who interrupt, change their minds and push back.", tag: "Testing scenario", slug: "cruise-chat-containment" },
  { stat: "", text: "The same knowledge answers a chat, a phone call and a back-office task, with the source attached.", tag: "Knowledge scenario", slug: "resort-booking-revenue" },
];
