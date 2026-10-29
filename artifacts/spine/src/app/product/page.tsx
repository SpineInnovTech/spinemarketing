import type { Metadata } from "@/lib/next-compat/metadata";
import { Header } from "@/components/header";
import { Footer } from "@/components/footer";
import { SpineWorkspaceDetails } from "@/components/marketing/spine-workspace-details";
export const metadata: Metadata = {
  title: "SpineWorkspace Product Overview | Spine InnovTech",
  description:
    "Learn how SpineWorkspace brings work and context from different apps together, while your tools keep the original records.",
  alternates: { canonical: "/product" },
};

export default function ProductPage() {
  return (
    <div className="min-h-screen bg-[#FFFFFF]">
      <Header />
      <main id="main" className="pt-16">
        <SpineWorkspaceDetails />
      </main>
      <Footer />
    </div>
  );
}
