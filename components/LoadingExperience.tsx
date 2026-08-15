"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useState } from "react";

export function LoadingExperience() {
  const [isVisible, setIsVisible] = useState(true);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const timeout = window.setTimeout(() => setIsVisible(false), reduceMotion ? 350 : 1650);
    return () => window.clearTimeout(timeout);
  }, [reduceMotion]);

  return (
    <AnimatePresence>
      {isVisible ? (
        <motion.div
          className="fixed inset-0 z-[90] grid place-items-center bg-ink"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.45, ease: [0.16, 1, 0.3, 1] } }}
          aria-label="Loading Digitabs"
        >
          <div className="relative flex w-[min(84vw,520px)] flex-col items-center gap-8">
            <motion.div
              className="absolute -inset-x-10 top-1/2 h-px bg-bone/10"
              initial={{ scaleX: 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: reduceMotion ? 0.01 : 1.1, ease: [0.19, 1, 0.22, 1] }}
            />
            <motion.p
              className="relative z-10 bg-ink px-6 text-3xl font-semibold tracking-[0.18em] text-bone sm:text-5xl"
              initial={{ y: 20, filter: "blur(12px)", opacity: 0 }}
              animate={{ y: 0, filter: "blur(0px)", opacity: 1 }}
              transition={{ duration: reduceMotion ? 0.01 : 0.7, ease: [0.16, 1, 0.3, 1] }}
            >
              DIGITABS
            </motion.p>
            <div className="h-px w-full overflow-hidden bg-bone/10">
              <motion.div
                className="h-full origin-left bg-acid"
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                transition={{ duration: reduceMotion ? 0.01 : 1.25, ease: [0.19, 1, 0.22, 1] }}
              />
            </div>
          </div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
