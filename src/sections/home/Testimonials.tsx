"use client";

import { Swiper, SwiperSlide } from "swiper/react";
import { Pagination, Autoplay, A11y } from "swiper/modules";
import { Quote } from "lucide-react";
import "swiper/css";
import "swiper/css/pagination";
import { Container, Section } from "@/components/ui/Container";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { TESTIMONIALS } from "@/lib/content";

export function Testimonials() {
  return (
    <Section className="bg-white">
      <Container>
        <SectionHeading
          align="center"
          eyebrow="Client outcomes"
          title="Trusted to deliver, measured by results"
        />

        <div className="mx-auto mt-14 max-w-4xl">
          <Swiper
            modules={[Pagination, Autoplay, A11y]}
            slidesPerView={1}
            spaceBetween={32}
            loop
            autoplay={{ delay: 6000, disableOnInteraction: false }}
            pagination={{ clickable: true }}
            a11y={{ enabled: true }}
            className="abs-swiper !pb-14"
          >
            {TESTIMONIALS.map((t) => (
              <SwiperSlide key={t.name}>
                <figure className="rounded-3xl border border-line bg-surface p-8 text-center shadow-card sm:p-12">
                  <Quote className="mx-auto h-10 w-10 text-orange/40" aria-hidden="true" />
                  <blockquote className="mt-6 text-balance text-xl font-semibold leading-relaxed text-navy sm:text-2xl">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8 flex flex-col items-center">
                    <span className="grid h-12 w-12 place-items-center rounded-full bg-orange-gradient text-sm font-bold text-white shadow-glow">
                      {t.name.split(" ").map((n) => n[0]).join("")}
                    </span>
                    <p className="mt-3 font-bold text-navy">{t.name}</p>
                    <p className="mt-0.5 text-sm text-muted">{t.role}</p>
                  </figcaption>
                </figure>
              </SwiperSlide>
            ))}
          </Swiper>
        </div>
      </Container>
    </Section>
  );
}
