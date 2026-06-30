import type { Metadata } from "next";
import { Check } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { cn } from "@/lib/utils";
import { INDUSTRIES } from "@/lib/content";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { CtaSection } from "@/sections/CtaSection";
import { FaqSection } from "@/sections/FaqSection";

export const metadata: Metadata = buildMetadata({
  title: "Industries We Serve",
  description:
    "ABS Logistic delivers sector-specific supply chain solutions for automotive, pharma & healthcare, retail & e-commerce, manufacturing, FMCG, and energy & project cargo.",
  path: "/industries",
  keywords: [
    "automotive logistics",
    "pharma cold chain logistics",
    "e-commerce fulfilment India",
    "project cargo logistics",
  ],
});

const industryFaqs = [
  {
    question: "Do you offer industry-specific compliance support?",
    answer:
      "Yes. From GDP cold-chain for pharma to DG handling for chemicals and ODC permits for project cargo, our teams are trained and certified for each sector's regulatory requirements.",
  },
  {
    question: "Can you scale with seasonal demand peaks?",
    answer:
      "Our flexible warehousing and carrier network lets retail and FMCG clients scale capacity up or down rapidly around festivals, sales events, and seasonal cycles.",
  },
];

export default function IndustriesPage() {
  return (
    <>
      <PageHero
        eyebrow="Industries"
        title="Supply chains tuned to your sector"
        description="Generic logistics breaks under specialised demands. We bring sector-specific compliance, handling, and network design to six core industries."
        crumbs={[{ name: "Industries", path: "/industries" }]}
      />

      {INDUSTRIES.map((industry, i) => (
        <Section
          key={industry.slug}
          id={industry.slug}
          className={cn("scroll-mt-20", i % 2 === 1 ? "bg-surface" : "bg-white")}
        >
          <Container>
            <div className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
              <Reveal
                direction={i % 2 === 1 ? "right" : "left"}
                className={i % 2 === 1 ? "lg:order-2" : ""}
              >
                <ImageReveal
                  src={industry.image}
                  alt={`${industry.title} logistics solutions by ABS Logistic`}
                  width={1400}
                  height={1050}
                  loading="lazy"
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  className="aspect-[4/3] w-full border border-line shadow-card"
                />
              </Reveal>

              <Reveal className={i % 2 === 1 ? "lg:order-1" : ""}>
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15">
                  <industry.icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h2 className="mt-6 text-3xl font-bold tracking-tight text-navy sm:text-4xl">
                  {industry.title}
                </h2>
                <p className="mt-4 text-pretty text-lg leading-relaxed text-muted">
                  {industry.description}
                </p>
                <ul className="mt-6 grid gap-3">
                  {[
                    "Dedicated sector account team",
                    "Compliance & handling built for your goods",
                    "Network design tuned to your demand profile",
                  ].map((point) => (
                    <li key={point} className="flex items-start gap-3 font-medium text-navy/80">
                      <Check className="mt-1 h-4 w-4 shrink-0 text-orange" aria-hidden="true" />
                      {point}
                    </li>
                  ))}
                </ul>
                <div className="mt-8">
                  <Button href="/contact" variant="secondary" withArrow>
                    Discuss your {industry.title.toLowerCase()} needs
                  </Button>
                </div>
              </Reveal>
            </div>
          </Container>
        </Section>
      ))}

      <FaqSection faqs={industryFaqs} title="Industry logistics questions" className="bg-white" />
      <CtaSection />
    </>
  );
}
