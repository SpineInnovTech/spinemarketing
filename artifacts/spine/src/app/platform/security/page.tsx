import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { PlatformSecurityContent } from "./content"
import { BreadcrumbJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Platform Security Architecture | Spine InnovTech",
  description: "Security architecture principles for SpineWorkspace. Review actual identity, encryption, access-control and audit evidence for each deployment.",
  alternates: { canonical: "/platform/security" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Platform Security Architecture | Spine InnovTech",
    description: "Security architecture principles for SpineWorkspace. Review actual identity, encryption, access-control and audit evidence for each deployment.",
    images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "Spine InnovTech" }],
  },
}

export default function PlatformSecurityPage() {
  return (
    <>
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Platform", url: absoluteUrl("/platform") },
        { name: "Security", url: absoluteUrl("/platform/security") },
      ]} />
      <PlatformSecurityContent />
    </>
  )
}
