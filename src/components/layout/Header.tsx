"use client";

import { useEffect, useState } from "react";
import { siteConfig } from "@/data/site";
import { MagneticButton } from "@/components/ui/MagneticButton";
import clsx from "clsx";

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={clsx(
        "fixed inset-x-0 top-0 z-40 transition-[background,backdrop-filter,border-color] duration-400",
        scrolled
          ? "border-b border-line bg-bg/80 backdrop-blur-xl"
          : "border-b border-transparent bg-transparent",
      )}
    >
      <div className="container flex h-16 items-center justify-between md:h-20">
        <a href="#top" className="display text-lg tracking-tight md:text-xl">
          {siteConfig.name}
        </a>

        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary">
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="hidden md:block">
          <MagneticButton href={`mailto:${siteConfig.email}`} className="!min-h-11 !px-5 text-sm">
            Email me
          </MagneticButton>
        </div>

        <button
          type="button"
          className="relative z-50 flex h-10 w-10 flex-col items-center justify-center gap-1.5 md:hidden"
          aria-expanded={open}
          aria-label="Toggle menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span
            className={clsx(
              "block h-0.5 w-5 bg-ink transition-transform",
              open && "translate-y-2 rotate-45",
            )}
          />
          <span
            className={clsx(
              "block h-0.5 w-5 bg-ink transition-opacity",
              open && "opacity-0",
            )}
          />
          <span
            className={clsx(
              "block h-0.5 w-5 bg-ink transition-transform",
              open && "-translate-y-2 -rotate-45",
            )}
          />
        </button>
      </div>

      <div
        className={clsx(
          "fixed inset-0 z-40 bg-bg/95 backdrop-blur-xl transition-opacity md:hidden",
          open ? "pointer-events-auto opacity-100" : "pointer-events-none opacity-0",
        )}
      >
        <nav
          className="container flex h-full flex-col justify-center gap-6"
          aria-label="Mobile"
        >
          {siteConfig.nav.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="display text-4xl"
              onClick={() => setOpen(false)}
            >
              {item.label}
            </a>
          ))}
        </nav>
      </div>
    </header>
  );
}
