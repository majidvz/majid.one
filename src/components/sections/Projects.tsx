"use client";

import { useRef, type MouseEvent, type ReactNode } from "react";
import { projects } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Reveal } from "@/components/ui/Reveal";
import { gsap, registerGsap } from "@/lib/gsap";

registerGsap();

export function Projects() {
  return (
    <section id="work" className="section" aria-labelledby="work-heading">
      <div className="container">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Projects</p>
            <h2 id="work-heading" className="sr-only">
              Latest Projects
            </h2>
            <SplitHeadline
              text="Latest Projects"
              as="p"
              className="display text-[clamp(2.4rem,6vw,4.5rem)]"
              scrub
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base">
            Brand landings, Telegram mini apps, and product interfaces shipped
            for real teams.
          </p>
        </div>

        <ul className="divide-y divide-[color:var(--line)] border-y border-[color:var(--line)]">
          {projects.map((project, index) => (
            <ProjectRow key={project.title} project={project} index={index} />
          ))}
        </ul>
      </div>
    </section>
  );
}

function ProjectRow({
  project,
  index,
}: {
  project: (typeof projects)[number];
  index: number;
}) {
  const inner = useRef<HTMLDivElement>(null);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    const el = inner.current;
    if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      return;
    }
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    gsap.to(el, {
      rotateY: px * 8,
      rotateX: -py * 6,
      y: -4,
      duration: 0.45,
      ease: "power2.out",
      transformPerspective: 900,
    });
  };

  const onLeave = () => {
    const el = inner.current;
    if (!el) return;
    gsap.to(el, {
      rotateY: 0,
      rotateX: 0,
      y: 0,
      duration: 0.7,
      ease: "power3.out",
    });
  };

  const body = (
    <div
      ref={inner}
      className="project-card__inner grid gap-4 md:grid-cols-[1fr_1.4fr_auto] md:items-center md:gap-8"
    >
      <div>
        <p className="eyebrow mb-2">{project.year}</p>
        <h3 className="display text-3xl transition-colors group-hover:text-accent md:text-4xl">
          {project.title}
        </h3>
      </div>
      <p className="max-w-xl text-ink-soft">{project.summary}</p>
      <div className="flex flex-wrap gap-2 md:justify-end">
        {project.tags.map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-medium text-muted"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );

  return (
    <li>
      <Reveal delay={index * 0.05} y={36}>
        <ProjectShell
          href={"href" in project ? project.href : undefined}
          onMove={onMove}
          onLeave={onLeave}
        >
          {body}
        </ProjectShell>
      </Reveal>
    </li>
  );
}

function ProjectShell({
  href,
  children,
  onMove,
  onLeave,
}: {
  href?: string;
  children: ReactNode;
  onMove: (e: MouseEvent<HTMLElement>) => void;
  onLeave: () => void;
}) {
  const className = "project-card group block py-8 md:py-10";

  if (href) {
    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        onMouseMove={onMove}
        onMouseLeave={onLeave}
      >
        {children}
      </a>
    );
  }

  return (
    <div className={className} onMouseMove={onMove} onMouseLeave={onLeave}>
      {children}
    </div>
  );
}
