import type { Metadata } from "next";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";
import { Reveal } from "@/components/motion/Reveal";
import { ContactForm } from "@/components/contact/ContactForm";
import { FaqSection } from "@/sections/FaqSection";

export const metadata: Metadata = buildMetadata({
  title: "Contact ABS Logistic",
  description:
    "Get a logistics quote or speak with the ABS Logistic team. Call +91 22 6789 4500, email contact@abslogistic.com, or visit our Mumbai head office.",
  path: "/contact",
  keywords: ["contact ABS Logistic", "logistics quote India", "freight enquiry Mumbai"],
});

const contactFaqs = [
  {
    question: "How quickly will I get a response?",
    answer:
      "We aim to respond to every enquiry within one business day, often with an initial quote or solution outline included.",
  },
  {
    question: "What information should I include in my enquiry?",
    answer:
      "Origin and destination, cargo type and weight/volume, preferred mode, and any timing or compliance requirements help us respond with an accurate quote faster.",
  },
];

const details = [
  {
    icon: Phone,
    label: "Call us",
    value: SITE.phone,
    href: `tel:${SITE.phoneHref}`,
  },
  {
    icon: Mail,
    label: "Email us",
    value: SITE.email,
    href: `mailto:${SITE.email}`,
  },
  {
    icon: MapPin,
    label: "Head office",
    value: `${SITE.address.street}, ${SITE.address.locality}, ${SITE.address.city} ${SITE.address.postalCode}`,
  },
  {
    icon: Clock,
    label: "Hours",
    value: "Mon–Sat, 9:00 AM – 7:00 PM IST",
  },
];

export default function ContactPage() {
  return (
    <>
      <PageHero
        eyebrow="Contact"
        title="Let's move your freight forward"
        description="Whether you need a quick quote or a full supply chain redesign, our team is ready. Reach out and we'll respond within one business day."
        crumbs={[{ name: "Contact", path: "/contact" }]}
      />

      <Section className="bg-white">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <Reveal>
                <h2 className="text-2xl font-bold text-navy">
                  Talk to a logistics expert
                </h2>
                <p className="mt-3 text-pretty leading-relaxed text-muted">
                  Prefer a direct line? Use the details below, or fill in the form
                  and the right specialist will get back to you.
                </p>
              </Reveal>

              <div className="mt-10 space-y-4">
                {details.map(({ icon: Icon, label, value, href }) => {
                  const content = (
                    <div className="flex items-start gap-4 rounded-2xl border border-line bg-surface p-5 transition-all hover:-translate-y-0.5 hover:border-orange/30 hover:shadow-card">
                      <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-orange-50 text-orange ring-1 ring-inset ring-orange/15">
                        <Icon className="h-5 w-5" strokeWidth={1.75} aria-hidden="true" />
                      </span>
                      <div>
                        <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                          {label}
                        </p>
                        <p className="mt-1 font-medium text-navy">{value}</p>
                      </div>
                    </div>
                  );
                  return href ? (
                    <Reveal key={label}>
                      <a href={href}>{content}</a>
                    </Reveal>
                  ) : (
                    <Reveal key={label}>{content}</Reveal>
                  );
                })}
              </div>

              <Reveal className="mt-6">
                <div className="overflow-hidden rounded-2xl border border-line shadow-card">
                  <iframe
                    title="ABS Logistic head office location on map"
                    src="https://www.openstreetmap.org/export/embed.html?bbox=72.83%2C19.09%2C72.91%2C19.14&layer=mapnik&marker=19.1136%2C72.8697"
                    className="h-64 w-full"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                  />
                </div>
              </Reveal>
            </div>

            <div className="lg:col-span-7">
              <Reveal direction="right">
                <ContactForm />
              </Reveal>
            </div>
          </div>
        </Container>
      </Section>

      <FaqSection faqs={contactFaqs} title="Before you reach out" className="bg-surface" />
    </>
  );
}
