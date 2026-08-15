"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { siteConfig } from "@/lib/site";

export function Footer() {
  const links = [
    { label: "Instagram", href: siteConfig.instagram },
    { label: "Email", href: `mailto:${siteConfig.email}` },
    { label: "LinkedIn", href: siteConfig.linkedin }
  ];

  return (
    <footer className="relative z-10 px-4 pb-8 sm:px-6 md:px-8">
      <div className="mx-auto max-w-[1680px] border-t border-bone/10 pt-8">
        <div className="grid gap-10 md:grid-cols-[1fr_auto] md:items-end">
          <div>
            <p className="text-3xl font-semibold uppercase tracking-[0.04em] text-bone">
              DIGITABS
            </p>
            <div className="mt-5 flex flex-wrap gap-4">
              {links.map((link) => (
                <Link
                  href={link.href}
                  className="group relative text-sm uppercase tracking-[0.18em] text-muted transition-colors hover:text-bone"
                  target={link.href.startsWith("http") ? "_blank" : undefined}
                  rel={link.href.startsWith("http") ? "noreferrer" : undefined}
                  data-cursor="OPEN"
                  key={link.label}
                >
                  {link.label}
                  <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-acid transition-transform duration-300 group-hover:scale-x-100" />
                </Link>
              ))}
            </div>
          </div>
          <div className="grid gap-4 text-left md:text-right">
            <div className="flex items-center gap-3 md:justify-end">
              <motion.span
                className="h-2.5 w-2.5 bg-acid"
                animate={{ opacity: [0.35, 1, 0.35] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
                aria-hidden="true"
              />
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-bone/70">
                Available for select projects
              </p>
            </div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
              Copyright 2026 DIGITABS
            </p>
          </div>
        </div>
      </div>
    </footer>
  );
}
