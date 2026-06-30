import { Hero } from "@/sections/home/Hero";
import { LogoMarquee } from "@/sections/home/LogoMarquee";
import { ServicesGrid } from "@/sections/home/ServicesGrid";
import { StatsBand } from "@/sections/home/StatsBand";
import { WhyUs } from "@/sections/home/WhyUs";
import { ProcessTimeline } from "@/sections/home/ProcessTimeline";
import { IndustriesPreview } from "@/sections/home/IndustriesPreview";
import { Testimonials } from "@/sections/home/Testimonials";
import { FaqSection } from "@/sections/FaqSection";
import { CtaSection } from "@/sections/CtaSection";
import { HOME_FAQS } from "@/lib/content";

export default function HomePage() {
  return (
    <>
      <Hero />
      <LogoMarquee />
      <ServicesGrid />
      <StatsBand />
      <WhyUs />
      <ProcessTimeline />
      <IndustriesPreview />
      <Testimonials />
      <FaqSection faqs={HOME_FAQS} />
      <CtaSection />
    </>
  );
}
