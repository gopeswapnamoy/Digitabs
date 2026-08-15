"use client";

import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useState } from "react";
import type { Service } from "@/data/services";

type ServiceCardProps = {
  service: Service;
};

export function ServiceCard({ service }: ServiceCardProps) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="group relative grid gap-5 overflow-hidden border-t border-bone/10 py-7 sm:grid-cols-[90px_1fr_auto] sm:items-center md:py-9"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      data-cursor="VIEW"
    >
      <motion.div
        className="absolute inset-0 origin-left bg-bone/[0.035]"
        initial={false}
        animate={{ scaleX: hovered ? 1 : 0 }}
        transition={{ duration: 0.46, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />
      <motion.p
        className="relative z-10 font-mono text-xs uppercase tracking-[0.22em] text-acid"
        animate={{ x: hovered ? 12 : 0 }}
        transition={{ duration: 0.28 }}
      >
        {service.id}
      </motion.p>
      <div className="relative z-10">
        <div className="flex flex-wrap items-baseline gap-4">
          <h3 className="text-4xl font-semibold uppercase leading-none text-bone sm:text-5xl md:text-7xl">
            {service.title}
          </h3>
          <motion.span
            className="font-mono text-[10px] uppercase tracking-[0.24em] text-muted"
            initial={false}
            animate={{ opacity: hovered ? 1 : 0.42, y: hovered ? 0 : 8 }}
          >
            {service.signal}
          </motion.span>
        </div>
        <motion.p
          className="mt-4 max-w-2xl text-sm leading-6 text-muted"
          initial={false}
          animate={{ opacity: hovered ? 1 : 0.68 }}
        >
          {service.description}
        </motion.p>
      </div>
      <motion.div
        className="relative z-10 grid h-12 w-12 place-items-center border border-bone/12 text-bone"
        animate={{
          rotate: hovered ? 45 : 0,
          borderColor: hovered ? "rgba(183,255,94,0.7)" : "rgba(242,242,240,0.12)"
        }}
        transition={{ duration: 0.32 }}
        aria-hidden="true"
      >
        <ArrowUpRight className="h-5 w-5" />
      </motion.div>
      <motion.div
        className="pointer-events-none absolute right-10 top-1/2 h-28 w-28 -translate-y-1/2 border border-acid/20"
        animate={{
          opacity: hovered ? 1 : 0,
          rotate: hovered ? 12 : -8,
          scale: hovered ? 1 : 0.8
        }}
        transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
        aria-hidden="true"
      />
    </motion.div>
  );
}
