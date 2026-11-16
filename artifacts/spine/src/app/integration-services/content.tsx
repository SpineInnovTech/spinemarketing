import Link from "@/lib/next-compat/link";
import { ArrowRight, LifeBuoy, Search, Workflow } from "lucide-react";
import { PageHero } from "@/components/marketing/page-hero";

const serviceOffers = [
  {
    icon: Search,
    title: "Integration diagnosis and repair",
    body: "Find where a handoff breaks or records stop matching. We map the workflow, identify what needs attention and agree the repair scope before work begins.",
  },
  {
    icon: Workflow,
    title: "Workflow integration",
    body: "Connect applications around one defined process. Map the fields, agree which system is the source, then test the normal path and what happens when something fails.",
  },
  {
    icon: LifeBuoy,
    title: "Managed integration support",
    body: "For ongoing help, agree which flows are covered, how issues are raised, response expectations and what changes are included.",
  },
];

const scopingQuestions = [
  "Which applications are involved?",
  "Where does the handoff fail or lose context?",
  "Where should the result appear?",
  "Who owns the next step, and what should they be able to do?",
];

export function IntegrationServicesContent() {
  return (
    <>
      <PageHero
        tone="ice"
        badge="Spine InnovTech · Integration Services"
        headline="Connect the applications your team already uses."
        subhead="As a scoped, paid service, we map, configure, test and hand over custom integrations for the workflows your team needs. Your team can work in its existing tools—adopting Spine Workspace is optional."
        primaryCta={{
          label: "Discuss an integration",
          href: "/contact?topic=integration",
        }}
        secondaryCta={{
          label: "See SpineWorkspace",
          href: "/spineworkspace",
        }}
      />

      <section
        aria-labelledby="integration-offers-title"
        className="border-t border-[#D6E8F8] bg-white px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto max-w-[1220px]">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#2461BC]">
            Start with the work
          </p>
          <h2
            id="integration-offers-title"
            className="mt-4 max-w-3xl font-display text-[length:min(clamp(2rem,4vw,3.5rem),var(--marketing-heading-size))] font-semibold leading-[1.12] tracking-[-.045em] text-[#082B5E]"
          >
            One clear handoff. A practical scope.
          </h2>
          <p className="mt-5 max-w-3xl text-[16px] leading-[1.85] text-[#4E607A]">
            Begin with the process, not a connector list. We agree where information
            comes from, where it needs to go, and how the team will know the handoff
            worked.
          </p>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {serviceOffers.map(({ icon: Icon, title, body }) => (
              <article
                key={title}
                className="flex h-full flex-col rounded-2xl border border-[#D6E8F8] bg-[#F8FBFF] p-6 sm:p-7"
              >
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5FC] text-[#006FE8]">
                  <Icon className="h-5 w-5" aria-hidden />
                </span>
                <h3 className="mt-5 text-lg font-semibold tracking-[-.03em] text-[#082B5E]">
                  {title}
                </h3>
                <p className="mt-3 flex-1 text-sm leading-[1.8] text-[#4E607A]">
                  {body}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="integration-fit-title"
        className="bg-[#F0F8FF] px-5 py-20 sm:px-8 lg:py-28"
      >
        <div className="mx-auto grid max-w-[1220px] gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#2461BC]">
              Keep your current tools
            </p>
            <h2
              id="integration-fit-title"
              className="mt-4 font-display text-[length:min(clamp(2rem,4vw,3.5rem),var(--marketing-heading-size))] font-semibold leading-[1.12] tracking-[-.045em] text-[#082B5E]"
            >
              Put the result where your team works.
            </h2>
            <p className="mt-5 text-[16px] leading-[1.85] text-[#4E607A]">
              A sales-to-onboarding handoff is one example: give the next owner the
              commitments and source links they need in the application they already
              use. The exact destination and actions depend on your tools, access and
              workflow.
            </p>
            <p className="mt-4 text-sm font-medium text-[#526479]">
              Spine Workspace is available when a shared account view is useful, but
              it is not required for a standalone integration.
            </p>
          </div>
          <div className="rounded-2xl border border-[#D6E8F8] bg-white p-6 shadow-[0_12px_32px_rgba(8,43,94,0.05)] sm:p-8">
            <p className="text-xs font-semibold uppercase tracking-[.18em] text-[#2461BC]">
              A useful first conversation
            </p>
            <h3 className="mt-3 text-xl font-semibold tracking-[-.03em] text-[#082B5E]">
              Where should the result appear?
            </h3>
            <ul className="mt-5 space-y-3">
              {scopingQuestions.map((question) => (
                <li
                  key={question}
                  className="flex gap-3 border-t border-[#E5EEF7] pt-3 text-sm leading-[1.7] text-[#4E607A]"
                >
                  <span
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#006FE8]"
                    aria-hidden
                  />
                  {question}
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-[1.75] text-[#526479]">
              We check tool access, available actions, data quality and support needs
              before agreeing the scope and commercial terms.
            </p>
            <Link
              href="/contact?topic=integration"
              className="mt-6 inline-flex min-h-11 items-center gap-2 rounded-lg bg-[#006FE8] px-5 text-sm font-semibold text-white transition hover:bg-[#0055B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]"
            >
              Discuss an integration <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
          </div>
        </div>
      </section>

      <section
        aria-labelledby="integration-platform-fit-title"
        className="border-t border-[#D6E8F8] bg-white px-5 py-20 sm:px-8 lg:py-24"
      >
        <div className="mx-auto max-w-[900px] text-center">
          <p className="text-xs font-semibold uppercase tracking-[.2em] text-[#2461BC]">
            Add only what helps
          </p>
          <h2
            id="integration-platform-fit-title"
            className="mt-4 font-display text-[length:min(clamp(2rem,4vw,3.3rem),var(--marketing-heading-size))] font-semibold leading-[1.12] tracking-[-.045em] text-[#082B5E]"
          >
            Integration first. Shared context when it is useful.
          </h2>
          <p className="mx-auto mt-5 max-w-3xl text-[16px] leading-[1.85] text-[#4E607A]">
            A connection may be all your workflow needs. If people also need a
            source-linked account view, approvals or a clearer handoff across tools,
            we can discuss whether Spine Intelligence Platform or SpineWorkspace
            fits.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Link
              href="/platform"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#CBE5FA] bg-white px-5 text-sm font-semibold text-[#082B5E] hover:bg-[#F0F8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]"
            >
              Explore the platform <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>
            <a
              href="https://spineworkspace.com"
              className="inline-flex min-h-11 items-center gap-2 rounded-lg border border-[#CBE5FA] bg-white px-5 text-sm font-semibold text-[#082B5E] hover:bg-[#F0F8FF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]"
            >
              Visit SpineWorkspace <ArrowRight className="h-4 w-4" aria-hidden />
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
