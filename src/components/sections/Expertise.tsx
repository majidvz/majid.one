"use client";

import { expertise } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Reveal } from "@/components/ui/Reveal";
import { useState } from "react";
import clsx from "clsx";
import { gsap, registerGsap } from "@/lib/gsap";

registerGsap();

export function Expertise() {
  const [active, setActive] = useState(0);

  return (
    <section
      id="expertise"
      className="section bg-bg-elevated"
      aria-labelledby="expertise-heading"
    >
      <div className="container">
        <div className="mb-12 md:mb-16">
          <p className="eyebrow mb-3">Expertise</p>
          <h2 id="expertise-heading" className="sr-only">
            How I add value
          </h2>
          <SplitHeadline
            text="How I add value"
            as="p"
            className="display text-[clamp(2.4rem,6vw,4.5rem)]"
            scrub
          />
        </div>

        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr]">
          <ul
            className="flex flex-col gap-2"
            role="tablist"
            aria-label="Expertise areas"
          >
            {expertise.map((item, index) => (
              <li key={item.title}>
                <button
                  type="button"
                  role="tab"
                  aria-selected={active === index}
                  className={clsx(
                    "group flex w-full items-baseline justify-between border-b border-[color:var(--line)] py-5 text-left transition-colors",
                    active === index
                      ? "text-accent"
                      : "text-ink hover:text-accent",
                  )}
                  onClick={() => setActive(index)}
                  onMouseEnter={() => {
                    if (!window.matchMedia("(pointer: fine)").matches) return;
                    setActive(index);
                  }}
                >
                  <span className="display text-2xl md:text-3xl">
                    {item.title}
                  </span>
                  <span className="eyebrow">0{index + 1}</span>
                </button>
              </li>
            ))}
          </ul>

          <Reveal key={active} y={24}>
            <ExpertisePanel index={active} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}

function ExpertisePanel({ index }: { index: number }) {
  const item = expertise[index];

  return (
    <article
      role="tabpanel"
      className="rounded-[1.75rem] border border-[color:var(--line)] bg-bg p-8 md:p-10"
      onMouseMove={(e) => {
        const el = e.currentTarget;
        if (window.matchMedia("(prefers-reduced-motion: reduce)").matches)
          return;
        const rect = el.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        gsap.to(el, {
          rotateY: px * 4,
          rotateX: -py * 3,
          duration: 0.4,
          ease: "power2.out",
          transformPerspective: 900,
        });
      }}
      onMouseLeave={(e) => {
        gsap.to(e.currentTarget, {
          rotateY: 0,
          rotateX: 0,
          duration: 0.6,
          ease: "power3.out",
        });
      }}
    >
      <h3 className="display mb-4 text-3xl">{item.title}</h3>
      <p className="mb-8 max-w-xl text-lg leading-relaxed text-ink-soft">
        {item.body}
      </p>
      <ul className="flex flex-wrap gap-2">
        {item.skills.map((skill) => (
          <li
            key={skill}
            className="rounded-full bg-ink px-3 py-1.5 text-xs font-semibold text-bg-elevated"
          >
            {skill}
          </li>
        ))}
      </ul>
    </article>
  );
}
