import { WORKBENCH_SOURCE_DOMAINS } from "@/lib/workbench-source-views";
import { TOTAL_CONNECTORS } from "@/lib/integration-logos";

/**
 * The Workbench domains the public view explorer offers: customer-facing
 * operational domains only (internal and retired aliases are left out).
 * Shared by the explorer and by every count shown on the site, so a number
 * on a page always matches what the explorer actually lists.
 */
export const PUBLIC_WORKBENCH_DOMAINS = WORKBENCH_SOURCE_DOMAINS.filter(
  (item) =>
    item.audience !== "internal" &&
    item.id !== "brandstore" &&
    item.id !== "ops" &&
    item.id !== "founder" &&
    item.id !== "product"
);

/** Domains listed in the view explorer's domain selector. */
export const PUBLIC_WORKBENCH_DOMAIN_COUNT = PUBLIC_WORKBENCH_DOMAINS.length;

/** Views listed across those domains in the explorer's view catalog. */
export const PUBLIC_WORKBENCH_VIEW_COUNT = PUBLIC_WORKBENCH_DOMAINS.reduce(
  (total, domain) => total + domain.views.length,
  0
);

/** Counts derived from the data the site ships, labelled for what they count. */
export const WORKBENCH_CATALOG_STATS = [
  { value: PUBLIC_WORKBENCH_DOMAIN_COUNT, label: "Workbench domains in the view explorer" },
  { value: PUBLIC_WORKBENCH_VIEW_COUNT, label: "Workbench views in the view catalog" },
  { value: TOTAL_CONNECTORS, label: "Tools in the integration catalog" },
];
