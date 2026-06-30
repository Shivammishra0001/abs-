import Link from "next/link";
import type { Metadata } from "next";
import { ArrowUpRight, Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SERVICES } from "@/lib/content";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { FaqSection } from "@/sections/FaqSection";
import { CtaSection } from "@/sections/CtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema } from "@/lib/schema";

export const metadata: Metadata = buildMetadata({
  title: "Logistics Services",
  description:
    "Explore ABS Logistics services: warehousing solutions, skilled manpower supply, delivery fleets, delivery executives, and end-to-end e-commerce logistics across North India.",
  path: "/services",
  keywords: [
    "warehousing solutions India",
    "manpower supply for logistics",
    "delivery fleet services",
    "delivery executives last mile",
    "e-commerce logistics support",
    "reverse logistics",
  ],
});

const servicesFaqs = [
  {
    question: "Can ABS Logistics handle our complete fulfilment operation?",
    answer:
      "Yes. From warehousing and manpower to fleet and last-mile delivery, we operate every step under one accountable team — so handovers between storage, transport, and delivery are seamless.",
  },
  {
    question: "Do you offer end-to-end e-commerce logistics?",
    answer:
      "We provide complete e-commerce logistics including inventory receiving, warehousing, order processing, pick & pack, dispatch, transportation, last-mile delivery, and returns — managed by one team.",
  },
];

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={SERVICES.map((s) =>
          serviceSchema({
            name: s.title,
            description: s.short,
            path: `/services/${s.slug}`,
          })
        )}
      />
      <PageHero
        eyebrow="Services"
        title="Complete e-commerce logistics, engineered around your business"
        description="Five integrated capabilities — warehousing, manpower, fleet, delivery executives, and end-to-end logistics — that move your orders faster, cut cost, and scale with your demand."
        crumbs={[{ name: "Services", path: "/services" }]}
      />

      <Section className="bg-white">
        <Container>
          <RevealGroup className="grid gap-6 lg:grid-cols-2">
            {SERVICES.map(({ slug, icon: Icon, title, description, features }) => (
              <RevealItem key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="card-premium group flex h-full flex-col p-8 sm:p-10"
                >
                  <div className="flex items-center justify-between">
                    <span className="grid h-16 w-16 place-items-center rounded-2xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15 transition-all duration-500 group-hover:bg-orange-gradient group-hover:text-white group-hover:shadow-glow">
                      <Icon className="h-8 w-8" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <ArrowUpRight className="h-6 w-6 text-steel-light transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-orange" />
                  </div>
                  <h2 className="mt-7 text-2xl font-bold text-navy">{title}</h2>
                  <p className="mt-3 text-pretty leading-relaxed text-muted">
                    {description}
                  </p>
                  <ul className="mt-6 grid gap-2.5 border-t border-line pt-6">
                    {features.slice(0, 4).map((f) => (
                      <li key={f} className="flex items-start gap-3 text-sm text-navy/70">
                        <Check className="mt-0.5 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                        {f}
                      </li>
                    ))}
                  </ul>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <FaqSection faqs={servicesFaqs} title="Questions about our services" />
      <CtaSection />
    </>
  );
}
