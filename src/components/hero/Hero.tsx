"use client";

import { siteConfig } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { HeroCraft } from "@/components/hero/HeroCraft";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";
import { useRef } from "react";

registerGsap();

export function Hero() {
  const root = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

      gsap.fromTo(
        el.querySelectorAll("[data-hero-fade]"),
        { autoAlpha: 0, y: 28 },
        {
          autoAlpha: 1,
          y: 0,
          duration: 1,
          stagger: 0.12,
          delay: 0.35,
          ease: "power3.out",
        },
      );
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="noise-panel relative flex items-start pb-14 pt-24 lg:min-h-svh lg:items-center lg:pb-24 lg:pt-24"
    >
      <div className="container relative z-10 grid items-center gap-8 lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)] lg:gap-12">
        <div className="max-w-3xl">
          <p data-hero-fade className="eyebrow mb-6" style={{ opacity: 0 }}>
            {siteConfig.stackLine}
          </p>

          <h1 className="display mb-4 text-[clamp(3.4rem,11vw,8.5rem)] text-ink">
            <SplitHeadline
              text={siteConfig.name}
              as="span"
              className="display"
            />
          </h1>

          <p
            data-hero-fade
            className="mb-8 max-w-xl text-balance text-xl font-medium leading-snug text-ink-soft md:text-2xl"
            style={{ opacity: 0 }}
          >
            {siteConfig.tagline}
          </p>

          <div
            data-hero-fade
            className="flex flex-wrap gap-3"
            style={{ opacity: 0 }}
          >
            <MagneticButton href="#work">View work</MagneticButton>
            <MagneticButton href="#contact" className="magnetic--ghost">
              Let&apos;s talk
            </MagneticButton>
          </div>
        </div>

        <div data-hero-fade style={{ opacity: 0 }}>
          <HeroCraft />
        </div>
      </div>
    </section>
  );
}
