"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { TextReveal } from "./TextReveal";

export function AboutSection() {
  const ref = useRef<HTMLElement | null>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const ghostX = useTransform(scrollYProgress, [0, 1], ["-8%", "8%"]);
  const frontX = useTransform(scrollYProgress, [0, 1], ["4%", "-4%"]);

  return (
    <section
      id="about"
      ref={ref}
      className="relative z-10 overflow-hidden px-4 py-28 sm:px-6 md:px-8 md:py-44"
    >
      <motion.p
        className="pointer-events-none absolute left-0 top-10 whitespace-nowrap text-[22vw] font-semibold uppercase leading-none text-bone/[0.025]"
        style={{ x: ghostX }}
        aria-hidden="true"
      >
        DIGITABS
      </motion.p>
      <div className="selection-grid relative mx-auto max-w-[1680px]">
        <div className="col-span-4 md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-acid">Studio</p>
        </div>
        <motion.div className="col-span-4 md:col-span-8" style={{ x: frontX }}>
          <h2 className="text-balance text-[clamp(3.3rem,9vw,10rem)] font-semibold uppercase leading-[0.86] text-bone">
            <TextReveal text="The web should not just look good." />
            <span className="mt-5 block text-bone/34">
              <TextReveal text="It should make people feel something." />
            </span>
          </h2>
          <p className="mt-10 max-w-2xl text-lg leading-8 text-muted">
            Digitabs designs and develops websites as living brand systems: fast enough to trust, cinematic enough to remember, and structured enough to grow after launch.
          </p>
        </motion.div>
        <div className="col-span-4 md:col-span-2">
          <div className="mt-8 border-l border-bone/12 pl-5 font-mono text-[10px] uppercase leading-6 tracking-[0.22em] text-muted md:mt-0">
            Strategy
            <br />
            Interface
            <br />
            Motion
            <br />
            Conversion
          </div>
        </div>
      </div>
    </section>
  );
}
