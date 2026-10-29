import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FinalCTA } from "@/components/final-cta"
import { SolutionsContent } from "./content"
import { BreadcrumbJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Solutions by Team & Industry | Spine InnovTech",
  description:
    "Explore SpineWorkspace features and workflows for sales, customer success, finance, operations and industry work. Evaluation lives on spineworkspace.com.",
  alternates: { canonical: "/solutions" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Solutions by Team & Industry | Spine InnovTech",
    description: "Explore domain-specific features, connected context, and governed workflows by team and industry.",
    images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "SpineWorkspace Solutions" }],
  },
}

export default function SolutionsPage() {
  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Solutions", url: absoluteUrl("/solutions") },
      ]} />
      <Header />
      <main id="main">
        <SolutionsContent />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
