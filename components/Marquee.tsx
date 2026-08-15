"use client";

import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

type MarqueeProps = {
  items: string[];
  className?: string;
  reverse?: boolean;
};

export function Marquee({ items, className, reverse = false }: MarqueeProps) {
  const reduceMotion = useReducedMotion();
  const content = [...items, ...items, ...items];

  return (
    <div className={clsx("mask-fade overflow-hidden", className)}>
      <motion.div
        className="flex w-max items-center gap-8 whitespace-nowrap"
        animate={reduceMotion ? undefined : { x: reverse ? ["-33.33%", "0%"] : ["0%", "-33.33%"] }}
        transition={{ duration: 22, repeat: Infinity, ease: "linear" }}
      >
        {content.map((item, index) => (
          <span
            className="flex items-center gap-8 text-xs uppercase tracking-[0.28em] text-bone/45"
            key={`${item}-${index}`}
          >
            {item}
            <span className="h-1.5 w-1.5 bg-acid" aria-hidden="true" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}
