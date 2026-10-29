/**
 * Public site origin for canonical URLs, sitemap, robots, and structured data.
 * Set at build time via NEXT_PUBLIC_SITE_URL or PUBLIC_SITE_URL.
 */
const DEFAULT_PRODUCTION_ORIGIN = "https://spineinnovtech.com";

function readConfiguredOrigin(): string {
  const raw =
    (import.meta.env.VITE_SITE_URL as string | undefined)?.trim() ||
    (import.meta.env.VITE_PUBLIC_SITE_URL as string | undefined)?.trim() ||
    DEFAULT_PRODUCTION_ORIGIN;
  return raw.replace(/\/+$/, "");
}

export const publicSiteUrl = readConfiguredOrigin();

export function absoluteUrl(path: string): string {
  if (!path || path === "/") return publicSiteUrl;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  return `${publicSiteUrl}${normalized}`;
}
