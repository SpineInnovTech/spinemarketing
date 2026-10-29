import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FinalCTA } from "@/components/final-cta"
import { ProfessionalServicesContent } from "./content"
import { BreadcrumbJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Professional Services | Spine InnovTech",
  description:
    "Engagements, deliverables, billing, relationships — the full account view that professional service teams need.",
  alternates: { canonical: "/solutions/professional-services" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Professional Services | Spine InnovTech",
    description: "Engagements, deliverables, billing, relationships — the full account view that professional service teams need.",
    images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "SpineWorkspace" }],
  },
}

export default function ProfessionalServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Solutions", url: absoluteUrl("/solutions") },
        { name: "Professional Services", url: absoluteUrl("/solutions/professional-services") },
      ]} />
      <Header />
      <main id="main">
        <ProfessionalServicesContent />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
