import type { Metadata } from "@/lib/next-compat/metadata";
import { absoluteUrl } from "@/lib/site-url";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { FinalCTA } from "@/components/final-cta";
import { BreadcrumbJsonLd } from "@/components/structured-data";
import { IntegrationServicesContent } from "./content";

const description =
  "Custom application integration services from Spine InnovTech. Scope, connect, test and support workflows in the tools your team already uses.";

export const metadata: Metadata = {
  title: "Integration Services | Spine InnovTech",
  description,
  alternates: { canonical: "/integration-services" },
  openGraph: {
    siteName: "Spine InnovTech",
    title: "Integration Services | Spine InnovTech",
    description,
    images: [
      {
        url: "/og-share-2026-10.png",
        width: 1200,
        height: 630,
        alt: "Spine InnovTech integration services",
      },
    ],
  },
};

export default function IntegrationServicesPage() {
  return (
    <div className="min-h-screen bg-white">
      <BreadcrumbJsonLd
        items={[
          { name: "Home", url: absoluteUrl("/") },
          { name: "Integration Services", url: absoluteUrl("/integration-services") },
        ]}
      />
      <Header />
      <main id="main">
        <IntegrationServicesContent />
        <FinalCTA />
      </main>
      <Footer />
    </div>
  );
}
