"use client";

import { motion, useReducedMotion } from "framer-motion";
import { clsx } from "clsx";

type TextRevealProps = {
  text: string;
  className?: string;
  once?: boolean;
};

export function TextReveal({ text, className, once = true }: TextRevealProps) {
  const reduceMotion = useReducedMotion();
  const words = text.split(" ");

  if (reduceMotion) {
    return <span className={className}>{text}</span>;
  }

  return (
    <span className={clsx("inline-flex flex-wrap", className)} aria-label={text}>
      {words.map((word, wordIndex) => (
        <span className="mr-[0.22em] inline-flex overflow-hidden" aria-hidden="true" key={`${word}-${wordIndex}`}>
          {word.split("").map((character, index) => (
            <motion.span
              className="inline-block"
              initial={{ y: "110%", rotate: 2 }}
              whileInView={{ y: "0%", rotate: 0 }}
              viewport={{ once, margin: "-8% 0px" }}
              transition={{
                duration: 0.72,
                delay: wordIndex * 0.05 + index * 0.014,
                ease: [0.16, 1, 0.3, 1]
              }}
              key={`${character}-${index}`}
            >
              {character}
            </motion.span>
          ))}
        </span>
      ))}
    </span>
  );
}
