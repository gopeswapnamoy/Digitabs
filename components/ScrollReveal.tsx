"use client";

import { motion, MotionProps, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";
import { clsx } from "clsx";

type ScrollRevealProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
  y?: number;
} & MotionProps;

export function ScrollReveal({
  children,
  className,
  delay = 0,
  y = 36,
  ...props
}: ScrollRevealProps) {
  const reduceMotion = useReducedMotion();

  return (
    <motion.div
      className={clsx(className)}
      initial={reduceMotion ? false : { y, opacity: 0, filter: "blur(12px)" }}
      whileInView={
        reduceMotion ? undefined : { y: 0, opacity: 1, filter: "blur(0px)" }
      }
      viewport={{ once: true, margin: "-12% 0px" }}
      transition={{ duration: 0.75, delay, ease: [0.16, 1, 0.3, 1] }}
      {...props}
    >
      {children}
    </motion.div>
  );
}
