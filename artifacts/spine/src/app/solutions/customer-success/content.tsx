import { SolutionDomainFeatures } from "@/components/marketing/solution-domain-features";

import { DayInLifeLayout } from "../_shared/DayInLifeLayout";

export function CustomerSuccessRoleContent() {
  return (
    <DayInLifeLayout
      domainFeatures={<SolutionDomainFeatures slug="customer-success" />}
      role="Customer Success & Account Managers"
      headline="Walk into every call already knowing what changed."
      subheadline="Your accounts, their health, their history — one calm view that tells you where to spend your time today."
      ctaLabel="See your command center →"
      ctaHref="/product"
      accentColor="rgba(45,212,191,0.5)"
      beforeAfter={[
        {
          before: "Monday morning. 35 accounts. You open Salesforce, then Zendesk, then Stripe, then Slack — piecing together who needs attention.",
          after: "Monday morning. One screen. Your top 5 at-risk accounts are ranked by urgency with full context. You know exactly where to start.",
        },
        {
          before: "A customer's champion left the company two weeks ago. You find out during the renewal call when nobody knows who you are.",
          after: "When a customer contact goes quiet, Spine Twin can draft a re-engagement note for a new stakeholder to review.",
        },
        {
          before: "QBR prep: 2 hours of copy-pasting usage charts, support metrics, and billing data into slides.",
          after: "Spine Twin prepares a first draft of the account review from the facts you are allowed to use. You edit it.",
        },
        {
          before: "You escalate an account to your manager, but they don't have context. Another 30 minutes explaining the situation.",
          after: "Escalation includes the full evidence trail — support history, usage trends, payment status, communications. Everyone sees the same picture.",
        },
      ]}
      timeline={[
        { time: "8:00", title: "Morning Brief", desc: "Open SpineWorkspace. Your Signal Center shows 3 accounts that need attention today: one usage drop, one support spike, one payment delay. Everything else is green." },
        { time: "8:30", title: "Look into the drop", desc: "Twin shows that use of a reporting feature changed after an admin left, and drafts a welcome note to the new admin." },
        { time: "9:15", title: "Get ready for the call", desc: "Twin prepares a short brief with recent tickets, product use, contract details and the latest messages." },
        { time: "11:00", title: "Handle a support issue", desc: "Several tickets point to the same problem. Twin sums up the pattern and drafts a note to engineering, with the evidence attached." },
        { time: "2:00", title: "Spot room to grow", desc: "A customer is close to its seat limit and keeps adding people. Twin drafts an upgrade conversation for you to review." },
        { time: "4:00", title: "End of day", desc: "You see what's next and leave the open items ready for tomorrow." },
      ]}
      capabilities={[
        { title: "Review renewal risk before the customer conversation", desc: "Relate usage changes, support issues, and payment signals to the available account context and evidence." },
        { title: "Expansion signals surfaced automatically", desc: "When a customer hits usage limits or adds team members, AI drafts the upgrade conversation." },
        { title: "Prepare a customer review", desc: "Bring available adoption and account-health information together for a review." },
        { title: "Escalations with full context", desc: "When you escalate, everyone sees the same picture — support history, usage, payment status, communications." },
      ]}
      governance="AI suggests what to do — you decide what actually happens. No customer action without your sign-off."
      connectors={["Customer records", "Product-use facts", "Support history", "Customer promises"]}
      metrics={["Net Revenue Retention", "Gross Revenue Retention", "Time-to-Intervention", "Expansion Rate", "Renewal Forecast Accuracy"]}
    />
  );
}
