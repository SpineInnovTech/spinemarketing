import { SolutionDomainFeatures } from "@/components/marketing/solution-domain-features";

import { SignalStoryLayout } from "../_shared/SignalStoryLayout";

export function RetailContent() {
  return (
    <SignalStoryLayout
      domainFeatures={<SolutionDomainFeatures slug="retail" />}
      category="Retail & Ecommerce"
      headline="Act on signals. Not complaints."
      subheadline="Stock levels, order status, returns, and support — all connected. Problems surface before customers have to tell you."
      ctaLabel="See it with your data →"
      accentColor="rgba(236,72,153,0.4)"
      beforeAfter={[
        {
          before: "Your best-selling SKU runs out on a Friday afternoon. You find out Monday when the support tickets pile up.",
          after: "Review sales, inventory and delivery information together. A person decides whether to approve a replenishment order.",
        },
        {
          before: "A customer contacts support while their order history and earlier messages sit in different tools.",
          after: "Review the support case alongside the customer and order history you are allowed to see.",
        },
        {
          before: "Several returns refer to the same product, but the pattern is hard to see across separate records.",
          after: "Compare return details with product and supplier information when those sources are available.",
        },
        {
          before: "A customer asks about a missing item and the agent checks several separate tools.",
          after: "Bring the order, delivery status and earlier customer interactions into the support case for review.",
        },
      ]}
      signals={[
        { label: "Inventory information", detail: "Review available inventory, orders and return details when those sources are connected." },
        { label: "Return review", detail: "Compare related returns with product context and any available supplier information." },
        { label: "Customer context", detail: "See the customer and order history you are allowed to use alongside the support case." },
        { label: "Stock review", detail: "Consider inventory and open orders before a person decides what to do next." },
        { label: "Actions drafted, you approve", detail: "Replenishment order, supplier inquiry, VIP outreach — each one drafted with evidence. You review and approve." },
      ]}
      capabilities={[
        { title: "Support agents who know what's in stock", desc: "When a customer reaches out, your team sees live inventory and can reserve replacements in the same ticket view." },
        { title: "Spot return patterns before they become crises", desc: "AI connects return reasons with specific batches and suppliers. You see the trend forming, not individual cases." },
        { title: "VIP customers get treated like VIPs", desc: "High-value customers automatically identified and prioritized. Your best customers get the attention they deserve." },
        { title: "Reorder alerts based on actual demand", desc: "Inventory signals connected to real sales velocity, not static thresholds set six months ago." },
      ]}
      governance="Recovery offers and outbound messages require your approval before sending. Every action is logged."
      connectors={["Order records", "Inventory information", "Returns evidence", "Customer support history"]}
      metrics={["Customer Lifetime Value", "Return Rate", "Support Resolution Time", "Stock-Out Frequency"]}
    />
  );
}
