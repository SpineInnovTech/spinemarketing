"use client";

import { motion } from "framer-motion";
import { Plug, RefreshCw, Globe, Zap, Database, Mail, FileText, Users, type LucideIcon } from "lucide-react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 16 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: "-80px" },
  transition: { type: "spring" as const, damping: 18, stiffness: 70, delay },
});

type Tool = {
  icon: LucideIcon;
  name: string;
  desc: string;
  color: string;
  bg: string;
};

// Every tool named here is an entry in the integration catalog (lib/integration-logos.ts).
const brandIcon = { color: "#006FE8", bg: "#EBF7FF" };

const defaultTools: Tool[] = [
  { icon: Globe, name: "Salesforce", desc: "CRM data, opportunities, contacts", ...brandIcon },
  { icon: Users, name: "HubSpot", desc: "Marketing, deals, engagement data", ...brandIcon },
  { icon: Database, name: "Stripe", desc: "Billing, subscriptions, invoices", ...brandIcon },
  { icon: Plug, name: "Zendesk", desc: "Tickets, support metrics, CSAT", ...brandIcon },
  { icon: Zap, name: "Slack", desc: "Messages, channels, alerts", ...brandIcon },
  { icon: RefreshCw, name: "Jira", desc: "Projects, sprints, issue tracking", ...brandIcon },
  { icon: FileText, name: "Notion", desc: "Docs, wikis, knowledge bases", ...brandIcon },
  { icon: Mail, name: "Gmail and Google Drive", desc: "Email, attachments and shared files", ...brandIcon },
];

export function IntegrationShowcase({
  tag = "From the integration catalog",
  heading,
  tools = defaultTools,
}: {
  tag?: string;
  heading?: React.ReactNode;
  tools?: Tool[];
}) {
  return (
    <section className="arvio-section marketing-surface">
      <div className="mx-auto max-w-[1100px]">
        <motion.div {...fade(0)} className="mx-auto max-w-2xl text-center mb-12">
          <p className="text-[12px] font-bold uppercase tracking-[0.12em] text-primary mb-3">{tag}</p>
          <h2 className="section-heading">
            {heading || <>Connect the tools <span className="text-primary">your team already uses.</span></>}
          </h2>
        </motion.div>
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <motion.div
              key={t.name}
              {...fade(i * 0.05)}
              className="group rounded-2xl border border-white/[0.08] bg-gradient-to-b from-white/[0.06] to-white/[0.02] p-6 transition-all hover:border-white/[0.15] hover:-translate-y-0.5"
            >
              <div
                className="mb-4 flex h-11 w-11 items-center justify-center rounded-xl"
                style={{ background: t.bg }}
              >
                <t.icon className="h-5 w-5" style={{ color: t.color }} aria-hidden />
              </div>
              <h3 className="text-[15px] font-semibold tracking-[-0.02em] text-white mb-1">{t.name}</h3>
              <p className="text-[12px] font-medium leading-[1.6] text-white/40">{t.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
