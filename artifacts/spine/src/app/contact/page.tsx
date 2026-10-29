import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url"
import { Header } from "@/components/header"
import { Footer } from "@/components/footer"
import { ContactContent } from "./content"
import { ContactOnboardingGather } from "./sticky-sections"
import { BreadcrumbJsonLd } from "@/components/structured-data"

export const metadata: Metadata = {
  title: "Contact | Spine InnovTech",
  description:
    "Contact Spine InnovTech about the company, our technology, partnerships, research or careers. Product questions go to the SpineWorkspace team.",
  alternates: { canonical: "/contact" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Contact | Spine InnovTech",
    description: "Contact Spine InnovTech about the company, technology, partnerships, research or careers.",
    images: [{ url: "/og-share-2026-10.png", width: 1200, height: 630, alt: "SpineWorkspace" }],
  },
}

export default function ContactPage() {
  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd items={[
        { name: "Home", url: absoluteUrl("/") },
        { name: "Contact", url: absoluteUrl("/contact") },
      ]} />
      <Header />
      <main id="main">
        <ContactContent defaultIntent="contact" />
        <ContactOnboardingGather />
      </main>
      <Footer />
    </div>
  )
}
