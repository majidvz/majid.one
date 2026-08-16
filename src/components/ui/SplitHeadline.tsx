"use client";

import { useRef } from "react";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

type Props = {
  text: string;
  as?: "h1" | "h2" | "h3" | "p" | "span";
  className?: string;
  delay?: number;
  scrub?: boolean;
};

export function SplitHeadline({
  text,
  as: Tag = "h2",
  className,
  delay = 0,
  scrub = false,
}: Props) {
  const ref = useRef<HTMLElement>(null);

  useGSAP(
    () => {
      const el = ref.current;
      if (!el) return;

      const words = text.split(" ");
      el.innerHTML = words
        .map(
          (word) =>
            `<span class="split-line"><span class="split-word">${word}&nbsp;</span></span>`,
        )
        .join("");

      const targets = el.querySelectorAll(".split-word");

      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        gsap.set(targets, { yPercent: 0, autoAlpha: 1 });
        return;
      }

      const tween = {
        yPercent: 0,
        autoAlpha: 1,
        duration: 1.05,
        stagger: 0.06,
        delay,
        ease: "power3.out",
      };

      if (scrub) {
        gsap.fromTo(
          targets,
          { yPercent: 110, autoAlpha: 0 },
          {
            ...tween,
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              end: "top 35%",
              scrub: 1,
            },
          },
        );
      } else {
        gsap.fromTo(targets, { yPercent: 110, autoAlpha: 0 }, tween);
      }
    },
    { dependencies: [text, delay, scrub] },
  );

  return <Tag ref={ref as never} className={className} aria-label={text} />;
}
