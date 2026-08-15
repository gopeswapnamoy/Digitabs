"use client";

import { AnimatePresence, motion } from "framer-motion";
import { X } from "lucide-react";
import { useEffect } from "react";
import type { Project } from "@/data/projects";
import { ProjectCaseStudy } from "./ProjectCaseStudy";

type ProjectModalProps = {
  project: Project | null;
  projects: Project[];
  onClose: () => void;
  onSelect: (project: Project) => void;
};

export function ProjectModal({ project, projects, onClose, onSelect }: ProjectModalProps) {
  useEffect(() => {
    if (!project) return;
    const original = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };

    document.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = original;
      document.removeEventListener("keydown", onKeyDown);
    };
  }, [onClose, project]);

  const activeIndex = project ? projects.findIndex((item) => item.slug === project.slug) : -1;
  const nextProject = projects[(activeIndex + 1 + projects.length) % projects.length];

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[80] overflow-y-auto bg-ink text-bone"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          data-lenis-prevent
          role="dialog"
          aria-modal="true"
          aria-label={`${project.title} project details`}
        >
          <motion.div
            className="pointer-events-none fixed inset-0 z-0"
            style={{
              background: `linear-gradient(135deg, ${project.accent}16, transparent 34%, rgba(242,242,240,0.03))`
            }}
            aria-hidden="true"
          />
          <div className="sticky top-0 z-20 flex justify-end px-4 pt-4 sm:px-6 md:px-8">
            <button
              type="button"
              className="grid h-12 w-12 place-items-center border border-bone/14 bg-ink/78 text-bone backdrop-blur-md transition-colors duration-300 hover:border-acid hover:text-acid"
              onClick={onClose}
              data-cursor="OPEN"
              aria-label="Close project"
            >
              <X className="h-5 w-5" />
            </button>
          </div>
          <ProjectCaseStudy
            project={project}
            nextProject={nextProject}
            onNext={() => onSelect(nextProject)}
          />
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}
