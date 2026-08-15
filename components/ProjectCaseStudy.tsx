"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";
import type { Project } from "@/data/projects";
import { MagneticButton } from "./MagneticButton";
import { ProjectPreview } from "./ProjectPreview";
import { ScrollReveal } from "./ScrollReveal";

type ProjectCaseStudyProps = {
  project: Project;
  nextProject: Project;
  onNext: () => void;
};

export function ProjectCaseStudy({ project, nextProject, onNext }: ProjectCaseStudyProps) {
  const blocks = [
    ["The Idea", project.narrative.idea],
    ["The Design", project.narrative.design],
    ["The Experience", project.narrative.experience],
    ["Technology", project.narrative.technology],
    ["Outcome", project.outcome]
  ];

  return (
    <article className="relative mx-auto max-w-[1680px] px-4 py-24 sm:px-6 md:px-8 md:py-32">
      <header className="selection-grid gap-y-10">
        <div className="col-span-4 md:col-span-2">
          <p className="font-mono text-xs uppercase tracking-[0.28em] text-acid">Project</p>
          <p className="mt-4 font-mono text-sm text-muted">{project.year}</p>
        </div>
        <div className="col-span-4 md:col-span-7">
          <motion.h2
            layoutId={`project-title-${project.slug}`}
            className="text-balance text-5xl font-semibold uppercase leading-[0.88] text-bone sm:text-7xl md:text-8xl"
          >
            {project.title}
          </motion.h2>
          <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">{project.description}</p>
        </div>
        <div className="col-span-4 md:col-span-3">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-muted">
            {project.category}
          </p>
          <div className="mt-6 flex flex-wrap gap-2">
            {project.technologies.map((technology) => (
              <span
                className="border border-bone/12 px-2.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.16em] text-bone/70"
                key={technology}
              >
                {technology}
              </span>
            ))}
          </div>
          {project.liveUrl ? (
            <MagneticButton
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="mt-8 w-full"
            >
              Open Live
            </MagneticButton>
          ) : null}
        </div>
      </header>

      <motion.div layoutId={`project-frame-${project.slug}`} className="mt-16">
        <ProjectPreview project={project} priority />
      </motion.div>

      <div className="selection-grid mt-20 gap-y-10 md:mt-28">
        {blocks.map(([title, body], index) => (
          <ScrollReveal
            className="col-span-4 border-t border-bone/10 pt-6 md:col-span-6"
            delay={index * 0.04}
            key={title}
          >
            <p className="font-mono text-xs uppercase tracking-[0.24em] text-acid">{title}</p>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-bone/74">{body}</p>
          </ScrollReveal>
        ))}
      </div>

      <ScrollReveal className="mt-20 selection-grid items-end border-y border-bone/10 py-10 md:mt-28">
        <div className="col-span-4 md:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.26em] text-muted">
            Measurable Direction
          </p>
          <div className="mt-6 grid gap-3 sm:grid-cols-3">
            {project.metrics.map((metric) => (
              <div className="border border-bone/10 bg-bone/[0.025] p-4" key={metric}>
                <p className="text-sm font-semibold uppercase leading-5 text-bone">{metric}</p>
              </div>
            ))}
          </div>
        </div>
        <div className="col-span-4 md:col-span-4">
          <button
            type="button"
            className="group flex w-full items-center justify-between border border-bone/14 px-5 py-5 text-left transition-colors duration-300 hover:border-acid hover:bg-acid hover:text-ink"
            onClick={onNext}
            data-cursor="VIEW"
          >
            <span>
              <span className="block font-mono text-[10px] uppercase tracking-[0.24em] opacity-70">
                Next Project
              </span>
              <span className="mt-2 block text-2xl font-semibold uppercase">{nextProject.title}</span>
            </span>
            <ExternalLink className="h-5 w-5 transition-transform duration-300 group-hover:translate-x-1 group-hover:-translate-y-1" />
          </button>
        </div>
      </ScrollReveal>
    </article>
  );
}
