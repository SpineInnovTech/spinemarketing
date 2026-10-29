import { SolutionDomainFeatures } from "@/components/marketing/solution-domain-features";

import { SignalStoryLayout } from "../_shared/SignalStoryLayout";

export function SaasContent() {
  return (
    <SignalStoryLayout
      domainFeatures={<SolutionDomainFeatures slug="saas" />}
      category="SaaS & Subscription"
      headline="Stop finding out about churn at renewal."
      subheadline="Bring adoption, support, commercial commitments, and relationship changes together to prepare customer decisions before the contract review."
      ctaLabel="See it with your data →"
      ctaHref="/contact?intent=demo"
      accentColor="rgba(45,212,191,0.5)"
      beforeAfter={[
        {
          before: "You check product analytics, then CRM, then support — three tools, three stories, no single truth.",
          after: "One page shows usage, support tickets, billing status, and engagement — updated live, no tab-switching.",
        },
        {
          before: "A champion leaves the customer's company and nobody notices until the renewal call falls flat.",
          after: "When a key customer contact changes, review the account context and prepare an appropriate follow-up.",
        },
        {
          before: "Churn risk surfaces when the customer asks to cancel — not when you could have saved them.",
          after: "Usage drop + support spike + payment delay = early warning. You intervene weeks before renewal.",
        },
        {
          before: "QBR decks take 2+ hours of copy-pasting from five different dashboards.",
          after: "Twin prepares an account review from product-use facts, customer feedback and support patterns you are allowed to use.",
        },
      ]}
      signals={[
        { label: "Usage telemetry ingested", detail: "Product analytics from Mixpanel, Amplitude, or Segment flow into SpineWorkspace automatically." },
        { label: "Review customer context", detail: "Bring product-use facts, support history, payments and customer feedback together when available." },
        { label: "See the evidence", detail: "Review the source information behind a suggested pattern or next step." },
        { label: "Prepare a response", detail: "Twin can draft an outreach note for a person to review and approve." },
        { label: "You review and approve", detail: "Any follow-up depends on the actions supported by your connected tools and setup." },
      ]}
      capabilities={[
        { title: "See who's actually using your product", desc: "Health scores built from real adoption data — logins, feature usage, and engagement — not guesswork." },
        { title: "Get warned before customers leave", desc: "When support tickets spike, payments slow, and usage drops — you know immediately, not at renewal." },
        { title: "Review opportunities", desc: "Bring relevant customer information together and decide whether a conversation is appropriate." },
        { title: "Prepare account reviews", desc: "Assemble a first draft from the customer information you are allowed to use." },
      ]}
      governance="Every health score change shows you the source data. No message goes to a customer without your review and approval."
      connectors={["Customer records", "Billing information", "Product-use facts", "Support history"]}
      metrics={["Net Revenue Retention", "Logo Retention", "Time-to-Value", "Expansion Revenue", "Renewal Forecast Accuracy"]}
    />
  );
}
