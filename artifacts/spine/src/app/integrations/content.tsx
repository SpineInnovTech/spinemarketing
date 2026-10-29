import { PageHero } from "@/components/marketing/page-hero";
import { EnterpriseButton } from "@/components/marketing/enterprise";
import { DOCS_URL } from "@/lib/navigation";

const sourceCategories = [
  {
    title: "Customer and support records",
    description: "Customer history, open cases, commitments and the context behind an escalation.",
  },
  {
    title: "Finance and billing",
    description: "Invoices, payments, reconciliations and the evidence behind a finance decision.",
  },
  {
    title: "Project and delivery work",
    description: "Plans, tasks, dependencies, issues and delivery history from the work itself.",
  },
  {
    title: "Messages and documents",
    description: "Relevant conversations, meeting notes, contracts and working documents.",
  },
];

export function IntegrationsContent() {
  return (
    <>
      <PageHero
        badge="Connections"
        headline="The work between your apps."
        subhead="Bring authorized information from different tools into one picture. Each source keeps its own records and permissions."
        primaryCta={{ label: "Ask about a connection", href: "/contact?intent=demo" }}
        secondaryCta={{ label: "Read the docs", href: DOCS_URL }}
      />

      <section className="border-y border-[#D6E8F8] bg-[#F0F8FF] py-16 sm:py-20">
        <div className="mx-auto max-w-6xl px-5 sm:px-8">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#2461BC]">One connected picture</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-.04em] text-[#082B5E] sm:text-4xl">
              Your tools keep the original records.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-7 text-[#4E607A]">
              SpineWorkspace brings relevant information together so a team can understand a situation, check the evidence and decide what to do next. Which sources are available depends on the connection and its setup.
            </p>
          </div>
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {sourceCategories.map(({ title, description }, index) => (
              <article
                key={title}
                className="rounded-2xl border border-[#D6E8F8] bg-white p-5 shadow-[0_8px_24px_rgba(8,43,94,0.04)] sm:p-6"
                style={{ animationDelay: `${index * 80}ms` }}
              >
                <p className="text-xs font-mono text-[#5180A9]">0{index + 1}</p>
                <h3 className="mt-4 text-lg font-semibold tracking-[-.025em] text-[#082B5E]">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-[#4E607A]">{description}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 sm:py-20">
        <div className="mx-auto grid max-w-6xl gap-10 px-5 sm:px-8 lg:grid-cols-[.8fr_1.2fr] lg:gap-20">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#2461BC]">Example, not live data</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-.04em] text-[#082B5E]">
              A customer question, with its context.
            </h2>
          </div>
          <div className="rounded-2xl border border-[#D6E8F8] bg-white p-6 shadow-[0_16px_40px_rgba(8,43,94,0.06)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[.16em] text-[#5180A9]">Illustrative workflow</p>
            <ol className="mt-6 space-y-5">
              {[
                ["Gather", "A customer message, a support case and an account note are brought into view."],
                ["Understand", "The team reviews the source information and what has already been promised."],
                ["Decide", "Spine Twin can prepare a suggested next step. A person reviews it."],
              ].map(([title, description], index) => (
                <li key={title} className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[#EAF5FC] font-mono text-xs text-[#1767A8]">{index + 1}</span>
                  <div>
                    <h3 className="font-semibold text-[#082B5E]">{title}</h3>
                    <p className="mt-1 text-sm leading-6 text-[#4E607A]">{description}</p>
                  </div>
                </li>
              ))}
            </ol>
            <p className="mt-6 border-t border-[#D6E8F8] pt-4 text-xs leading-5 text-[#637B94]">
              Example only. Available connections and permissions are confirmed for each setup.
            </p>
          </div>
        </div>
      </section>

      <section className="bg-[#082B5E] px-5 py-16 text-white sm:px-8 sm:py-20">
        <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-8 md:flex-row md:items-center">
          <div className="max-w-2xl">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#B8D8F3]">Start with a real workflow</p>
            <h2 className="mt-4 font-display text-3xl font-semibold leading-tight tracking-[-.04em] sm:text-4xl">
              Confirm the fit before you connect.
            </h2>
            <p className="mt-4 text-sm leading-6 text-[#D0E3F4]">
              Tell us which systems and permissions matter. We can discuss the current fit and what would need to be checked.
            </p>
          </div>
          <EnterpriseButton href="/contact?intent=demo">Ask about your setup</EnterpriseButton>
        </div>
      </section>
    </>
  );
}
