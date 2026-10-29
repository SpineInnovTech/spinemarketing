import type React from "react"
import type { Metadata } from "@/lib/next-compat/metadata"
// Inter (body) and Plus Jakarta Sans (hero display) are self-hosted via
// @fontsource and wired to --font-inter / --font-jakarta in globals.css,
// matching the original next/font setup (no runtime Google call).
import "@fontsource-variable/inter"
import "@fontsource/plus-jakarta-sans/600.css"
import "@fontsource/plus-jakarta-sans/700.css"
import "@fontsource/plus-jakarta-sans/800.css"
import "./globals.css"

import { FirebaseAnalytics } from "@/components/firebase-analytics"
import { absoluteUrl, publicSiteUrl } from "@/lib/site-url"

export const metadata: Metadata = {
  metadataBase: new URL(publicSiteUrl),
  alternates: {
    types: { "application/rss+xml": "/rss.xml" },
  },
  title: {
    default: "Spine InnovTech — Governed Business Context for Humans and AI",
    template: "%s",
  },
  description:
    "We build the governed foundation for shared business context. Your tools keep the record. Your people keep the authority.",
  icons: {
    icon: [{ url: "/icon.svg", type: "image/svg+xml" }],
    apple: "/icon.svg",
  },
  openGraph: {
    title: "Your business tools. Your business context. Your decisions. AI acts with your approval.",
    description:
      "Spine InnovTech connects your tools, people, and AI through shared business context, with people in control.",
    siteName: "Spine InnovTech",
    type: "website",
    images: [
      {
        url: "/og-share-2026-10.png",
        width: 1200,
        height: 630,
        alt: "Spine InnovTech — Your business tools. Your business context. Your decisions. AI acts with your approval.",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    images: ["/og-share-2026-10.png"],
  },
}

const organizationJsonLd = JSON.stringify({
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "Spine InnovTech",
  legalName: "Spine InnovTech Private Limited",
  description: "Spine InnovTech connects your tools, people, and AI through shared business context—so teams can move from insight to action, with people in control.",
  url: publicSiteUrl,
  logo: absoluteUrl("/icon.svg"),
  sameAs: [],
  contactPoint: [
    {
      "@type": "ContactPoint",
      email: "connect@spineworkspace.com",
      contactType: "sales",
    },
  ],
})

/** <html>/<body> attributes and classes live in index.html. */
export function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: organizationJsonLd }} />
      {children}
      <FirebaseAnalytics />
    </>
  )
}
