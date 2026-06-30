import type { Metadata } from "next";
import {
  Target,
  Eye,
  Heart,
  Award,
  Users,
  Globe2,
  Warehouse,
  Truck,
  Bike,
  Workflow,
  Boxes,
  PackageCheck,
} from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { STATS } from "@/lib/content";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { StatCounter } from "@/components/ui/StatCounter";
import { Reveal, RevealGroup, RevealItem } from "@/components/motion/Reveal";
import { ImageReveal } from "@/components/motion/ImageReveal";
import { CtaSection } from "@/sections/CtaSection";

export const metadata: Metadata = buildMetadata({
  title: "About ABS Logistics",
  description:
    "ABS Logistics Pvt. Ltd. is a North India logistics support partner for e-commerce and retail brands — warehousing, skilled manpower, delivery fleets, delivery executives, and end-to-end e-commerce logistics.",
  path: "/about",
  keywords: ["about ABS Logistics", "e-commerce logistics company India", "warehousing partner North India"],
});

const pillars = [
  {
    icon: Target,
    title: "Our mission",
    body: "To power the growth of e-commerce and retail brands by making warehousing, manpower, and delivery faster, leaner, and more reliable.",
  },
  {
    icon: Eye,
    title: "Our vision",
    body: "To be North India's most trusted e-commerce logistics support partner — the standard for warehousing, manpower, and last-mile delivery.",
  },
  {
    icon: Heart,
    title: "Our values",
    body: "Integrity in every commitment, ownership of every order, and genuine partnership with every brand we support.",
  },
];

const milestones = [
  { year: "2015", text: "Founded in North India to provide warehousing and manpower support for retail businesses." },
  { year: "2018", text: "Expanded into delivery fleet and last-mile delivery for e-commerce sellers." },
  { year: "2020", text: "Launched end-to-end e-commerce logistics with integrated warehousing, transport, and returns." },
  { year: "2022", text: "Scaled delivery executive and manpower teams to support major sale-event peaks." },
  { year: "2025", text: "Grew coverage across Delhi, Haryana, Uttar Pradesh, Lucknow, and Varanasi." },
];

const leadership = [
  { name: "Rajiv Bhandari", role: "Founder & Chief Executive Officer" },
  { name: "Sunita Acharya", role: "Chief Operating Officer" },
  { name: "Imran Qureshi", role: "Head of Warehousing & Fleet" },
];

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About us"
        title="A decade of powering e-commerce logistics"
        description={`From warehousing and manpower support to a full e-commerce logistics network across North India, ${SITE.legalName} has grown by keeping one promise: your orders, handled with care and certainty.`}
        crumbs={[{ name: "About", path: "/about" }]}
      />

      {/* Intro split */}
      <Section className="bg-white">
        <Container>
          <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">
            <Reveal direction="left">
              <ImageReveal
                src="https://images.unsplash.com/photo-1586528116311-ad8dd3c8310d?auto=format&fit=crop&w=1400&q=72"
                alt="ABS Logistics warehouse and distribution operations in North India"
                width={1400}
                height={1050}
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full border border-line shadow-card"
              />
            </Reveal>
            <div>
              <SectionHeading
                eyebrow="Our story"
                title="A logistics partner, not just a vendor"
                description="We built ABS on a simple conviction: e-commerce logistics is a relationship business powered by reliable people and technology. Today that belief shows up in trained warehouse and delivery teams, real-time inventory visibility, and SLAs we actually stand behind."
              />
              <RevealGroup className="mt-10 grid grid-cols-3 gap-6">
                {[
                  { icon: Award, label: "Order accuracy", value: "99.8%" },
                  { icon: Users, label: "Workforce", value: "2,000+" },
                  { icon: Globe2, label: "States served", value: "4+" },
                ].map(({ icon: Icon, label, value }) => (
                  <RevealItem key={label}>
                    <span className="grid h-11 w-11 place-items-center rounded-xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15">
                      <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                    </span>
                    <p className="mt-3 text-lg font-bold text-navy">{value}</p>
                    <p className="text-xs uppercase tracking-wider text-muted">{label}</p>
                  </RevealItem>
                ))}
              </RevealGroup>
            </div>
          </div>
        </Container>
      </Section>

      {/* Mission / Vision / Values */}
      <Section className="bg-surface">
        <Container>
          <RevealGroup className="grid gap-6 lg:grid-cols-3">
            {pillars.map(({ icon: Icon, title, body }) => (
              <RevealItem key={title}>
                <div className="card-premium h-full p-8">
                  <span className="grid h-14 w-14 place-items-center rounded-2xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15">
                    <Icon className="h-7 w-7" strokeWidth={1.75} aria-hidden="true" />
                  </span>
                  <h3 className="mt-6 text-xl font-bold text-navy">{title}</h3>
                  <p className="mt-3 leading-relaxed text-muted">{body}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Stats */}
      <Section className="bg-navy-gradient">
        <Container>
          <RevealGroup className="grid grid-cols-2 gap-y-12 lg:grid-cols-4">
            {STATS.map((stat) => (
              <RevealItem key={stat.label} className="text-center">
                <p className="text-5xl font-extrabold text-white">
                  <StatCounter value={stat.value} suffix={stat.suffix} className="text-gradient-orange" />
                </p>
                <p className="mt-3 text-sm uppercase tracking-wider text-white/55">{stat.label}</p>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      {/* Timeline */}
      <Section className="bg-white">
        <Container>
          <SectionHeading align="center" eyebrow="Our journey" title="Milestones that shaped ABS" />
          <div className="mx-auto mt-16 max-w-3xl">
            <ol className="relative border-l-2 border-line pl-8">
              {milestones.map((m) => (
                <li key={m.year} className="relative pb-10 last:pb-0">
                  <span className="absolute -left-[39px] grid h-6 w-6 place-items-center rounded-full bg-orange ring-4 ring-orange/15">
                    <span className="h-1.5 w-1.5 rounded-full bg-white" />
                  </span>
                  <Reveal direction="right">
                    <p className="text-xl font-extrabold text-orange">{m.year}</p>
                    <p className="mt-1 text-navy/70">{m.text}</p>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </Section>

      {/* Leadership */}
      <Section className="bg-surface">
        <Container>
          <SectionHeading
            align="center"
            eyebrow="Leadership"
            title="The team steering ABS forward"
            description="Operators and engineers who have spent careers making supply chains work."
          />
          <RevealGroup className="mx-auto mt-14 grid max-w-4xl gap-6 sm:grid-cols-3">
            {leadership.map(({ name, role }) => (
              <RevealItem key={name}>
                <div className="card-premium p-8 text-center">
                  <span className="mx-auto grid h-20 w-20 place-items-center rounded-full bg-orange-gradient text-2xl font-bold text-white shadow-glow">
                    {name.split(" ").map((n) => n[0]).join("")}
                  </span>
                  <h3 className="mt-5 text-lg font-bold text-navy">{name}</h3>
                  <p className="mt-1 text-sm text-muted">{role}</p>
                </div>
              </RevealItem>
            ))}
          </RevealGroup>
        </Container>
      </Section>

      <CtaSection title="Let's build your supply chain advantage" />
    </>
  );
}
