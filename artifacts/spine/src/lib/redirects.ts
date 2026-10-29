/** Mirrors public/_redirects (Cloudflare asset redirects, 301). */
export const INTERNAL_REDIRECTS: Record<string, string> = {
  "/platform/the-adaptive-spine": "/platform/spine-fabric",
  "/ai": "/twin",
  "/why": "/about",
  "/spineworkspace": "/product",
  "/product/how-it-works": "/platform/how-it-works",
}

const AUTH_SITE_ORIGIN = "https://auth.spineworkspace.com"
const APP_SITE_ORIGIN = "https://app.spineworkspace.com"
const PRODUCT_SITE_ORIGIN = "https://spineworkspace.com"

/**
 * Mirrors worker/index.ts product-boundary redirects (prod only): /pricing
 * (308) to product pricing; /login, /signup, /workspace, /onboarding (302)
 * to the SpineWorkspace product. Query strings are preserved.
 */
export function externalRedirectFor(pathname: string, search: string): string | null {
  const normalized = pathname.replace(/\/+$/, "") || "/"
  let target: URL | null = null
  if (normalized === "/pricing") target = new URL("/pricing", PRODUCT_SITE_ORIGIN)
  else if (normalized === "/login" || normalized === "/signup") target = new URL(normalized, AUTH_SITE_ORIGIN)
  else if (normalized === "/workspace") target = new URL("/", APP_SITE_ORIGIN)
  else if (normalized === "/onboarding") target = new URL("/get-started", PRODUCT_SITE_ORIGIN)
  if (!target) return null
  target.search = search
  return target.toString()
}
