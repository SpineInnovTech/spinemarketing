import Link from "next/link";
import { ArrowRight, ArrowUpRight } from "lucide-react";
import type { PublicSolution } from "@/lib/solution-taxonomy";
import { productSiteUrl } from "@/lib/workspace-entry";

// Homepage CTA recipe (lib/page-templates/corporate-home-t1.tsx).
const primaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-[#006FE8] px-6 text-[14px] font-semibold text-white shadow-[0_6px_18px_rgba(0,111,232,0.28)] transition-all hover:bg-[#0055B8] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FE8]";
const secondaryButton =
  "inline-flex min-h-12 items-center justify-center gap-2 rounded-xl border border-[#CBE5FA] bg-white px-5 text-[14px] font-semibold text-[#082B5E] shadow-2xs hover:bg-[#F0F8FF] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#006FE8]";

export function WorkspaceProjectionCta({
  solution,
  className = "",
}: {
  solution: PublicSolution;
  className?: string;
}) {
  const productSiteHref = productSiteUrl(`/solutions/${solution.slug}`);

  return (
    <section className={`border-t border-[#D6E8F8] bg-[#F0F8FF] px-5 py-16 sm:px-8 ${className}`}>
      <div className="mx-auto grid max-w-[1120px] items-center gap-9 lg:grid-cols-[1.3fr_.7fr]">
        <div>
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#0055B8]">SpineWorkspace for your team</p>
          <h2 className="mt-5 max-w-[700px] text-[length:min(clamp(2rem,3.6vw,3.5rem),var(--marketing-heading-size))] font-semibold leading-[1.14] tracking-[-.05em] text-[#082B5E]">
            See {solution.name} work in the same shared workspace.
          </h2>
          <p className="mt-6 max-w-[730px] text-[16px] leading-[1.85] text-[#4E607A]">
            {solution.buyerSummary} This page describes a common way of working. It is not a promise that a particular tool connection or separate site is already switched on for you. We confirm product access and supported tools with you.
          </p>
        </div>
        <div className="flex flex-col gap-3">
          <a href={productSiteHref} className={primaryButton}>
            See this on the product site <ArrowUpRight className="h-4 w-4" aria-hidden />
          </a>
          <Link href="/product" className={secondaryButton}>
            Product overview <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
          <Link href="/contact?intent=demo" className={secondaryButton}>
            Talk to us about this <ArrowRight className="h-4 w-4" aria-hidden />
          </Link>
        </div>
      </div>
    </section>
  );
}
