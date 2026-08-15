"use client";

import { useState } from "react";
import type { Project } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";
import { ProjectModal } from "./ProjectModal";
import { SectionHeading } from "./SectionHeading";
import { ScrollReveal } from "./ScrollReveal";

type PortfolioSectionProps = {
  projects: Project[];
};

export function PortfolioSection({ projects }: PortfolioSectionProps) {
  const [activeProject, setActiveProject] = useState<Project | null>(null);

  const getLayout = (index: number): "featured" | "wide" | "compact" => {
    if (index === 0) return "featured";
    if (index % 2 === 1) return "wide";
    return "compact";
  };

  return (
    <section id="work" className="relative z-10 px-4 py-24 sm:px-6 md:px-8 md:py-36">
      <div className="mx-auto max-w-[1680px]">
        <SectionHeading
          eyebrow="Selected Work"
          title="Selected Work"
          counter={`${String(projects.length).padStart(2, "0")} Projects`}
          description="A data-driven preview gallery built to support live websites, local video, or still image captures without changing the card structure."
        />

        <ScrollReveal className="selection-grid mt-16 gap-y-20 md:mt-28 md:gap-y-28">
          {projects.map((project, index) => (
            <ProjectCard
              project={project}
              index={index}
              layout={getLayout(index)}
              onOpen={setActiveProject}
              key={project.slug}
            />
          ))}
        </ScrollReveal>
      </div>

      <ProjectModal
        project={activeProject}
        projects={projects}
        onClose={() => setActiveProject(null)}
        onSelect={setActiveProject}
      />
    </section>
  );
}
