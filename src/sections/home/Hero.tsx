"use client";

import { useRef } from "react";
import Image from "next/image";
import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { ShieldCheck, Globe2, Gauge, ArrowDown } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { SITE } from "@/lib/site";

const trustChips = [
  { icon: ShieldCheck, label: "Verified delivery teams" },
  { icon: Globe2, label: "Across North India" },
  { icon: Gauge, label: "98%+ on-time delivery" },
];

export function Hero() {
  const reduced = useReducedMotion();
  const ref = useRef<HTMLElement>(null);

  // Background parallax driven by scroll position.
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"],
  });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const contentY = useTransform(scrollYProgress, [0, 1], ["0%", "40%"]);
  const contentOpacity = useTransform(scrollYProgress, [0, 0.7], [1, 0]);

  const container = {
    hidden: {},
    show: { transition: { staggerChildren: 0.09, delayChildren: 0.15 } },
  };
  const item = {
    hidden: { opacity: 0, y: reduced ? 0 : 28 },
    show: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.85, ease: [0.22, 1, 0.36, 1] as const },
    },
  };

  return (
    <section
      ref={ref}
      className="relative isolate flex min-h-[100svh] items-center overflow-hidden bg-navy"
    >
      {/* Parallax backdrop */}
      <motion.div style={{ y: reduced ? 0 : imageY }} className="absolute inset-0 -z-10 scale-110">
        <Image
          src="https://images.unsplash.com/photo-1553413077-190dd305871c?auto=format&fit=crop&w=2400&q=72"
          alt="ABS Logistics warehouse and distribution centre powering e-commerce fulfilment"
          fill
          priority
          sizes="100vw"
          className="object-cover object-center"
        />
      </motion.div>

      {/* Navy + white overlays for legibility and brand tone */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-navy via-navy/85 to-navy/30" aria-hidden="true" />
      <div className="absolute inset-0 -z-10 bg-gradient-to-t from-navy via-transparent to-navy/40" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-0 -z-10 grid-pattern-light opacity-40" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-40 top-1/4 -z-10 h-[32rem] w-[32rem] rounded-full bg-orange/20 blur-[160px]"
        aria-hidden="true"
      />

      <motion.div
        style={{ y: reduced ? 0 : contentY, opacity: reduced ? 1 : contentOpacity }}
        className="section-shell relative z-10 w-full py-28"
      >
        <motion.div variants={container} initial="hidden" animate="show" className="max-w-3xl">
          <motion.div variants={item}>
            
          </motion.div>

          <motion.h1
            variants={item}
            className="mt-7 text-balance text-5xl font-extrabold leading-[1.02] tracking-tighter text-white sm:text-6xl lg:text-7xl"
          >
            Powering e-commerce logistics
            <span className="mt-1 block text-gradient-orange">across North India.</span>
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-7 max-w-xl text-pretty text-lg leading-relaxed text-white/80 sm:text-xl"
          >
            {SITE.legalName} delivers reliable warehousing, skilled manpower,
            transportation, delivery fleets, and end-to-end logistics solutions
            for leading e-commerce and retail businesses.
          </motion.p>

          <motion.div variants={item} className="mt-10 flex flex-col gap-3 sm:flex-row sm:items-center">
            <Button href="/contact" size="lg" withArrow>
              Get a Quote
            </Button>
            <Button href="/services" size="lg" variant="white">
              Explore Services
            </Button>
          </motion.div>

          <motion.ul variants={item} className="mt-12 flex flex-wrap items-center gap-x-8 gap-y-3">
            {trustChips.map(({ icon: Icon, label }) => (
              <li key={label} className="flex items-center gap-2 text-sm font-medium text-white/75">
                <Icon className="h-4 w-4 text-orange-light" aria-hidden="true" />
                {label}
              </li>
            ))}
          </motion.ul>
        </motion.div>
      </motion.div>

      {/* Scroll hint */}
      <div className="absolute inset-x-0 bottom-8 z-10 hidden justify-center sm:flex" aria-hidden="true">
        <div className="flex flex-col items-center gap-2 text-white/50">
          <span className="text-[10px] font-semibold uppercase tracking-[0.25em]">Scroll</span>
          <motion.span
            animate={reduced ? {} : { y: [0, 8, 0] }}
            transition={{ duration: 1.6, repeat: Infinity, ease: "easeInOut" }}
          >
            <ArrowDown className="h-4 w-4" />
          </motion.span>
        </div>
      </div>
    </section>
  );
}
