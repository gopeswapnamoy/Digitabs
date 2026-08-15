"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { processSteps } from "@/data/process";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

export function ProcessTimeline() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 70%", "end 35%"]
  });
  const lineScale = useTransform(scrollYProgress, [0, 1], [0, 1]);
  const markerY = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  return (
    <section
      id="process"
      ref={ref}
      className="relative z-10 px-4 py-24 sm:px-6 md:px-8 md:py-36"
    >
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="Process"
          title="Motion With A Reason"
          description="A practical sequence that moves from business clarity to production polish."
        />

        <div className="selection-grid mt-16 md:mt-28">
          <div className="relative col-span-4 md:col-span-2 md:col-start-3">
            <div className="sticky top-32 hidden h-[58vh] md:block">
              <div className="absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-bone/10" />
              <motion.div
                className="absolute left-1/2 top-0 h-full w-px origin-top -translate-x-1/2 bg-acid"
                style={{ scaleY: lineScale }}
              />
              <motion.div
                className="pointer-events-none absolute left-0 top-0 h-full w-full"
                style={{ y: markerY }}
                aria-hidden="true"
              >
                <div className="absolute left-1/2 top-0 h-4 w-4 -translate-x-1/2 -translate-y-1/2 border border-acid bg-ink shadow-accent" />
              </motion.div>
            </div>
          </div>
          <div className="col-span-4 grid gap-8 md:col-span-7">
            {processSteps.map((step, index) => (
              <ScrollReveal
                className="grid gap-4 border-t border-bone/10 pt-8 sm:grid-cols-[96px_1fr]"
                delay={index * 0.05}
                key={step.id}
              >
                <p className="font-mono text-xs uppercase tracking-[0.24em] text-acid">
                  {step.id}
                </p>
                <div>
                  <h3 className="text-4xl font-semibold uppercase leading-none text-bone sm:text-6xl">
                    {step.title}
                  </h3>
                  <p className="mt-4 max-w-xl text-sm leading-6 text-muted">{step.detail}</p>
                </div>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
