import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ArrowRight, Check, Sparkles, Building2 } from "lucide-react";
import { SERVICES, getService } from "@/lib/content";
import { buildMetadata } from "@/lib/seo";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { FaqSection } from "@/sections/FaqSection";
import { CtaSection } from "@/sections/CtaSection";
import { JsonLd } from "@/components/seo/JsonLd";
import { serviceSchema } from "@/lib/schema";

type Params = Promise<{ slug: string }>;

export function generateStaticParams() {
  return SERVICES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Params;
}): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};
  return buildMetadata({
    title: service.title,
    description: service.short,
    path: `/services/${service.slug}`,
    ogImage: service.image,
    keywords: [service.title.toLowerCase(), "logistics service India"],
  });
}

export default async function ServiceDetailPage({ params }: { params: Params }) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const others = SERVICES.filter((s) => s.slug !== service.slug).slice(0, 3);

  return (
    <>
      <JsonLd
        data={serviceSchema({
          name: service.title,
          description: service.description,
          path: `/services/${service.slug}`,
        })}
      />
      <PageHero
        eyebrow="Service"
        title={service.title}
        description={service.description}
        crumbs={[
          { name: "Services", path: "/services" },
          { name: service.title, path: `/services/${service.slug}` },
        ]}
      >
        <Button href="/contact" withArrow>
          Get a Quote
        </Button>
      </PageHero>

      {/* Overview + image */}
      <Section className="bg-white">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal direction="left">
              <ImageReveal
                src={service.image}
                alt={`${service.title} — ABS Logistics`}
                width={1400}
                height={1050}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full border border-line shadow-card"
              />
            </Reveal>

            <div>
              <span className="chip">Overview</span>
              <h2 className="mt-4 text-3xl font-bold text-navy">
                {service.title}
              </h2>
              <p className="mt-5 text-pretty leading-relaxed text-muted">
                {service.overview}
              </p>
            </div>
          </div>
        </Container>
      </Section>

      {/* Features */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            eyebrow="What's included"
            title="Everything this service covers"
            description={`The capabilities ABS Logistics brings to your ${service.title.toLowerCase()}.`}
          />
          <RevealGroup className="mt-12 grid gap-4 sm:grid-cols-2">
            {service.features.map((f) => (
              <RevealItem
                key={f}
                className="flex items-start gap-4 rounded-2xl border border-line bg-white p-5 shadow-soft transition-colors hover:border-orange/30"
              >
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange/10 text-orange">
                  <Check className="h-4 w-4" aria-hidden="true" />
                </span>
                <span className="font-medium text-navy/80">{f}</span>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Benefits */}
      <Section className="bg-white">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Benefits"
            title="Why brands rely on this service"
          />
          <RevealGroup className="mt-12 grid gap-6 lg:grid-cols-3">
            {service.benefits.map(({ title, body }) => (
              <RevealItem key={title}>
                <div className="card-premium h-full p-8">
                  <span className="grid h-12 w-12 place-items-center rounded-2xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15">
                    <Sparkles className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-3 text-sm leading-relaxed text-muted">{body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="bg-navy-gradient">
        <Container>
          <div className="grid gap-y-10 sm:grid-cols-3">
            {service.stats.map((stat) => (
              <Reveal key={stat.label} className="text-center">
                <p className="text-4xl font-extrabold text-white sm:text-5xl">
                  <StatCounter value={stat.value} className="text-gradient-orange" />
                </p>
                <p className="mt-2 text-sm uppercase tracking-wider text-white/55">
                  {stat.label}
                </p>
              </Reveal>
            ))}
          </div>
        </Container>
      </Section>

      {/* Why choose ABS + Industries served */}
      <Section className="bg-white">
        <Container>
          <div className="grid gap-14 lg:grid-cols-2 lg:gap-20">
            <div>
              <SectionHeading
                eyebrow="Why ABS Logistics"
                title={`Why choose ABS for ${service.title.toLowerCase()}`}
              />
              <RevealGroup className="mt-8 grid gap-4">
                {service.whyChoose.map((point) => (
                  <RevealItem
                    key={point}
                    className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-4 transition-colors hover:border-orange/30"
                  >
                    <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-orange/10 text-orange">
                      <Check className="h-4 w-4" aria-hidden="true" />
                    </span>
                    <span className="font-medium text-navy/80">{point}</span>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>

            <div>
              <SectionHeading
                eyebrow="Industries served"
                title="Built for the businesses we support"
                description="This service powers logistics for e-commerce and retail brands across North India."
              />
              <RevealGroup className="mt-8 grid grid-cols-2 gap-4">
                {service.industriesServed.map((ind) => (
                  <RevealItem key={ind}>
                    <div className="flex h-full items-center gap-3 rounded-2xl border border-line bg-surface p-5 shadow-soft">
                      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15">
                        <Building2 className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <span className="font-semibold text-navy">{ind}</span>
                    </div>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </Container>
      </Section>

      {/* Related services */}
      <Section className="bg-surface">
        <Container>
          <h2 className="text-2xl font-bold text-navy">Explore related services</h2>
          <RevealGroup className="mt-8 grid gap-6 sm:grid-cols-3">
            {others.map(({ slug, icon: Icon, title, short }) => (
              <RevealItem key={slug}>
                <Link
                  href={`/services/${slug}`}
                  className="card-premium group flex h-full flex-col p-6"
                >
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15 transition-all duration-500 group-hover:bg-orange-gradient group-hover:text-white">
                    <Icon className="h-6 w-6" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-4 text-lg font-bold text-navy">{title}</h3>
                  <p className="mt-2 flex-1 text-sm text-muted">{short}</p>
                  <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-orange">
                    Learn more <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                  </span>
                </Link>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <FaqSection
        faqs={service.faqs}
        title={`${service.title} — your questions answered`}
        className="bg-white"
      />
      <CtaSection />
    </>
  );
}
