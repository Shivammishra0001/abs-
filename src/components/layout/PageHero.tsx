import type { ReactNode } from "react";
import { Breadcrumbs, type Crumb } from "@/components/ui/Breadcrumbs";
import { Eyebrow } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/motion/Reveal";

/** Reusable inner-page header — light premium theme with an ambient backdrop. */
export function PageHero({
  eyebrow,
  title,
  description,
  crumbs,
  children,
}: {
  eyebrow?: string;
  title: string;
  description?: string;
  crumbs: Crumb[];
  children?: ReactNode;
}) {
  return (
    <section className="relative overflow-hidden border-b border-line bg-soft-gradient pb-16 pt-32 sm:pt-36 lg:pb-24 lg:pt-44">
      <div className="pointer-events-none absolute inset-0 dot-pattern opacity-60" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -top-40 right-0 h-[26rem] w-[26rem] rounded-full bg-orange/10 blur-[150px]"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-40 -left-20 h-[24rem] w-[24rem] rounded-full bg-navy-500/5 blur-[140px]"
        aria-hidden="true"
      />
      <div className="section-shell relative">
        <Breadcrumbs items={crumbs} />
        <div className="mt-8 max-w-3xl">
          {eyebrow && (
            <Reveal>
              <Eyebrow>{eyebrow}</Eyebrow>
            </Reveal>
          )}
          <Reveal delay={0.05}>
            <h1 className="mt-5 text-balance text-4xl font-extrabold leading-[1.04] tracking-tighter text-navy sm:text-5xl lg:text-6xl">
              {title}
            </h1>
          </Reveal>
          {description && (
            <Reveal delay={0.1}>
              <p className="mt-6 max-w-2xl text-pretty text-lg leading-relaxed text-muted">
                {description}
              </p>
            </Reveal>
          )}
          {children && <div className="mt-8">{children}</div>}
        </div>
      </div>
    </section>
  );
}
