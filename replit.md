# Spine InnovTech

Corporate marketing site for Spine InnovTech and its governed business-context platform. Preserve the imported site's copy, visual design, routes, and product-site boundaries.

## Run & Operate

- Start the managed workflow `artifacts/spine: web` to run the website. Its port and base path are supplied by Replit.
- `pnpm run typecheck` — full typecheck across all packages
- `pnpm --filter @workspace/spine run typecheck` — frontend typecheck
- `pnpm --filter @workspace/spine test` — browser regression checks against the running workflow; uses system Chromium (or `CHROMIUM_PATH`)
- `pnpm --filter @workspace/api-spec run codegen` — regenerate API hooks and Zod schemas from the OpenAPI spec
- `pnpm --filter @workspace/db run push` — push DB schema changes (dev only)
- The imported marketing site does not require a database or authentication backend. The shared API/database packages are workspace scaffolding, not a replacement for the existing product.

## Stack

- pnpm workspaces, Node.js 24, TypeScript 5.9
- Website: React + Vite, Tailwind CSS v4
- Shared scaffolding: Express, PostgreSQL/Drizzle, Orval

## Where things live

- `artifacts/spine/` — migrated website
- `.migration-backup/` — original imported source, retained as reference
- `artifacts/api-server/`, `lib/` — shared workspace scaffolding

## Architecture decisions

- This is a corporate marketing website, not the live SpineWorkspace product. Keep sign-in and commercial flows linked to their existing product/auth domains.
- Port existing components rather than redesigning or rewriting content.
- Never include private CMS read tokens in client bundles. Preserve the original local article fallback when CMS configuration is absent.
- Existing source-host deployment scripts are reference material only; use Replit's publishing flow for this workspace. Publishing or changing production requires explicit human approval.

## Product

Corporate and product information, solutions by role and industry, insights/articles, company resources, contact inquiries, and links to the separate SpineWorkspace product.

## User preferences

Only port the existing app during the migration; do not build additional mobile, slides, or video artifacts as part of it.

## Gotchas

- Do not run a root-level `pnpm dev`; start the artifact's managed workflow.
- Original contact behavior prepares an email draft if no contact service is configured. Do not claim a message was sent in that state.
- The original import's brand is **Spine InnovTech** and product is **SpineWorkspace**.
- Optional public settings: `VITE_CONTACT_FORM_ACTION` for external contact delivery; `VITE_SANITY_PROJECT_ID`, `VITE_SANITY_DATASET`, `VITE_SANITY_API_VERSION` for public CMS reads; `VITE_SITE_URL` for a canonical origin override. The unconfigured CMS retains original built-in articles.
- Vite renders page-specific metadata in the browser. Social crawlers that do not execute JavaScript see the shared HTML metadata, unlike the original static Next export.
- Production product-boundary redirects run in the browser on static hosting; Vite preview also returns the original HTTP redirect statuses. Development preserves the original `next dev` preview screens.

## Pointers

- See the `pnpm-workspace` skill for workspace structure, TypeScript setup, and package details
