"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ImageIcon } from "lucide-react";
import { useState } from "react";
import type { Project } from "@/data/projects";

type ImagePreviewProps = {
  project: Project;
  priority?: boolean;
};

export function ImagePreview({ project, priority = false }: ImagePreviewProps) {
  const [failed, setFailed] = useState(!project.imageUrl);
  const reduceMotion = useReducedMotion();

  if (failed) {
    return <PreviewPlaceholder title={project.title} accent={project.accent} />;
  }

  return (
    <motion.img
      src={project.imageUrl}
      alt={`${project.title} preview`}
      className="h-full w-full object-cover"
      loading={priority ? "eager" : "lazy"}
      decoding="async"
      onError={() => setFailed(true)}
      initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: "20%" }}
      transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
    />
  );
}

export function PreviewPlaceholder({
  title,
  accent = "#B7FF5E"
}: {
  title: string;
  accent?: string;
}) {
  return (
    <div className="relative grid h-full w-full place-items-center overflow-hidden bg-[#0b0d12]">
      <div
        className="absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "linear-gradient(rgba(242,242,240,0.07) 1px, transparent 1px), linear-gradient(90deg, rgba(242,242,240,0.05) 1px, transparent 1px)",
          backgroundSize: "52px 52px"
        }}
        aria-hidden="true"
      />
      <div
        className="absolute h-56 w-56 border"
        style={{ borderColor: accent, opacity: 0.35 }}
        aria-hidden="true"
      />
      <div className="relative z-10 grid place-items-center gap-4 text-center">
        <ImageIcon className="h-8 w-8" style={{ color: accent }} aria-hidden="true" />
        <div>
          <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
            Media placeholder
          </p>
          <p className="mt-2 text-xl font-semibold uppercase text-bone">{title}</p>
        </div>
      </div>
    </div>
  );
}
