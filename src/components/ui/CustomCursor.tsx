"use client";

import { useEffect, useRef } from "react";
import { gsap, registerGsap } from "@/lib/gsap";
import { useReducedMotion } from "@/hooks/useReducedMotion";

registerGsap();

export function CustomCursor() {
  const dot = useRef<HTMLDivElement>(null);
  const ring = useRef<HTMLDivElement>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    if (reduced) return;
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const d = dot.current;
    const r = ring.current;
    if (!d || !r) return;

    const move = (e: MouseEvent) => {
      gsap.to(d, { x: e.clientX, y: e.clientY, duration: 0.12, ease: "power2.out" });
      gsap.to(r, { x: e.clientX, y: e.clientY, duration: 0.35, ease: "power3.out" });
    };

    const down = () => gsap.to(r, { scale: 0.7, duration: 0.2 });
    const up = () => gsap.to(r, { scale: 1, duration: 0.3 });

    const over = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("a, button")) {
        gsap.to(r, { scale: 1.8, borderColor: "#0f766e", duration: 0.25 });
      }
    };
    const out = (e: Event) => {
      const t = e.target as HTMLElement | null;
      if (t?.closest("a, button")) {
        gsap.to(r, { scale: 1, borderColor: "rgba(18,22,28,0.35)", duration: 0.25 });
      }
    };

    window.addEventListener("mousemove", move);
    window.addEventListener("mousedown", down);
    window.addEventListener("mouseup", up);
    document.addEventListener("mouseover", over);
    document.addEventListener("mouseout", out);

    return () => {
      window.removeEventListener("mousemove", move);
      window.removeEventListener("mousedown", down);
      window.removeEventListener("mouseup", up);
      document.removeEventListener("mouseover", over);
      document.removeEventListener("mouseout", out);
    };
  }, [reduced]);

  if (reduced) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-[60] hidden md:block" aria-hidden>
      <div
        ref={dot}
        className="absolute left-0 top-0 h-1.5 w-1.5 -translate-x-1/2 -translate-y-1/2 rounded-full bg-accent"
      />
      <div
        ref={ring}
        className="absolute left-0 top-0 h-9 w-9 -translate-x-1/2 -translate-y-1/2 rounded-full border border-[rgba(18,22,28,0.35)]"
      />
    </div>
  );
}
