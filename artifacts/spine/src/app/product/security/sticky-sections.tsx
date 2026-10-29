
import { StickyScroll } from "@/components/sticky-scroll";
import {
  ShieldCheck,
  Eye,
  Lock,
  RotateCcw,
  FileCheck,
} from "lucide-react";

const items = [
  {
    tag: "Review",
    title: "Non-bypassable human approval",
    description: "Every AI-proposed action sits in a governed approval queue. No shortcut to execution. No auto-approve option.",
    icon: ShieldCheck,
    color: "#2dd4bf",
    features: [
      "Mandatory human review on all write actions",
      "Cannot be disabled or bypassed by any role",
      "Visual evidence panel before every approval",
      "Rejection feedback improves future accuracy",
    ],
  },
  {
    tag: "Evidence Transparency",
    title: "See why the AI recommends each action",
    description: "Source data links, confidence scores, and contributing signals displayed on every suggestion.",
    icon: Eye,
    color: "#8b5cf6",
    features: [
      "Source data attribution on every recommendation",
      "Confidence percentage with factor breakdown",
      "Historical accuracy for similar action types",
      "Review available evidence for each suggested action",
    ],
  },
  {
    tag: "Data Protection",
    title: "Review data protections for your setup.",
    description: "Encryption and access controls depend on your configuration. Ask the team which protections apply to your deployment.",
    icon: Lock,
    color: "#fbbf24",
    features: [
      "Ask about encryption at rest and in transit",
      "Ask how access is separated between departments",
      "Ask which permissions are available by role",
      "Ask which access records are available",
    ],
  },
  {
    tag: "Reversibility",
    title: "Review whether an action can be reversed.",
    description: "Reversibility depends on the connected tool and your setup. Check the available options before proceeding.",
    icon: RotateCcw,
    color: "#ef4444",
    features: [
      "Ask which actions can be reversed",
      "Ask how reversals work with connected tools",
      "Review any limits before proceeding",
      "Ask which records are kept",
    ],
  },
  {
    tag: "Compliance",
    title: "Review governance details for your setup.",
    description: "The product team can explain which controls, records and data-handling terms apply to your configuration.",
    icon: FileCheck,
    color: "#3b82f6",
    features: [
      "Ask which governance practices apply",
      "Review data-handling terms for your agreement",
      "Ask which records can be exported",
      "Confirm available data-residency options",
    ],
  },
];

export function ProductSecurityStickyScroll() {
  return (
    <StickyScroll
      tag="Security & Governance"
      heading={<>Five layers of <span className="text-primary">trust and control.</span></>}
      subheading="Scroll to explore how the product keeps your data safe and your decisions governed."
      items={items}
    />
  );
}
