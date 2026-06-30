import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Accordion } from "@/components/ui/Accordion";
import { Reveal } from "@/components/motion/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqSchema } from "@/lib/schema";

/** Reusable FAQ block — renders FAQPage JSON-LD for rich results. */
export function FaqSection({
  faqs,
  eyebrow = "FAQ",
  title = "Answers to common logistics questions",
  className = "bg-surface",
}: {
  faqs: { question: string; answer: string }[];
  eyebrow?: string;
  title?: string;
  className?: string;
}) {
  if (!faqs.length) return null;
  return (
    <Section className={className}>
      <JsonLd data={faqSchema(faqs)} />
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <SectionHeading eyebrow={eyebrow} title={title} />
          </div>
          <div className="lg:col-span-7">
            <Reveal>
              <Accordion items={faqs} />
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
