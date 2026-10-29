import { SolutionDomainFeatures } from "@/components/marketing/solution-domain-features";

import { WorkflowTransformLayout } from "../_shared/WorkflowTransformLayout";

export function ServicesContent() {
  return (
    <WorkflowTransformLayout
      domainFeatures={<SolutionDomainFeatures slug="services" />}
      category="Services & Agencies"
      headline="Link client promises, delivery work and agreed scope."
      subheadline="Bring engagement terms, project work and delivery evidence together so the team can review scope, dependencies and next steps."
      ctaLabel="Talk to us about this"
      accentColor="rgba(139,92,246,0.5)"
      beforeAfter={[
        {
          before: "Time, billing, project work and client messages sit in different places.",
          after: "Bring hours, budgets, scope changes and client context together for review.",
        },
        {
          before: "Scope creep happens task by task. By the time you notice, you've delivered work you'll never bill for.",
          after: "Compare logged work with the original scope and review differences with the relevant evidence.",
        },
        {
          before: "Utilization reports come weekly. A project can go underwater between reviews.",
          after: "Review commitments, availability and delivery dependencies before deciding how to assign work.",
        },
      ]}
      workflow={[
        { title: "Bring project and billing information together", desc: "Connect the tools your team uses and confirm supported information for your setup." },
        { title: "Review engagement records", desc: "Compare hours, budgets and delivery scope against the related project information." },
        { title: "Review scope changes", desc: "See requests alongside the agreement, delivery effort and commercial implications." },
        { title: "Follow through on billing", desc: "Connect completed work and acceptance evidence to billing or a project review." },
        { title: "You review and approve", desc: "AI drafts the scope conversation or billing adjustment. You decide what happens." },
      ]}
      capabilities={[
        { title: "Review project scope", desc: "Compare hours, budgets and scope changes across the engagement." },
        { title: "Keep client requests in context", desc: "Relate a client request to the agreement, delivery effort and commercial implications." },
        { title: "Follow delivery work", desc: "Carry dependencies, blockers and customer expectations across the delivery team." },
        { title: "Connect delivery and billing", desc: "Link completed work and acceptance evidence to the billing or project review." },
      ]}
      governance="Rate changes and scope adjustments require your approval. AI identifies the risk — you decide what to do about it."
      connectors={["Project records", "Time and work records", "Billing records", "Client communications"]}
      metrics={["Project Margin", "Utilization Rate", "Scope Variance", "Unbilled Revenue", "Client Retention"]}
    />
  );
}
