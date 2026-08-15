import { CSSProperties, ReactNode } from "react";
import { clsx } from "clsx";

type BrowserFrameProps = {
  children: ReactNode;
  title: string;
  url?: string;
  accent?: string;
  className?: string;
};

export function BrowserFrame({
  children,
  title,
  url,
  accent = "#B7FF5E",
  className
}: BrowserFrameProps) {
  return (
    <div
      className={clsx(
        "overflow-hidden border border-bone/12 bg-[#08090c] shadow-frame",
        className
      )}
      style={{ "--frame-accent": accent } as CSSProperties}
    >
      <div className="grid grid-cols-[auto_1fr_auto] items-center gap-4 border-b border-bone/10 bg-[#101219]/94 px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full bg-bone/18" />
          <span className="h-2.5 w-2.5 rounded-full bg-bone/12" />
          <span className="h-2.5 w-2.5 rounded-full" style={{ backgroundColor: accent }} />
        </div>
        <div className="truncate border border-bone/10 bg-ink/70 px-3 py-1.5 text-center font-mono text-[10px] uppercase tracking-[0.2em] text-muted">
          {url || title}
        </div>
        <div className="h-2 w-8 bg-bone/10" aria-hidden="true" />
      </div>
      <div className="relative aspect-[16/10] overflow-hidden bg-ink-soft">
        {children}
        <div
          className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover:opacity-100"
          style={{
            background:
              "linear-gradient(115deg, transparent 0%, rgba(255,255,255,0.08) 35%, transparent 70%)"
          }}
          aria-hidden="true"
        />
      </div>
    </div>
  );
}
