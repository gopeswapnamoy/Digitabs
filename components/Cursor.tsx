"use client";

import { AnimatePresence, motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect, useState } from "react";

const cursorConfig: Record<string, { label: string; scale: number }> = {
  VIEW: { label: "VIEW", scale: 3.4 },
  PLAY: { label: "PLAY", scale: 3.4 },
  OPEN: { label: "OPEN", scale: 3.2 },
  DRAG: { label: "DRAG", scale: 3.4 },
  "LET'S TALK": { label: "LET'S TALK", scale: 4.4 }
};

export function Cursor() {
  const [mounted, setMounted] = useState(false);
  const [label, setLabel] = useState("");
  const [scale, setScale] = useState(1);
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const smoothX = useSpring(x, { stiffness: 320, damping: 34, mass: 0.45 });
  const smoothY = useSpring(y, { stiffness: 320, damping: 34, mass: 0.45 });

  useEffect(() => {
    const finePointer = window.matchMedia("(pointer: fine)").matches;
    if (!finePointer) return;

    setMounted(true);
    document.documentElement.classList.add("cursor-enabled");

    const handleMove = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };

    const handleOver = (event: MouseEvent) => {
      const target = event.target as HTMLElement | null;
      const cursorTarget = target?.closest<HTMLElement>("[data-cursor]");
      const next = cursorTarget?.dataset.cursor ?? "";
      const config = cursorConfig[next];
      setLabel(config?.label ?? "");
      setScale(config?.scale ?? (next ? 2.4 : 1));
    };

    const handleOut = (event: MouseEvent) => {
      const related = event.relatedTarget as HTMLElement | null;
      const target = event.target as HTMLElement | null;
      if (target?.closest("[data-cursor]") && !related?.closest("[data-cursor]")) {
        setLabel("");
        setScale(1);
      }
    };

    window.addEventListener("pointermove", handleMove);
    document.addEventListener("mouseover", handleOver);
    document.addEventListener("mouseout", handleOut);

    return () => {
      window.removeEventListener("pointermove", handleMove);
      document.removeEventListener("mouseover", handleOver);
      document.removeEventListener("mouseout", handleOut);
      document.documentElement.classList.remove("cursor-enabled");
    };
  }, [x, y]);

  if (!mounted) return null;

  return (
    <motion.div
      className="pointer-events-none fixed left-0 top-0 z-[95] hidden h-4 w-4 rounded-full border border-bone/35 bg-bone/85 mix-blend-difference md:block"
      style={{
        x: smoothX,
        y: smoothY,
        translateX: "-50%",
        translateY: "-50%",
        scale
      }}
      transition={{ duration: 0.16 }}
      aria-hidden="true"
    >
      <AnimatePresence>
        {label ? (
          <motion.span
            className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 whitespace-nowrap text-[4px] font-bold tracking-[0.08em] text-black"
            initial={{ opacity: 0, scale: 0.7 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.7 }}
          >
            {label}
          </motion.span>
        ) : null}
      </AnimatePresence>
    </motion.div>
  );
}
