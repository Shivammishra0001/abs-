import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { PROCESS } from "@/lib/content";

export function ProcessTimeline() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Our process"
          title="From receiving goods to customer delivery and returns"
          description="Every order follows a disciplined, transparent flow through our warehouse, fleet, and delivery teams — so you always know exactly where it is."
        />

        <RevealGroup className="relative mt-16 grid gap-x-8 gap-y-10 sm:grid-cols-2 lg:grid-cols-5">
          {PROCESS.map(({ step, title, body }) => (
            <RevealItem key={step} className="relative">
              <span className="relative z-10 grid h-14 w-14 place-items-center rounded-2xl bg-orange-gradient text-base font-extrabold text-white shadow-glow">
                {step}
              </span>
              <h3 className="mt-6 text-lg font-bold text-navy">{title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
