import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FinalCTA } from "@/components/final-cta"
import { IntegrationsContent } from "./content"
import { BreadcrumbJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Work across your tools | Spine InnovTech",
  description:
    "See how SpineWorkspace can bring authorized information from different tools into one picture while each source keeps its records.",
  alternates: { canonical: "/integrations" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Work across your tools | Spine InnovTech",
    description: "Bring authorized information from different tools into one picture. Each source keeps its records and permissions.",
    images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "SpineWorkspace Integrations" }],
  },
}

export default function IntegrationsPage() {
  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Integrations", url: absoluteUrl("/integrations") },
      ]} />
      <Header />
      <main id="main">
        <IntegrationsContent />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
