import { SolutionDomainFeatures } from "@/components/marketing/solution-domain-features";

import { WorkflowTransformLayout } from "../_shared/WorkflowTransformLayout";

export function OperationsContent() {
  return (
    <WorkflowTransformLayout
      domainFeatures={<SolutionDomainFeatures slug="operations" />}
      category="Operations & Delivery"
      headline="Catch delivery problems before the client notices."
      subheadline="Project health, team utilization, and client communication in one place. Exceptions surface so you can fix them proactively."
      ctaLabel="See the workspace →"
      accentColor="rgba(59,130,246,0.5)"
      beforeAfter={[
        {
          before: "A project dependency changes, but the rest of the team does not see the context behind it.",
          after: "Bring the changed dependency and its related work into view. A person decides whether to update the plan.",
        },
        {
          before: "A team has competing commitments and limited capacity.",
          after: "Review commitments, availability and dependencies together before deciding how to rebalance work.",
        },
        {
          before: "Client asks 'where are we on the project?' You check Jira, then Harvest, then Slack, then email. Ten minutes to answer a simple question.",
          after: "Review the timeline, budget, team and open questions together before responding.",
        },
      ]}
      workflow={[
        { title: "Bring project context together", desc: "Review connected project information, including tasks, timelines, hours and milestones." },
        { title: "Review project health", desc: "Look at timelines, budget and utilization together. What is available depends on your connected tools." },
        { title: "Exceptions surface automatically", desc: "Timeline slip + budget overrun + unanswered client email = signal. You see it before the client calls." },
        { title: "AI suggests the fix", desc: "Reassign a resource, adjust a timeline, draft a client update — AI proposes, you review the evidence and decide." },
        { title: "Review and approve", desc: "Choose whether to proceed with a proposed follow-up. Available actions depend on your setup." },
      ]}
      capabilities={[
        { title: "One view of project health", desc: "Timeline, budget, team utilization, and client sentiment — all in one place. No more checking five tools." },
        { title: "Exceptions before they escalate", desc: "When delivery risks cascade — timeline slips, budgets burn, emails go unanswered — you see it immediately." },
        { title: "Team rebalancing with confidence", desc: "AI suggests who to reassign based on skills, availability, and priority. You review and approve." },
        { title: "Client updates with full context", desc: "AI drafts status updates using actual project data — milestones, blockers, revised timelines. You approve before sending." },
      ]}
      governance="Status changes and client communications queue for your approval. No scope changes happen without sign-off."
      connectors={["Project information", "Team commitments", "Customer records", "Delivery evidence"]}
      metrics={["Project Margin", "Utilization Rate", "On-Time Delivery %", "Client Satisfaction"]}
    />
  );
}
