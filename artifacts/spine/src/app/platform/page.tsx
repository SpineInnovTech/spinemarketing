import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FinalCTA } from "@/components/final-cta"
import { PlatformHubIntro } from "./hub"
import { PlatformFAQ } from "./faq"
import { PlatformStickyScroll } from "./sticky-sections"
import { PlatformCorporateSections } from "./corporate-sections"
import { TechnologyDetailLinks } from "./technology-detail-links"
import { BreadcrumbJsonLd, SoftwareApplicationJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Technology | Spine InnovTech",
  description:
    "See how SpineWorkspace works: Fabric, Workbench, Twin, and approved action that bring your tools together for people and AI.",
  alternates: { canonical: "/platform" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Technology | Spine InnovTech",
    description: "Shared information, work built around your role, AI that helps, and actions people approve — all in one connected product.",
    images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "SpineWorkspace Platform" }],
  },
}

export default function PlatformPage() {
  return (
    <div className="min-h-screen bg-white">
      <SoftwareApplicationJsonLd />
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Platform", url: absoluteUrl("/platform") },
      ]} />
      <Header />
      <main id="main">
        <PlatformHubIntro />
        <PlatformStickyScroll />
        <PlatformCorporateSections />
        <TechnologyDetailLinks />
        <PlatformFAQ />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
