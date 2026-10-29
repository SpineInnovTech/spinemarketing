import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl, publicSiteUrl } from "@/lib/site-url";

function corporateTitle(title: string): string {
  const normalized = title
    .replace(/\s*\|\s*SpineWorkspace\s*$/, "")
    .trim();
  return normalized.includes("Spine InnovTech")
    ? normalized
    : `${normalized} | Spine InnovTech`;
}

export function createPageMetadata({
  title,
  description,
  path,
}: {
  title: string;
  description: string;
  path: string;
}): Metadata {
  const fullTitle = corporateTitle(title);
  return {
    title: { absolute: fullTitle },
    description,
    alternates: { canonical: path },
    openGraph: {
      title: fullTitle,
      description,
      siteName: "Spine InnovTech",
      type: "website",
      images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "Spine InnovTech" }],
    },
  };
}

export function breadcrumb(path: string, name: string, parents: { name: string; path: string }[] = []) {
  return [
    { name: "Home", url: publicSiteUrl },
    ...parents.map((p) => ({ name: p.name, url: absoluteUrl(p.path) })),
    { name, url: absoluteUrl(path) },
  ];
}
