"use client";

import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { MouseEvent, useRef, useState } from "react";
import { clsx } from "clsx";
import type { Project } from "@/data/projects";
import { ProjectPreview } from "./ProjectPreview";

type ProjectCardProps = {
  project: Project;
  index: number;
  onOpen: (project: Project) => void;
  layout?: "featured" | "wide" | "compact";
};

export function ProjectCard({
  project,
  index,
  onOpen,
  layout = "compact"
}: ProjectCardProps) {
  const ref = useRef<HTMLButtonElement | null>(null);
  const [tilt, setTilt] = useState({ x: 0, y: 0 });
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], layout === "featured" ? [80, -80] : [40, -40]);
  const scale = useTransform(scrollYProgress, [0, 0.55, 1], [0.96, 1, 0.98]);

  const handleMove = (event: MouseEvent<HTMLButtonElement>) => {
    const rect = event.currentTarget.getBoundingClientRect();
    setTilt({
      x: ((event.clientY - rect.top) / rect.height - 0.5) * -5,
      y: ((event.clientX - rect.left) / rect.width - 0.5) * 5
    });
  };

  return (
    <motion.button
      ref={ref}
      type="button"
      className={clsx(
        "group relative block w-full text-left",
        // The grid is 4 columns below md, so each card spans a full row there;
        // the md: spans below restore the staggered desktop layout unchanged.
        "col-span-4",
        layout === "featured" && "md:col-span-8",
        layout === "wide" && "md:col-span-6 md:mt-32",
        layout === "compact" && "md:col-span-5 md:col-start-8"
      )}
      style={{ y, scale }}
      onMouseMove={handleMove}
      onMouseLeave={() => setTilt({ x: 0, y: 0 })}
      onClick={() => onOpen(project)}
      data-cursor="VIEW"
      aria-label={`Explore project ${project.title}`}
    >
      <motion.div
        className="relative"
        animate={{ rotateX: tilt.x, rotateY: tilt.y }}
        transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
        style={{
          transformStyle: "preserve-3d",
          perspective: 1100
        }}
      >
        <motion.div layoutId={`project-frame-${project.slug}`} className="group/preview">
          <ProjectPreview project={project} priority={index === 0} />
        </motion.div>
        <div className="absolute inset-0 border border-bone/0 transition-colors duration-300 group-hover:border-acid/50" />
        <div className="pointer-events-none absolute inset-x-4 bottom-4 translate-y-3 border border-bone/12 bg-ink/72 p-4 opacity-0 backdrop-blur-md transition-all duration-300 ease-kinetic group-hover:translate-y-0 group-hover:opacity-100 sm:inset-x-6 sm:bottom-6">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-acid">
              {project.previewType} preview
            </p>
            <p className="font-mono text-[10px] uppercase tracking-[0.24em] text-bone/65">
              {project.year}
            </p>
          </div>
          <p className="mt-2 text-sm leading-5 text-bone/78">{project.description}</p>
        </div>
      </motion.div>
      <div className="mt-5 grid gap-4 border-t border-bone/10 pt-4 sm:grid-cols-[auto_1fr_auto] sm:items-start">
        <p className="font-mono text-xs text-muted">0{index + 1}</p>
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-acid">
              {project.category}
            </p>
            {project.sample ? (
              <span className="border border-bone/12 px-2 py-1 font-mono text-[9px] uppercase tracking-[0.2em] text-muted">
                Sample data
              </span>
            ) : null}
          </div>
          <h3 className="mt-2 text-3xl font-semibold uppercase leading-none text-bone transition-transform duration-300 group-hover:translate-x-2 sm:text-5xl">
            {project.title}
          </h3>
          <div className="mt-4 flex flex-wrap gap-2">
            {project.technologies.slice(0, 4).map((technology) => (
              <span
                className="border border-bone/10 px-2 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-muted"
                key={technology}
              >
                {technology}
              </span>
            ))}
          </div>
        </div>
        <span className="inline-flex items-center gap-2 text-sm font-semibold uppercase tracking-[0.16em] text-bone">
          Explore
          <ArrowUpRight className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
        </span>
      </div>
    </motion.button>
  );
}
