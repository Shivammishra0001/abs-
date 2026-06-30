import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { INDUSTRIES } from "@/lib/content";

export function IndustriesPreview() {
  return (
    <Section className="bg-surface">
      <Container>
        <div className="flex flex-col items-start justify-between gap-8 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Industries"
            title="Logistics support tuned to your business"
            description="We tailor warehousing, manpower, fleet, and delivery support to the realities of e-commerce, retail, and distribution — not a one-size-fits-all template."
          />
          <Link
            href="/industries"
            className="group hidden shrink-0 items-center gap-2 text-sm font-semibold text-navy transition-colors hover:text-orange lg:inline-flex"
          >
            All industries
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>

        <RevealGroup className="mt-14 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {INDUSTRIES.map(({ slug, title, description, image, icon: Icon }) => (
            <RevealItem key={slug}>
              <Link
                href={`/industries#${slug}`}
                className="group relative block h-80 overflow-hidden rounded-3xl border border-line shadow-card transition-all duration-500 ease-premium hover:-translate-y-1.5 hover:shadow-lift"
              >
                <Image
                  src={image}
                  alt={`${title} logistics by ABS Logistic`}
                  fill
                  loading="lazy"
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  className="object-cover transition-transform duration-700 ease-premium group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy via-navy/45 to-transparent" aria-hidden="true" />
                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-white/15 text-white backdrop-blur-md ring-1 ring-inset ring-white/20">
                    <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-xl font-bold text-white">{title}</h3>
                  <p className="mt-2 max-h-0 overflow-hidden text-sm leading-relaxed text-white/80 opacity-0 transition-all duration-500 group-hover:max-h-28 group-hover:opacity-100">
                    {description}
                  </p>
                </div>
                <span className="absolute right-6 top-6 grid h-9 w-9 place-items-center rounded-full bg-white/0 text-white opacity-0 transition-all duration-500 group-hover:bg-orange group-hover:opacity-100">
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </span>
              </Link>
            </RevealItem>
          ))}
        </RevealGroup>
      </Container>
    </Section>
  );
}
