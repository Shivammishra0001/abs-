import type { Metadata } from "next";
import { buildMetadata } from "@/lib/seo";
import { SITE } from "@/lib/site";
import { Container, Section } from "@/components/ui/Container";
import { PageHero } from "@/components/layout/PageHero";

export const metadata: Metadata = buildMetadata({
  title: "Privacy Policy",
  description: `How ${SITE.legalName} collects, uses, and protects your personal information.`,
  path: "/privacy",
});

export default function PrivacyPage() {
  return (
    <>
      <PageHero
        eyebrow="Legal"
        title="Privacy Policy"
        description="Last updated 1 January 2026. This policy explains how we handle the information you share with us."
        crumbs={[{ name: "Privacy Policy", path: "/privacy" }]}
      />
      <Section className="bg-white">
        <Container className="max-w-3xl">
          <div className="space-y-8 text-navy/70">
            <section>
              <h2 className="text-2xl font-bold text-navy">1. Information we collect</h2>
              <p className="mt-3 leading-relaxed">
                We collect information you provide directly — such as your name, company,
                email, phone number, and shipment details — when you request a quote,
                contact us, or use our services. We also collect limited technical data
                (device, browser, and usage analytics) to improve our website.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-navy">2. How we use your information</h2>
              <p className="mt-3 leading-relaxed">
                Your information is used to respond to enquiries, provide and improve our
                logistics services, manage shipments, comply with legal and customs
                obligations, and communicate relevant updates. We never sell your data.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-navy">3. Data sharing</h2>
              <p className="mt-3 leading-relaxed">
                We share data only with trusted carriers, customs authorities, and service
                partners strictly as required to deliver your shipments, and with vendors
                bound by confidentiality obligations.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-navy">4. Data security</h2>
              <p className="mt-3 leading-relaxed">
                We apply industry-standard technical and organisational measures to protect
                your information against unauthorised access, alteration, or disclosure.
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-navy">5. Your rights</h2>
              <p className="mt-3 leading-relaxed">
                You may request access to, correction of, or deletion of your personal data
                at any time by contacting{" "}
                <a href={`mailto:${SITE.email}`} className="font-medium text-orange underline">
                  {SITE.email}
                </a>
                .
              </p>
            </section>
            <section>
              <h2 className="text-2xl font-bold text-navy">6. Contact</h2>
              <p className="mt-3 leading-relaxed">
                Questions about this policy can be directed to {SITE.legalName},{" "}
                {SITE.address.street}, {SITE.address.city} {SITE.address.postalCode}, or{" "}
                <a href={`mailto:${SITE.email}`} className="font-medium text-orange underline">
                  {SITE.email}
                </a>
                .
              </p>
            </section>
          </div>
        </Container>
      </Section>
    </>
  );
}
