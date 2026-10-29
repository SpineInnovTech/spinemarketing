/**
 * Public marketing solutions vs operational workspace projections.
 *
 * - `/solutions/*` routes = public acquisition / buyer language (this site)
 * - `*.spineworkspace.com` = authenticated product-facing workbench projections
 * - `workspaceAssociations` bridges marketing pages to workspace hosts (never conflates the two)
 *
 * Internal-only and platform entry surfaces are NOT listed in PUBLIC_SOLUTIONS.
 */

export type WorkspaceHost = {
  /** Canonical hostname without protocol */
  host: string;
  label: string;
  /** Primary workbench for this solution page CTA */
  primary?: boolean;
};

export type PublicSolution = {
  id: string;
  slug: string;
  name: string;
  navLabel: string;
  headline: string;
  description: string;
  buyerSummary: string;
  workspaceAssociations: WorkspaceHost[];
};

export type PlatformSurface = {
  id: string;
  host: string;
  label: string;
  marketingPath: string;
  description: string;
};

export type InternalSurface = {
  host: string;
  label: string;
  note: string;
};

/** Known hostname typos → canonical host */
export const DOMAIN_FIXES: Record<string, string> = {
  "suppport.spineworkspace.com": "support.spineworkspace.com",
  "Ops.spineworkspace.com": "ops.spineworkspace.com",
  "blog..spineworkspace.com": "blog.spineworkspace.com",
};

export function canonicalHost(host: string): string {
  const normalized = host.toLowerCase().trim();
  return DOMAIN_FIXES[host] ?? DOMAIN_FIXES[normalized] ?? normalized;
}

export function workspaceUrl(host: string, path = ""): string {
  const h = canonicalHost(host);
  const base = `https://${h}`;
  return path ? `${base}${path.startsWith("/") ? path : `/${path}`}` : base;
}

/**
 * Functional workbenches — public marketing catalogue only.
 * Do not add internal surfaces (docs, admin, orgmemory, etc.) here.
 */
export const PUBLIC_SOLUTIONS: PublicSolution[] = [
  {
    id: "customer-success",
    slug: "customer-success",
    name: "Account Success",
    navLabel: "Account Success",
    headline: "Walk into every call knowing what changed.",
    description:
      "See each customer's history, open promises and account context together as you prepare for a conversation or renewal.",
    buyerSummary: "Follow each customer from onboarding to renewal, with the full story in view.",
    workspaceAssociations: [
      { host: "account-success.spineworkspace.com", label: "Account Success Workbench", primary: true },
      { host: "technical-account-success.spineworkspace.com", label: "Technical Account Success" },
    ],
  },
  {
    id: "finance",
    slug: "finance",
    name: "Finance & Business Ops",
    navLabel: "Finance & Business Ops",
    headline: "Link financial records to the decisions behind them.",
    description: "Bring invoices, payments, cash and reconciliations together with the information behind each decision.",
    buyerSummary: "Link invoices, payments, cash and reconciliations to the proof behind each decision.",
    workspaceAssociations: [
      { host: "finance.spineworkspace.com", label: "Finance Workbench", primary: true },
      { host: "businessops.spineworkspace.com", label: "Business Ops" },
      { host: "ops.spineworkspace.com", label: "Operations" },
    ],
  },
  {
    id: "sales",
    slug: "sales",
    name: "Sales",
    navLabel: "Sales",
    headline: "Keep every customer promise visible.",
    description: "Keep the customer record and promises made together, from the first call to the handoff.",
    buyerSummary: "Keep every promise made to a customer visible, from first call to handoff.",
    workspaceAssociations: [{ host: "sales.spineworkspace.com", label: "Sales Workbench", primary: true }],
  },
  {
    id: "marketing",
    slug: "marketing",
    name: "Marketing",
    navLabel: "Marketing",
    headline: "Tie campaigns to the goals behind them.",
    description: "Bring campaigns together with audiences, customer feedback and business goals.",
    buyerSummary: "Tie campaigns to audiences, customer feedback and business goals.",
    workspaceAssociations: [{ host: "marketing.spineworkspace.com", label: "Marketing Workbench", primary: true }],
  },
  {
    id: "content",
    slug: "content",
    name: "Content",
    navLabel: "Content",
    headline: "Keep the brief, sources and approvals together.",
    description: "Keep the brief, its sources and approvals with each piece of content.",
    buyerSummary: "Keep the brief, the sources and the approvals with every piece of content.",
    workspaceAssociations: [{ host: "content.spineworkspace.com", label: "Content Workbench", primary: true }],
  },
  {
    id: "customer-support",
    slug: "customer-support",
    name: "Customer Support",
    navLabel: "Customer Support",
    headline: "Solve each case with the customer history in view.",
    description: "See a customer's history and promises alongside the support case.",
    buyerSummary: "Solve each case with the customer's history and promises in view.",
    workspaceAssociations: [
      { host: "support.spineworkspace.com", label: "Support Workbench", primary: true },
      { host: "service.spineworkspace.com", label: "Service Workbench" },
    ],
  },
  {
    id: "product-engineering",
    slug: "product-engineering",
    name: "Product & Engineering",
    navLabel: "Product & Engineering",
    headline: "Link product choices to customer impact.",
    description: "Bring product priorities and delivery choices together with the customer impact behind them.",
    buyerSummary: "Link product priorities and delivery choices to customer impact.",
    workspaceAssociations: [
      { host: "productengineering.spineworkspace.com", label: "Product & Engineering Workbench", primary: true },
    ],
  },
  {
    id: "individual",
    slug: "individual",
    name: "Individual",
    navLabel: "Individual",
    headline: "Keep your own priorities and notes together.",
    description: "Keep personal priorities and notes together, separate from shared work.",
    buyerSummary: "Keep your own priorities and notes together, and separate from shared work.",
    workspaceAssociations: [{ host: "personal.spineworkspace.com", label: "Personal Workbench", primary: true }],
  },
  {
    id: "human-resources",
    slug: "human-resources",
    name: "Human Resources",
    navLabel: "Human Resources",
    headline: "People operations with the records and the context for the decision.",
    description: "Hiring, onboarding, and people programs connected to goals and governance boundaries.",
    buyerSummary: "Coordinate people decisions with relevant context.",
    workspaceAssociations: [{ host: "humanresources.spineworkspace.com", label: "HR Workbench", primary: true }],
  },
  {
    id: "legal",
    slug: "legal",
    name: "Legal",
    navLabel: "Legal",
    headline: "Legal work with evidence and authority.",
    description: "Contracts, reviews, and obligations linked to customers, deals, and approved decisions.",
    buyerSummary: "Review obligations with the records behind them.",
    workspaceAssociations: [{ host: "legal.spineworkspace.com", label: "Legal Workbench", primary: true }],
  },
  {
    id: "founders",
    slug: "founders",
    name: "Founders & CXOs",
    navLabel: "Founders & CXOs",
    headline: "See goals, KPIs, decisions, and execution together.",
    description: "Executive visibility, decision traceability, and organizational memory.",
    buyerSummary: "See goals, decisions, and execution in one picture.",
    workspaceAssociations: [{ host: "founderops.spineworkspace.com", label: "Founder Ops Workbench", primary: true }],
  },
  {
    id: "memoryandknowledge",
    slug: "memoryandknowledge",
    name: "Memory & Knowledge",
    navLabel: "Memory & Knowledge",
    headline: "Organizational memory that compounds.",
    description: "Knowledge, portfolio context, and durable business memory—governed and evidence-linked.",
    buyerSummary: "Keep organizational memory connected to its evidence.",
    workspaceAssociations: [
      { host: "orgmemory.spineworkspace.com", label: "Organizational Memory", primary: true },
      { host: "portfolio.spineworkspace.com", label: "Portfolio Context" },
    ],
  },
];

/**
 * Platform / entry surfaces — not buyer-facing functional solutions.
 * Linked from Product, Platform, Developers, or activation flows.
 */
export const PLATFORM_SURFACES: PlatformSurface[] = [
  {
    id: "auth",
    host: "auth.spineworkspace.com",
    label: "Authentication",
    marketingPath: "/contact?intent=demo",
    description: "Entry surface for sign-in and identity—not a solution catalogue item.",
  },
  {
    id: "onboarding",
    host: "onboarding.spineworkspace.com",
    label: "Onboarding",
    marketingPath: "/contact?intent=demo",
    description: "Activation and guided setup surface.",
  },
  {
    id: "connector",
    host: "connector.spineworkspace.com",
    label: "Connectors",
    marketingPath: "/platform/integrations",
    description: "Integration and connector management.",
  },
  {
    id: "platform",
    host: "platform.spineworkspace.com",
    label: "Platform",
    marketingPath: "/platform",
    description: "Platform hub and architecture overview.",
  },
  {
    id: "mcp",
    host: "mcp.spineworkspace.com",
    label: "Connections",
    marketingPath: "/developers",
    description: "The tools already open for a developer.",
  },
  {
    id: "marketplace",
    host: "marketplace.spineworkspace.com",
    label: "Marketplace",
    marketingPath: "/platform",
    description: "Ecosystem marketplace and capabilities.",
  },
];

/** Internal projections — link when appropriate; never public solution catalogue entries */
export const INTERNAL_SURFACES: InternalSurface[] = [
  { host: "docs.spineworkspace.com", label: "Docs", note: "Link from header/footer Docs; not a solution page." },
  { host: "brandstore.spineworkspace.com", label: "Brand Store", note: "Internal only." },
  { host: "changelog.spineworkspace.com", label: "Changelog", note: "Internal/product updates." },
  { host: "blog.spineworkspace.com", label: "Blog", note: "Marketing blog stays on spineinnovtech.spineworkspace.com/blog." },
  { host: "admin.spineworkspace.com", label: "Admin", note: "Control surface; not buyer-facing." },
];

/**
 * Public marketing host aliases → solution slug.
 * Used when a subdomain should render or deep-link to a `/solutions/*` page before auth.
 */
export const MARKETING_LANDING_HOSTS: Record<string, string> = (() => {
  const map: Record<string, string> = {};
  for (const solution of PUBLIC_SOLUTIONS) {
    for (const ws of solution.workspaceAssociations) {
      const host = canonicalHost(ws.host);
      map[host] = solution.slug;
    }
  }
  return map;
})();

export function getPublicSolutionBySlug(slug: string): PublicSolution | undefined {
  return PUBLIC_SOLUTIONS.find((s) => s.slug === slug);
}

export function getPublicSolutionByHost(host: string): PublicSolution | undefined {
  const slug = MARKETING_LANDING_HOSTS[canonicalHost(host)];
  return slug ? getPublicSolutionBySlug(slug) : undefined;
}

export function getPrimaryWorkspaceHost(solution: PublicSolution): WorkspaceHost {
  return (
    solution.workspaceAssociations.find((w) => w.primary) ?? solution.workspaceAssociations[0]
  );
}

export function marketingPathForSolution(slug: string): string {
  return `/solutions/${slug}`;
}
