import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = buildMetadata({
  title: "Terms of Service",
  description: `The terms governing use of the ${SITE.legalName} website and services.`,
  path: "/terms",
});

const clauses = [
  {
    h: "1. Acceptance of terms",
    p: `By accessing this website or engaging ${SITE.legalName}, you agree to these terms. If you do not agree, please discontinue use of the site and our services.`,
  },
  {
    h: "2. Services",
    p: "We provide freight, warehousing, customs, and supply chain services subject to individual service agreements, applicable tariffs, and standard trading conditions communicated at the time of booking.",
  },
  {
    h: "3. Quotations & liability",
    p: "Quotations are estimates based on the information provided and are subject to confirmation. Our liability is limited as set out in the governing service agreement and applicable international conventions.",
  },
  {
    h: "4. Customer obligations",
    p: "Customers must provide accurate cargo information, comply with applicable laws and customs regulations, and ensure goods are correctly packed, labelled, and declared.",
  },
  {
    h: "5. Intellectual property",
    p: `All content on this website, including text, graphics, and logos, is the property of ${SITE.legalName} and may not be reproduced without written permission.`,
  },
  {
    h: "6. Governing law",
    p: "These terms are governed by the laws of India, with exclusive jurisdiction of the courts of Mumbai, Maharashtra.",
  },
];

export default function TermsPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Terms of Service"
        description="Last updated 1 January 2026. Please read these terms carefully before using our website or services."
        crumbs={[{ name: "Terms of Service", path: "/terms" }]}
      />
      <Section className="bg-white">
        <Container className="max-w-3xl">
          <div className="space-y-8 text-navy/70">
            {clauses.map((c) => (
              <section key={c.h}>
                <h2 className="text-2xl font-bold text-navy">{c.h}</h2>
                <p className="mt-3 leading-relaxed">{c.p}</p>
              </section>
            ))}
          </div>
        </Container>
      </Section>
    </>
  );
}
