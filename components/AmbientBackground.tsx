"use client";

import { motion, useScroll, useTransform } from "framer-motion";

export function AmbientBackground() {
  const { scrollYProgress } = useScroll();
  const gridY = useTransform(scrollYProgress, [0, 1], ["0%", "18%"]);
  const fieldOpacity = useTransform(scrollYProgress, [0, 0.35, 1], [0.75, 0.34, 0.52]);

  return (
    <>
      <motion.div
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-0"
        style={{ opacity: fieldOpacity }}
      >
        <motion.div
          className="absolute inset-0"
          style={{
            y: gridY,
            backgroundImage:
              "linear-gradient(rgba(242,242,240,0.055) 1px, transparent 1px), linear-gradient(90deg, rgba(242,242,240,0.045) 1px, transparent 1px)",
            backgroundSize: "clamp(48px, 7vw, 112px) clamp(48px, 7vw, 112px)",
            maskImage:
              "radial-gradient(circle at 50% 25%, black 0%, transparent 68%)"
          }}
        />
        <motion.div
          className="absolute inset-0"
          animate={{
            backgroundPosition: ["0% 0%", "100% 50%", "0% 0%"]
          }}
          transition={{
            duration: 22,
            repeat: Infinity,
            ease: "linear"
          }}
          style={{
            background:
              "linear-gradient(115deg, rgba(183,255,94,0.08), transparent 24%, rgba(110,243,214,0.07) 58%, transparent 80%)",
            backgroundSize: "220% 220%",
            maskImage:
              "linear-gradient(180deg, black 0%, transparent 72%)"
          }}
        />
      </motion.div>
      <div className="noise-overlay" aria-hidden="true" />
    </>
  );
}
