"use client";

import {
  motion,
  MotionValue,
  useMotionValue,
  useReducedMotion,
  useScroll,
  useTransform
} from "framer-motion";
import { ArrowDown } from "lucide-react";
import { MouseEvent, useMemo, useState } from "react";
import { HeroField } from "./HeroField";
import { MagneticButton } from "./MagneticButton";
import { Marquee } from "./Marquee";

const kineticWords = ["DESIGN", "DEVELOPMENT", "MOTION", "EXPERIENCE", "STRATEGY"];

export function Hero() {
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll();
  const heroY = useTransform(scrollYProgress, [0, 0.22], ["0%", "15%"]);
  const heroOpacity = useTransform(scrollYProgress, [0, 0.18], [1, 0.28]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const [activeWord, setActiveWord] = useState(0);

  const lines = useMemo(() => ["WE BUILD", "DIGITAL", "EXPERIENCES."], []);

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    mouseX.set((event.clientX - rect.left) / rect.width - 0.5);
    mouseY.set((event.clientY - rect.top) / rect.height - 0.5);
  };

  return (
    <section
      id="top"
      className="relative isolate min-h-[100svh] overflow-hidden px-4 pt-28 sm:px-6 md:px-8 md:pt-36"
      onMouseMove={handleMove}
    >
      <div className="absolute inset-0 z-0 opacity-90">
        <HeroField />
      </div>
      <motion.div
        className="relative z-10 mx-auto grid min-h-[calc(100svh-7rem)] max-w-[1680px] grid-rows-[1fr_auto] gap-10"
        style={{ y: heroY, opacity: heroOpacity }}
      >
        <div className="selection-grid content-center gap-y-8">
          <div className="col-span-4 md:col-span-12">
            <h1 className="text-[clamp(2.45rem,12vw,14rem)] font-semibold uppercase leading-[0.76] text-bone">
              {lines.map((line, lineIndex) => (
                <HeroLine
                  line={line}
                  lineIndex={lineIndex}
                  mouseX={mouseX}
                  mouseY={mouseY}
                  reduceMotion={Boolean(reduceMotion)}
                  key={line}
                />
              ))}
            </h1>
          </div>
          <div className="col-span-4 hidden md:col-span-5 md:block xl:col-span-3">
            <motion.div
              className="max-w-[190px] border-l border-acid/50 pl-4 font-mono text-[11px] uppercase leading-5 tracking-[0.22em] text-muted"
              initial={reduceMotion ? false : { opacity: 0, x: -18 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8, delay: 0.7 }}
            >
              Creator identity
              <br />
              DIGITABS
              <br />
              23.1765 N / 75.7885 E
            </motion.div>
          </div>
          <div className="col-span-4 flex flex-col justify-end gap-6 md:col-span-7 xl:col-span-3 xl:col-start-10">
            <motion.div
              className="ml-auto hidden h-40 w-40 place-items-center border border-bone/12 text-center font-mono text-[10px] uppercase tracking-[0.24em] text-muted md:grid"
              animate={reduceMotion ? undefined : { rotate: 360 }}
              transition={{ duration: 28, repeat: Infinity, ease: "linear" }}
              data-cursor="DRAG"
            >
              <span className="text-acid">Signal</span>
              <span>{kineticWords[activeWord]}</span>
            </motion.div>
            <MagneticButton href="#work" cursorLabel="VIEW" className="w-full md:w-auto">
              Explore Work
            </MagneticButton>
          </div>
        </div>

        <div className="grid gap-5 pb-6 md:grid-cols-[1fr_auto_1fr] md:items-end md:pb-8">
          <Marquee items={kineticWords} className="order-2 md:order-1" />
          <button
            type="button"
            className="order-1 mx-auto grid h-14 w-14 place-items-center border border-bone/12 text-bone/70 transition-colors duration-300 hover:border-acid hover:text-acid md:order-2"
            onClick={() => {
              setActiveWord((index) => (index + 1) % kineticWords.length);
              document.querySelector("#work")?.scrollIntoView({ behavior: "smooth" });
            }}
            data-cursor="VIEW"
            aria-label="Scroll to selected work"
          >
            <ArrowDown className="h-5 w-5" aria-hidden="true" />
          </button>
          <p className="order-3 max-w-sm justify-self-end text-sm leading-6 text-muted">
            Premium web design and development for brands that need their digital presence to feel built, not assembled.
          </p>
        </div>
      </motion.div>
    </section>
  );
}

type HeroLineProps = {
  line: string;
  lineIndex: number;
  mouseX: MotionValue<number>;
  mouseY: MotionValue<number>;
  reduceMotion: boolean;
};

function HeroLine({ line, lineIndex, mouseX, mouseY, reduceMotion }: HeroLineProps) {
  const x = useTransform(mouseX, [-0.5, 0.5], [lineIndex * -8, lineIndex * 8]);
  const y = useTransform(mouseY, [-0.5, 0.5], [lineIndex * -4, lineIndex * 4]);

  return (
    <span className="block overflow-hidden">
      <motion.span
        className="inline-block will-change-transform"
        initial={reduceMotion ? false : { y: "108%", rotate: 3, filter: "blur(16px)" }}
        animate={{ y: "0%", rotate: 0, filter: "blur(0px)" }}
        transition={{
          duration: 1.08,
          delay: 0.2 + lineIndex * 0.12,
          ease: [0.16, 1, 0.3, 1]
        }}
        style={reduceMotion ? undefined : { x, y }}
      >
        {line}
      </motion.span>
    </span>
  );
}
