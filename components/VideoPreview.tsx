"use client";

import { motion, useInView, useReducedMotion } from "framer-motion";
import { Play } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { ImagePreview, PreviewPlaceholder } from "./ImagePreview";

type VideoPreviewProps = {
  project: Project;
  priority?: boolean;
};

export function VideoPreview({ project, priority = false }: VideoPreviewProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const isInView = useInView(videoRef, { margin: "240px 0px 240px 0px" });
  const [failed, setFailed] = useState(!project.videoUrl);
  const [loaded, setLoaded] = useState(false);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const video = videoRef.current;
    if (!video || failed || reduceMotion) return;

    if (isInView) {
      void video.play().catch(() => {
        setFailed(true);
      });
    } else {
      video.pause();
    }
  }, [failed, isInView, reduceMotion]);

  if (failed) {
    if (project.imageUrl) {
      return (
        <div className="relative h-full w-full">
          <ImagePreview project={project} priority={priority} />
          <div className="absolute left-4 top-4 flex items-center gap-2 border border-bone/12 bg-ink/70 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-muted backdrop-blur-md">
            <Play className="h-3.5 w-3.5 text-acid" aria-hidden="true" />
            Poster fallback
          </div>
        </div>
      );
    }

    return <PreviewPlaceholder title={project.title} accent={project.accent} />;
  }

  return (
    <div className="relative h-full w-full overflow-hidden" data-cursor="PLAY">
      <motion.video
        ref={videoRef}
        className="h-full w-full object-cover"
        autoPlay={!reduceMotion}
        muted
        loop
        playsInline
        preload={priority ? "auto" : "metadata"}
        poster={project.posterUrl || project.imageUrl}
        onCanPlay={() => setLoaded(true)}
        onError={() => setFailed(true)}
        initial={reduceMotion ? false : { opacity: 0, scale: 1.035 }}
        animate={{ opacity: loaded || reduceMotion ? 1 : 0, scale: 1 }}
        transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
      >
        <source src={project.videoUrl} type="video/mp4" />
      </motion.video>
      <motion.div
        className="pointer-events-none absolute inset-0 bg-black/0"
        whileHover={{ backgroundColor: "rgba(0,0,0,0.12)" }}
        transition={{ duration: 0.25 }}
      />
      <div className="pointer-events-none absolute bottom-4 left-4 flex items-center gap-2 border border-bone/12 bg-ink/55 px-3 py-2 text-[10px] uppercase tracking-[0.22em] text-bone/70 backdrop-blur-md">
        <Play className="h-3.5 w-3.5 text-acid" aria-hidden="true" />
        Cinematic preview
      </div>
    </div>
  );
}
