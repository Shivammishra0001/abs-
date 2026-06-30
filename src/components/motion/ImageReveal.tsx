"use client";

import Image, { type ImageProps } from "next/image";
import { motion, useReducedMotion } from "framer-motion";
import { cn } from "@/lib/utils";

/**
 * Premium image reveal — a clip-path curtain wipes away while the image
 * gently scales down into place. Reduced-motion safe.
 */
export function ImageReveal({
  className,
  rounded = "rounded-3xl",
  ...imageProps
}: ImageProps & { className?: string; rounded?: string }) {
  const reduced = useReducedMotion();

  return (
    <motion.div
      className={cn("relative overflow-hidden", rounded, className)}
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, margin: "-60px" }}
    >
      <motion.div
        className="h-full w-full"
        variants={{
          hidden: reduced ? { scale: 1 } : { scale: 1.18 },
          show: {
            scale: 1,
            transition: { duration: 1.1, ease: [0.22, 1, 0.36, 1] },
          },
        }}
      >
        <Image {...imageProps} alt={imageProps.alt} />
      </motion.div>
      {!reduced && (
        <motion.span
          aria-hidden="true"
          className="absolute inset-0 z-10 bg-navy"
          variants={{
            hidden: { scaleY: 1 },
            show: {
              scaleY: 0,
              transition: { duration: 0.8, ease: [0.76, 0, 0.24, 1] },
            },
          }}
          style={{ originY: 0 }}
        />
      )}
    </motion.div>
  );
}
