import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { SERVICES } from "@/lib/content";

export function ServicesGrid() {
  return (
    <Section id="services" className="bg-white">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="What we do"
            title={
              <>
                One partner for every step of your{" "}
                <span className="text-gradient-orange">e-commerce logistics.</span>
              </>
            }
            description="From warehousing and manpower to fleets and last-mile delivery, ABS Logistics unifies people, vehicles, and operations into a single, accountable network across North India."
          />
          <Link
            href="/services"
            className="group hidden shrink-0 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-orange lg:inline-flex"
          >
            View all services
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICES.map(({ slug, icon: Icon, title, short }) => (
            <RevealItem key={slug}>
              <Link
                href={`/services/${slug}`}
                className="card-premium group relative flex h-full flex-col overflow-hidden p-8"
              >
                {/* Orange wash that blooms on hover */}
                <div
                  className="pointer-events-none absolute -right-16 -top-16 h-40 w-40 rounded-full bg-orange/0 blur-2xl transition-all duration-500 group-hover:bg-orange/10"
                  aria-hidden="true"
                />
                <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15 transition-all duration-500 group-hover:bg-orange-gradient group-hover:text-white group-hover:shadow-glow">
                  <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                </span>
                <h3 className="mt-7 text-xl font-bold text-navy">{title}</h3>
                <p className="mt-3 flex-1 text-pretty text-sm leading-relaxed text-muted">
                  {short}
                </p>
                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
                  Learn more
                  <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
