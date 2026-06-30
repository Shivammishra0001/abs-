import { Container, Section } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { Reveal } from "@/components/motion/Reveal";
import { SITE } from "@/lib/site";

/** Reusable closing call-to-action used across every page. */
export function CtaSection({
  title = "Ready to move your supply chain forward?",
  description = "Tell us where your freight needs to go. Our logistics engineers will design a faster, leaner, more visible network — usually with a tailored quote inside one business day.",
}: {
  title?: string;
  description?: string;
}) {
  return (
    <Section className="bg-white pb-28">
      <Container>
        <Reveal direction="scale">
          <div className="relative overflow-hidden rounded-4xl bg-navy-gradient px-6 py-16 sm:px-12 lg:px-20 lg:py-24">
            <div className="pointer-events-none absolute inset-0 grid-pattern-light opacity-50" aria-hidden="true" />
            <div
              className="pointer-events-none absolute -right-20 -top-20 h-80 w-80 rounded-full bg-orange/30 blur-[130px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-24 -left-16 h-72 w-72 rounded-full bg-navy-500/40 blur-[130px]"
              aria-hidden="true"
            />
            <div className="relative max-w-2xl">
              <h2 className="text-balance text-3xl font-extrabold leading-[1.08] tracking-tighter text-white sm:text-4xl lg:text-5xl">
                {title}
              </h2>
              <p className="mt-5 text-pretty text-lg leading-relaxed text-white/70">
                {description}
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <Button href="/contact" size="lg" withArrow>
                  Request a quote
                </Button>
                <Button href={`tel:${SITE.phoneHref}`} size="lg" variant="white">
                  Call {SITE.phone}
                </Button>
              </div>
            </div>
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}
