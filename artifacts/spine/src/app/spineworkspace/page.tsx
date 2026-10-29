import type { Metadata } from "@/lib/next-compat/metadata";
import { redirect } from "@/lib/next-compat/navigation";

export const metadata: Metadata = {
  title: "SpineWorkspace | Spine InnovTech",
  description: "Redirecting to SpineWorkspace product overview.",
  alternates: { canonical: "/product" },
};

/** Retain the old product entry point as an alias for the local details page. */
export default function SpineWorkspaceProductRedirect() {
  redirect("/product");
}
