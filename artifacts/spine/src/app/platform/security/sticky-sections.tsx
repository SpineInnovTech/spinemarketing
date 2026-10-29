
import { StickyGather } from "@/components/sticky-gather";
import {
  Shield,
  Lock,
  Eye,
  Key,
  Server,
  FileCheck,
  AlertTriangle,
  Fingerprint,
  Globe,
} from "lucide-react";

const items = [
  { icon: Shield, label: "Governance practices", description: "Discuss the controls relevant to your setup.", color: "#2dd4bf" },
  { icon: Lock, label: "Encryption", description: "Ask which encryption controls apply to your deployment.", color: "#3b82f6" },
  { icon: Eye, label: "Audit records", description: "Ask which records are available for your configuration.", color: "#8b5cf6" },
  { icon: Key, label: "Access controls", description: "Confirm which permissions and access boundaries your setup supports.", color: "#fbbf24" },
  { icon: Server, label: "Data Residency", description: "Multi-region deployment is not available yet.", color: "#ef4444" },
  { icon: FileCheck, label: "Compliance records", description: "Ask which records are available for your configuration.", color: "#f97316" },
  { icon: AlertTriangle, label: "Monitoring", description: "Confirm which monitoring and alerting options are available.", color: "#ec4899" },
  { icon: Fingerprint, label: "Identity controls", description: "Ask which identity and admin-access controls your setup supports.", color: "#14b8a6" },
  { icon: Globe, label: "Network protections", description: "Discuss available network protections for your deployment.", color: "#06b6d4" },
];

export function SecurityGather() {
  return (
    <StickyGather
      tag="Security Architecture"
      heading={<>Nine layers of <span className="text-primary">trust.</span></>}
      subheading="Every security capability converges into one governance model — auditable, reviewable, and transparent."
      centerLabel="TruthBoundary"
      centerDescription="Security core"
      items={items}
    />
  );
}
