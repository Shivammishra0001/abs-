"use client";

import { useEffect, useRef, useState } from "react";
import { useInView, useReducedMotion } from "framer-motion";

/**
 * Counts up to a numeric target when scrolled into view.
 * Falls back to the final value instantly under reduced-motion.
 */
export function StatCounter({
  value,
  suffix = "",
  className,
}: {
  value: string;
  suffix?: string;
  className?: string;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });
  const reduced = useReducedMotion();
  const target = parseFloat(value);
  const decimals = value.includes(".") ? value.split(".")[1].length : 0;
  const [display, setDisplay] = useState(reduced ? value : "0");

  useEffect(() => {
    if (!inView || reduced || Number.isNaN(target)) {
      if (Number.isNaN(target)) setDisplay(value);
      return;
    }
    let raf = 0;
    const duration = 1400;
    let start: number | null = null;
    const tick = (now: number) => {
      if (start === null) start = now;
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay((eased * target).toFixed(decimals));
      if (progress < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [inView, reduced, target, decimals, value]);

  return (
    <span ref={ref} className={className}>
      {Number.isNaN(target) ? value : display}
      {suffix}
    </span>
  );
}
