import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { VALUES } from "@/lib/content";

export function WhyUs() {
  return (
    <Section className="bg-surface">
      <Container>
        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
          <div>
            <SectionHeading
              eyebrow="Why ABS"
              title={
                <>
                  Built for reliability.{" "}
                  <span className="text-gradient-orange">Engineered for scale.</span>
                </>
              }
              description="We pair hands-on logistics operations with technology-enabled warehousing — so your orders are not just stored, but picked, packed, dispatched, and delivered with accuracy and speed."
            />

            <RevealGroup className="mt-12 grid gap-x-8 gap-y-10 sm:grid-cols-2">
              {VALUES.map(({ icon: Icon, title, body }) => (
                <RevealItem key={title} className="flex gap-4">
                  <span className="grid h-12 w-12 shrink-0 place-items-center rounded-2xl bg-white text-orange shadow-soft ring-1 ring-inset ring-orange/10">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <div>
                    <h3 className="text-lg font-bold text-navy">{title}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">{body}</p>
                  </div>
                </RevealItem>
              ))}
            </RevealGroup>
          </div>

          <Reveal direction="right" className="relative">
            <ImageReveal
              src="https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=1400&q=72"
              alt="ABS Logistics warehouse team managing inventory and order fulfilment"
              width={1400}
              height={1750}
              loading="lazy"
              sizes="(max-width: 1024px) 100vw, 50vw"
              className="aspect-[4/5] w-full border border-line shadow-card"
            />
            {/* Floating glass stat card */}
            <div className="absolute -bottom-6 -left-4 w-56 rounded-2xl border border-line bg-white/90 p-5 shadow-lift backdrop-blur sm:-left-8">
              <p className="text-3xl font-extrabold text-navy">99.8%</p>
              <p className="mt-1 text-sm text-muted">
                Order accuracy across pick, pack, and dispatch operations.
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </Section>
  );
}
