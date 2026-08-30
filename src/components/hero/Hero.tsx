"use client";

import dynamic from "next/dynamic";
import { siteConfig } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";
import { useRef } from "react";

registerGsap();

const HeroScene = dynamic(
  () => import("@/components/hero/HeroScene").then((m) => m.HeroScene),
  { ssr: false },
);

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
          delay: 0.55,
          ease: "power3.out",
        },
      );

      gsap.to(el.querySelector("[data-hero-scene]"), {
        yPercent: 18,
        ease: "none",
        scrollTrigger: {
          trigger: el,
          start: "top top",
          end: "bottom top",
          scrub: true,
        },
      });
    },
    { scope: root },
  );

  return (
    <section
      ref={root}
      id="top"
      className="noise-panel relative flex min-h-[100svh] items-end overflow-hidden pb-16 pt-28 md:items-center md:pb-24 md:pt-24"
    >
      <div
        data-hero-scene
        className="pointer-events-none absolute inset-y-0 right-[-8%] top-[8%] h-[70%] w-[90%] opacity-90 md:right-[-4%] md:top-[5%] md:h-[88%] md:w-[55%]"
      >
        <HeroScene />
      </div>

      <div className="container relative z-10 grid gap-10 md:grid-cols-[minmax(0,1.1fr)_minmax(0,0.9fr)] md:items-end">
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

        <aside
          data-hero-fade
          className="hidden max-w-sm justify-self-end border-l border-line pl-6 text-sm leading-relaxed text-muted md:block"
          style={{ opacity: 0 }}
        >
          <p>
            Front-end developer with 5+ years shipping React, Next.js, and
            TypeScript products — web apps, landing pages, Telegram mini
            apps, and React Native.
          </p>
        </aside>
      </div>
    </section>
  );
}
