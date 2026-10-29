
import { StickyScroll } from "@/components/sticky-scroll";
import { StickyGather } from "@/components/sticky-gather";
import {
  Zap,
  TrendingUp,
  Shield,
  Users,
  Database,
  Brain,
  Eye,
  Layers,
  ShieldCheck,
  BarChart3,
} from "lucide-react";

const valueItems = [
  {
    tag: "Start simple",
    title: "See connected context in one workspace.",
    description: "Connect the apps in scope, open the Workspace, and review those customers in one view of the customer.",
    icon: Zap,
    color: "#0176D3",
    features: ["Up to 5 connectors", "Customer views", "Workspace access"],
  },
  {
    tag: "Add intelligence",
    title: "Let The Twin surface what you're missing.",
    description: "The Twin monitors cross-system signals and proposes actions — with evidence. You approve everything.",
    icon: Brain,
    color: "#8b5cf6",
    features: ["Twin signal detection", "Evidence-backed proposals", "Governed approval queue"],
  },
  {
    tag: "Scale governance",
    title: "Enterprise controls for regulated teams.",
    description: "Discuss approvals, access, records and governance needs with the product team. Details vary by configuration.",
    icon: Shield,
    color: "#f59e0b",
    features: ["Discuss permissions for your team", "Ask which records can be exported", "Review governance practices with the product team"],
  },
  {
    tag: "Confirm before purchase",
    title: "The prices on this page are planning examples.",
    description: "Starter, Growth, and Command are shown in US dollars per user. Commercial terms follow workflow scope, connectors, and governance.",
    icon: Users,
    color: "#3b82f6",
    features: ["US dollars only", "Per user, per month", "Confirm the agreement before purchase"],
  },
];

const includedNodes = [
  { label: "One connection", icon: Database, color: "#0176D3", description: "The tools you already use" },
  { label: "Workspace", icon: Layers, color: "#3b82f6", description: "The view this role needs" },
  { label: "Customer view", icon: Eye, color: "#06b6d4", description: "The customer, in one view" },
  { label: "The Twin", icon: Brain, color: "#8b5cf6", description: "A proposal, only when asked" },
  { label: "Review", icon: ShieldCheck, color: "#f59e0b", description: "A person decides" },
  { label: "Analytics", icon: BarChart3, color: "#ef4444", description: "Cross-system reporting" },
];

export function PricingValueScroll() {
  return (
    <StickyScroll
      tag="How Pricing Works"
      heading="Every tier unlocks more intelligence."
      items={valueItems}
    />
  );
}

export function PricingIncludedGather() {
  return (
    <StickyGather
      tag="Included in Every Plan"
      heading="Core platform. Always included."
      centerLabel="Your Plan"
      items={includedNodes}
    />
  );
}
