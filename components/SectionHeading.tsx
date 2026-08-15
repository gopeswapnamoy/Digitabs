import { clsx } from "clsx";
import { ReactNode } from "react";
import { ScrollReveal } from "./ScrollReveal";

type SectionHeadingProps = {
  eyebrow: string;
  title: ReactNode;
  description?: string;
  counter?: string;
  className?: string;
};

export function SectionHeading({
  eyebrow,
  title,
  description,
  counter,
  className
}: SectionHeadingProps) {
  return (
    <ScrollReveal className={clsx("selection-grid items-end", className)}>
      <div className="col-span-4 md:col-span-3">
        <p className="font-mono text-xs uppercase tracking-[0.28em] text-acid">{eyebrow}</p>
      </div>
      <div className="col-span-4 md:col-span-6">
        <h2 className="text-balance text-5xl font-semibold uppercase leading-[0.9] text-bone sm:text-7xl md:text-8xl">
          {title}
        </h2>
      </div>
      <div className="col-span-4 md:col-span-3">
        {counter ? (
          <p className="mb-4 font-mono text-sm uppercase tracking-[0.18em] text-bone/70">{counter}</p>
        ) : null}
        {description ? (
          <p className="max-w-sm text-sm leading-6 text-muted">{description}</p>
        ) : null}
      </div>
    </ScrollReveal>
  );
}
