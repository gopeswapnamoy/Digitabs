"use client";

import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import { Menu, X } from "lucide-react";
import Link from "next/link";
import { useEffect, useState } from "react";

const navItems = [
  { label: "Work", href: "#work" },
  { label: "Services", href: "#services" },
  { label: "About", href: "#about" },
  { label: "Contact", href: "#contact" }
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [active, setActive] = useState("work");
  const { scrollY } = useScroll();
  const compact = useTransform(scrollY, [0, 220], [0, 1]);
  const headerY = useTransform(compact, [0, 1], [0, -4]);
  const brandScale = useTransform(compact, [0, 1], [1, 0.92]);
  const navScale = useTransform(compact, [0, 1], [1, 0.88]);
  const navPaddingLeft = useTransform(compact, [0, 1], [0, 10]);
  const navPaddingRight = useTransform(compact, [0, 1], [0, 10]);

  useEffect(() => {
    const sections = navItems
      .map((item) => document.querySelector(item.href))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];

        if (visible?.target.id) {
          setActive(visible.target.id);
        }
      },
      { rootMargin: "-35% 0px -50% 0px", threshold: [0.08, 0.3, 0.6] }
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, []);

  const handleMobileClick = () => setMobileOpen(false);

  return (
    <>
      <motion.header
        className="fixed left-0 right-0 top-0 z-50 hidden px-6 pt-5 md:block"
        style={{
          y: headerY
        }}
      >
        <motion.nav
          className="mx-auto flex max-w-[1680px] items-start justify-between"
          style={{
            paddingLeft: navPaddingLeft,
            paddingRight: navPaddingRight
          }}
          aria-label="Primary navigation"
        >
          <Link
            href="#top"
            className="group relative block overflow-hidden text-sm font-semibold tracking-[0.24em] text-bone"
            data-cursor="OPEN"
          >
            <motion.span
              className="block border border-bone/12 bg-ink/72 px-4 py-3 backdrop-blur-md transition-colors group-hover:border-acid/60"
              style={{
                scale: brandScale
              }}
            >
              DIGITABS
            </motion.span>
          </Link>
          <motion.div
            className="grid gap-2 border border-bone/12 bg-ink/64 p-2 backdrop-blur-md"
            style={{
              scale: navScale
            }}
          >
            {navItems.map((item) => {
              const isActive = active === item.href.slice(1);
              return (
                <Link
                  className="group relative min-w-32 overflow-hidden px-3 py-2 text-right text-xs font-medium uppercase tracking-[0.24em] text-muted transition-colors duration-300 hover:text-bone"
                  href={item.href}
                  data-cursor="OPEN"
                  key={item.href}
                >
                  <motion.span
                    className="absolute inset-y-1 right-1 w-px bg-acid"
                    initial={false}
                    animate={{ scaleY: isActive ? 1 : 0, opacity: isActive ? 1 : 0 }}
                    transition={{ duration: 0.28, ease: [0.16, 1, 0.3, 1] }}
                  />
                  <span className="relative z-10">{item.label}</span>
                </Link>
              );
            })}
          </motion.div>
        </motion.nav>
      </motion.header>

      <header className="fixed inset-x-0 top-0 z-50 px-4 pt-4 md:hidden">
        <nav className="flex items-center justify-between border border-bone/12 bg-ink/76 px-3 py-3 backdrop-blur-md" aria-label="Mobile navigation">
          <Link href="#top" className="text-xs font-semibold tracking-[0.22em]">
            DIGITABS
          </Link>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center border border-bone/12 text-bone"
            onClick={() => setMobileOpen((value) => !value)}
            aria-label={mobileOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={mobileOpen}
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </nav>
      </header>

      <AnimatePresence>
        {mobileOpen ? (
          <motion.div
            className="fixed inset-0 z-40 bg-ink/96 px-4 pb-8 pt-24 backdrop-blur-md md:hidden"
            initial={{ clipPath: "inset(0 0 100% 0)" }}
            animate={{ clipPath: "inset(0 0 0% 0)" }}
            exit={{ clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          >
            <div className="grid h-full grid-rows-[1fr_auto]">
              <div className="grid content-center gap-4">
                {navItems.map((item, index) => (
                  <motion.div
                    key={item.href}
                    initial={{ y: 24, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    transition={{ delay: 0.08 + index * 0.05, duration: 0.5 }}
                  >
                    <Link
                      className="flex items-center justify-between border-b border-bone/12 py-5 text-4xl font-semibold uppercase"
                      href={item.href}
                      onClick={handleMobileClick}
                    >
                      {item.label}
                      <span className="font-mono text-xs text-acid">0{index + 1}</span>
                    </Link>
                  </motion.div>
                ))}
              </div>
              <p className="max-w-xs text-sm uppercase tracking-[0.22em] text-muted">
                Available for selected websites and digital experiences.
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}
