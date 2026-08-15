"use client";

import { ArrowUpRight } from "lucide-react";
import { clsx } from "clsx";
import Link from "next/link";
import { MouseEvent, ReactNode, useRef, useState } from "react";

type MagneticButtonProps = {
  children: ReactNode;
  className?: string;
  icon?: boolean;
  href?: string;
  cursorLabel?: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
  type?: "button" | "submit" | "reset";
};

export function MagneticButton({
  children,
  className,
  icon = true,
  cursorLabel = "OPEN",
  href,
  target,
  rel,
  onClick,
  type = "button",
  ...props
}: MagneticButtonProps) {
  const ref = useRef<HTMLAnchorElement | HTMLButtonElement | null>(null);
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const setElement = (element: HTMLAnchorElement | HTMLButtonElement | null) => {
    ref.current = element;
  };

  const handleMove = (event: MouseEvent<HTMLElement>) => {
    const element = ref.current;
    if (!element || window.matchMedia("(pointer: coarse)").matches) return;
    const rect = element.getBoundingClientRect();
    setPosition({
      x: (event.clientX - rect.left - rect.width / 2) * 0.18,
      y: (event.clientY - rect.top - rect.height / 2) * 0.18
    });
  };

  const classNames = clsx(
    "group relative inline-flex min-h-12 items-center justify-center overflow-hidden border border-bone/20 px-5 py-3 text-sm font-semibold uppercase text-bone transition-[border-color,color,transform] duration-300 ease-kinetic hover:border-acid hover:text-ink focus-visible:outline-acid sm:px-6",
    className
  );

  const content = (
    <>
      <span
        className="absolute inset-0 origin-left scale-x-0 bg-acid transition-transform duration-500 ease-expo group-hover:scale-x-100"
        aria-hidden="true"
      />
      <span className="relative z-10 flex items-center gap-3">
        {children}
        {icon ? (
          <ArrowUpRight
            className="h-4 w-4 transition-transform duration-300 ease-kinetic group-hover:translate-x-1 group-hover:-translate-y-1"
            strokeWidth={1.8}
            aria-hidden="true"
          />
        ) : null}
      </span>
    </>
  );

  if (href) {
    return (
      <Link
        ref={setElement}
        href={href}
        target={target}
        rel={rel}
        className={classNames}
        data-cursor={cursorLabel}
        onMouseMove={handleMove}
        onMouseLeave={() => setPosition({ x: 0, y: 0 })}
        style={{
          transform: `translate3d(${position.x}px, ${position.y}px, 0)`
        }}
        {...props}
      >
        {content}
      </Link>
    );
  }

  return (
    <button
      ref={setElement}
      type={type}
      className={classNames}
      data-cursor={cursorLabel}
      onClick={onClick}
      onMouseMove={handleMove}
      onMouseLeave={() => setPosition({ x: 0, y: 0 })}
      style={{
        transform: `translate3d(${position.x}px, ${position.y}px, 0)`
      }}
      {...props}
    >
      {content}
    </button>
  );
}
