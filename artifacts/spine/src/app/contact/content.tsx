
import React, { Suspense, useMemo } from "react";
import { motion } from "framer-motion";
import Link from "@/lib/next-compat/link";
import { useSearchParams } from "@/lib/next-compat/navigation";
import { LeadForm, type LeadIntent } from "@/components/lead-form";
import { FAQSection } from "@/components/faq-section";
import { PageHero } from "@/components/marketing/page-hero";
import { Mail, MapPin, MessageSquare, ArrowRight } from "lucide-react";

const fade = (delay = 0) => ({
  initial: { opacity: 0, y: 20 } as const,
  whileInView: { opacity: 1, y: 0 } as const,
  viewport: { once: true, margin: "-80px" },
  transition: { type: "spring" as const, damping: 18, stiffness: 70, delay },
});

const contactFAQs = [
  {
    question: "Where do I get SpineWorkspace pricing?",
    answer: (
      <span>
        Product evaluation, availability, commercial discussions and getting
        started are handled on the product website. Visit{" "}
        <a
          href="https://spineworkspace.com/pricing"
          className="text-[#0176D3] underline underline-offset-2 hover:text-[#0B5CAB]"
          target="_blank"
          rel="noopener noreferrer"
        >
          spineworkspace.com/pricing
        </a>
        . This corporate site covers the company, technology approach, partnerships, research and careers.
      </span>
    ),
  },
  {
    question: "Is my data safe with SpineWorkspace?",
    answer: "The product team can walk you through the controls and documents relevant to your setup. The protections that apply depend on your configuration, the tools you connect and your agreements.",
  },
  {
    question: "Which tools do you connect?",
    answer: (
      <span>
        SpineWorkspace connects across CRM, ERP, project management, code repositories, communication, and document tools. Explore our{" "}
        <Link href="/platform/integrations" className="text-[#0176D3] underline underline-offset-2 hover:text-[#0B5CAB]">
          integrations catalog
        </Link>
        . Your existing tools keep the record; Spine keeps a governed view it is allowed to read and helps coordinate approved work.
      </span>
    ),
  },
  {
    question: "Do I need to replace my current tools?",
    answer: "No. SpineWorkspace reads your information and suggests next steps, alongside the tools you already use. The tools you already use keep the main record; the Twin looks at the context and prepares suggested actions, but any important change needs a person to approve it before it is written back.",
  },
  {
    question: "How does Spine InnovTech relate to SpineWorkspace?",
    answer: "Spine InnovTech is the company that builds the governed foundation for people and AI to share business context. Your tools keep the record. Your people keep the authority. Context continues with the work. SpineWorkspace is its flagship product, where people and AI share one governed view of the business while your existing tools keep the record.",
  },
];

const VALID_INTENTS: LeadIntent[] = [
  "contact",
  "integration",
  "technology",
  "partnership",
  "trust",
  "security",
  "careers",
  "media",
  "research",
];

function ContactIntentForm({ defaultIntent }: { defaultIntent: LeadIntent }) {
  const searchParams = useSearchParams();
  const raw = searchParams.get("topic") ?? searchParams.get("intent");
  const resolvedIntent = useMemo(() => {
    if (raw && VALID_INTENTS.includes(raw as LeadIntent)) {
      return raw as LeadIntent;
    }
    return defaultIntent;
  }, [raw, defaultIntent]);

  return <LeadForm defaultIntent={resolvedIntent} />;
}

export function ContactContent({
  defaultIntent = "contact",
}: {
  defaultIntent?: LeadIntent;
}) {
  return (
    <>
      <PageHero
        badge="Contact Spine InnovTech"
        headline="Tell us what you're working on."
        subhead="Contact us about the company, our technology, partnerships, research, careers or working together. A short note about your problem or idea helps us see where a conversation could help."
        primaryCta={{ label: "Use the form", href: "#contact-form" }}
        secondaryCta={{ label: "About SpineWorkspace", href: "/spineworkspace" }}
      />

      <section className="border-t border-[#D6E8F8] bg-[#F0F8FF] px-5 py-16 sm:px-8 md:py-24">
        <div className="mx-auto grid max-w-6xl items-start gap-10 lg:grid-cols-[.9fr_1.1fr] lg:gap-16">
          <div className="order-2 lg:order-1">
          <h2 className="font-display text-2xl font-semibold tracking-tight text-[#082B5E]">Ways to reach us</h2>
          <div className="mt-6 grid gap-4">
            {[
              {
                icon: MessageSquare,
                title: "Try SpineWorkspace",
                desc: "For product questions, trying it on a real workflow, availability and getting started, contact the SpineWorkspace team.",
                cta: "Contact the product team",
                href: "https://spineworkspace.com/contact",
                external: true,
              },
              {
                icon: Mail,
                title: "Send us a message",
                desc: "General questions, technical conversations, partnerships or project planning.",
                cta: "Use the form",
                href: "#contact-form",
                external: false,
              },
              {
                icon: MapPin,
                title: "Meet us",
                desc: "We're based in India. Get in touch to arrange a meeting.",
                cta: "Request a meeting",
                href: "mailto:connect@spineworkspace.com?subject=Meeting%20Request",
                external: true,
              },
            ].map(({ icon: Icon, title, desc, cta, href, external }, i) => (
              <motion.div
                key={i}
                {...fade(i * 0.1)}
                className="group flex h-full flex-col items-start rounded-2xl border border-[#D6E8F8] bg-white p-5 text-left shadow-[0_8px_24px_rgba(8,43,94,0.04)] transition-shadow hover:shadow-[0_12px_30px_rgba(8,43,94,0.08)] sm:p-6"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#EAF5FC]">
                  <Icon className="h-5 w-5 text-[#0176D3]" />
                </div>
                <h3 className="mt-4 text-[17px] font-semibold tracking-[-0.03em] text-[#032D60]">
                  {title}
                </h3>
                <p className="mt-2 flex-1 text-[14px] leading-[1.7] text-[#4E607A]">
                  {desc}
                </p>
                {external ? (
                  <a
                    href={href}
                    className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#006FE8] px-4 text-[13px] font-semibold text-white hover:bg-[#0055B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]"
                  >
                    {cta} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : href.startsWith("#") ? (
                  <a
                    href={href}
                    className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#006FE8] px-4 text-[13px] font-semibold text-white hover:bg-[#0055B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]"
                  >
                    {cta} <ArrowRight className="h-3.5 w-3.5" />
                  </a>
                ) : (
                  <Link
                    href={href}
                    className="mt-4 inline-flex min-h-10 items-center gap-2 rounded-lg bg-[#006FE8] px-4 text-[13px] font-semibold text-white hover:bg-[#0055B8] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#006FE8]"
                  >
                    {cta} <ArrowRight className="h-3.5 w-3.5" />
                  </Link>
                )}
              </motion.div>
            ))}
          </div>

          </div>
          <div id="contact-form" className="order-1 min-w-0 scroll-mt-28 lg:order-2">
            <Suspense fallback={<LeadForm defaultIntent={defaultIntent} />}>
              <ContactIntentForm defaultIntent={defaultIntent} />
            </Suspense>
          </div>
        </div>
      </section>

      <FAQSection
        heading="Common questions"
        items={contactFAQs}
      />
    </>
  );
}
