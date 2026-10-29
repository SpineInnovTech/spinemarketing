import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { FinalCTA } from "@/components/final-cta"
import { AccountSuccessContent } from "./content"
import { BreadcrumbJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Account Success — One Customer, One Record | Spine InnovTech",
  description:
    "Detect churn signals across 4+ tools before it's too late. Cross-tool entity matching, confidence scoring, human-approved merges. One customer, one record.",
  alternates: { canonical: "/account-success" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Account Success — One Customer, One Record | Spine InnovTech",
    description:
      "Detect churn signals across 4+ tools before it's too late. Cross-tool entity matching with confidence scoring.",
    images: [{ url: "/images/campaign/Banner-AccountSuccess-A.jpg", width: 1584, height: 396, alt: "SpineWorkspace Account Success" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Account Success — One Customer, One Record | Spine InnovTech",
    description: "Detect churn signals across 4+ tools before it's too late. Cross-tool entity matching with confidence scoring.",
    images: ["/images/campaign/Banner-AccountSuccess-A.jpg"],
  },
}

export default function AccountSuccessPage() {
  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Account Success", url: absoluteUrl("/account-success") },
      ]} />
      <Header />
      <main id="main">
        <AccountSuccessContent />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  )
}
