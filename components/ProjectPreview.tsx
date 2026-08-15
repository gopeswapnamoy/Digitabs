"use client";

import { useInView } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import type { Project } from "@/data/projects";
import { BrowserFrame } from "./BrowserFrame";
import { ImagePreview, PreviewPlaceholder } from "./ImagePreview";
import { VideoPreview } from "./VideoPreview";

type ProjectPreviewProps = {
  project: Project;
  priority?: boolean;
  className?: string;
};

export function ProjectPreview({ project, priority = false, className }: ProjectPreviewProps) {
  const [liveTimedOut, setLiveTimedOut] = useState(false);
  const [liveLoaded, setLiveLoaded] = useState(false);
  const liveLoadedRef = useRef(false);
  const liveKeyRef = useRef<string | null>(null);
  const frameRef = useRef<HTMLDivElement | null>(null);
  const isInView = useInView(frameRef, { margin: "240px 0px 240px 0px" });

  useEffect(() => {
    if (project.previewType !== "live") return;

    const key = project.liveUrl ?? "";
    if (liveKeyRef.current !== key) {
      liveKeyRef.current = key;
      liveLoadedRef.current = false;
      setLiveTimedOut(false);
      setLiveLoaded(false);
    }

    // Lazy iframes only start loading near the viewport, so arm the timeout
    // only once the frame is in view; otherwise every below-the-fold card
    // would fall back to its poster before the embed had a chance to load.
    if (!isInView) return;

    const timeout = window.setTimeout(() => {
      if (!liveLoadedRef.current) setLiveTimedOut(true);
    }, 4200);

    return () => window.clearTimeout(timeout);
  }, [isInView, project.previewType, project.liveUrl]);

  // TEMP TRACE
  useEffect(() => {
    if (project.previewType !== "live") return;
    const w = window as unknown as { __trace?: string[] };
    (w.__trace = w.__trace || []).push(`effect isInView=${isInView} loadedRef=${liveLoadedRef.current} timedOut=${liveTimedOut} loaded=${liveLoaded} url=${project.liveUrl}`);
  }, [isInView, project.previewType, project.liveUrl, liveTimedOut, liveLoaded]);

  const label =
    project.previewType === "live"
      ? project.liveUrl
      : project.previewType === "video"
        ? "local video preview"
        : "image preview";

  return (
    <div ref={frameRef} className="relative h-full w-full">
    <BrowserFrame
      title={project.title}
      url={label}
      accent={project.accent}
      className={className}
    >
      {project.previewType === "live" ? (
        project.liveUrl && !liveTimedOut ? (
          <>
            <iframe
              title={`${project.title} live preview`}
              src={project.liveUrl}
              loading={priority ? "eager" : "lazy"}
              className="h-full w-full border-0"
              sandbox="allow-scripts allow-same-origin allow-forms allow-popups"
              onLoad={() => {
                const w = window as unknown as { __trace?: string[] };
                (w.__trace = w.__trace || []).push("iframe onLoad fired");
                liveLoadedRef.current = true;
                setLiveLoaded(true);
              }}
            />
            {!liveLoaded ? (
              <div className="absolute inset-0 grid place-items-center bg-ink-soft">
                <p className="font-mono text-[10px] uppercase tracking-[0.28em] text-muted">
                  Loading live preview
                </p>
              </div>
            ) : null}
          </>
        ) : project.imageUrl ? (
          <ImagePreview project={project} priority={priority} />
        ) : (
          <PreviewPlaceholder title={project.title} accent={project.accent} />
        )
      ) : project.previewType === "video" ? (
        <VideoPreview project={project} priority={priority} />
      ) : (
        <ImagePreview project={project} priority={priority} />
      )}
    </BrowserFrame>
    </div>
  );
}
