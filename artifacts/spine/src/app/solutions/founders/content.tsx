import { SolutionDomainFeatures } from "@/components/marketing/solution-domain-features";

import { ExecutiveDashboardLayout } from "../_shared/ExecutiveDashboardLayout";

export function FoundersContent() {
  return (
    <ExecutiveDashboardLayout
      domainFeatures={<SolutionDomainFeatures slug="founders" />}
      role="Founders & CXOs"
      headline="One screen. Every red flag. Full context."
      subheadline="Stop asking five people for the same number. See your forecast, your biggest risks, and what needs your attention — updated live, not in a weekly report."
      ctaLabel="See the executive view →"
      accentColor="rgba(251,191,36,0.5)"
      beforeAfter={[
        {
          label: "Monday morning",
          before: "Open Slack, email, CRM, billing dashboard. Ask 3 people for the latest numbers. Get 3 different answers.",
          after: "Open SpineWorkspace. One screen: top 10 at-risk accounts, forecast drift, cash runway, pipeline health — all live.",
        },
        {
          label: "Board prep",
          before: "Three days of slide-building. CFO sends one version, CRO sends another. Numbers don't match. Scramble to reconcile.",
          after: "Prepare a board brief for review using the business context your team provides.",
        },
        {
          label: "Escalation",
          before: "VP of CS tells you a big account is at risk. You ask 4 follow-up questions. Nobody has the full picture.",
          after: "You see the account's full story: usage trends, support history, payment status, recent communications. Act in minutes, not days.",
        },
        {
          label: "Strategic decisions",
          before: "Gut feel plus a spreadsheet. 'I think we're losing enterprise customers but I'm not sure why.'",
          after: "Evidence-backed signals: 'Enterprise churn correlates with onboarding stalls in month 2. Here are the 8 accounts at risk.'",
        },
      ]}
      dashboardCards={[
        { title: "Red-Flag Accounts", desc: "Your top accounts ranked by risk and revenue. Click any one and see the full picture — usage, support, payments, communications." },
        { title: "Forecast Drift", desc: "Pipeline coverage, deal slippage, and renewal risk — compared to last week. You see what moved and why." },
        { title: "Cash Runway", desc: "Burn rate, collections forecast, and revenue trajectory — connected to actual customer health, not just forecasts." },
        { title: "Monday Brief", desc: "A single-screen summary of what changed this week. Auto-generated every Monday with evidence links." },
        { title: "Escalation Queue", desc: "Critical signals from across the org — flagged for executive review with full context and recommended actions." },
        { title: "Team Pulse", desc: "Review which risks surfaced and which actions have been approved." },
      ]}
      deepDives={[
        { title: "Prepare for a board review", desc: "Bring goals, financial information, pipeline and open decisions together for review." },
        { title: "Understand the evidence", desc: "See which information supports a suggested pattern and where questions remain." },
        { title: "Keep decisions with the work", desc: "Carry the decision, owner and open next steps into the next handoff." },
      ]}
      governance="Review the information behind a decision and make clear who owns the next step. Important actions wait for the appropriate approval."
      connectors={["Business goals", "Customer records", "Financial information", "Open decisions"]}
      metrics={["Net Revenue Retention", "Burn Rate", "Cash Runway", "Pipeline Coverage", "At-Risk Revenue"]}
    />
  );
}
