"use client";

import Image from "next/image";
import { about, achievement, education, siteConfig, skills } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Reveal } from "@/components/ui/Reveal";

export function About() {
  return (
    <section id="about" className="section" aria-labelledby="about-heading">
      <div className="container grid items-center gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-20">
        <Reveal>
          <div className="relative mx-auto aspect-[4/5] w-full max-w-md overflow-hidden rounded-[2rem]">
            <Image
              src="/img/avatar.png"
              alt={`${siteConfig.fullName} — ${siteConfig.role}`}
              fill
              sizes="(max-width: 768px) 90vw, 380px"
              className="object-cover"
              priority={false}
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink/35 via-transparent to-accent/10"
              aria-hidden
            />
          </div>
        </Reveal>

        <div>
          <p className="eyebrow mb-3">About</p>
          <h2 id="about-heading" className="sr-only">
            About me
          </h2>
          <SplitHeadline
            text="About me"
            as="p"
            className="display mb-8 text-[clamp(2.4rem,6vw,4.5rem)]"
            scrub
          />

          <Reveal delay={0.1}>
            <div className="space-y-5 text-lg leading-relaxed text-ink-soft">
              <p>{about.intro}</p>
              <p>{about.focus}</p>
              <p>{about.extra}</p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="mt-8 space-y-4 border-t border-[color:var(--line)] pt-6 text-sm leading-relaxed">
              <p>
                <span className="eyebrow mr-3">{education.year}</span>
                <span className="font-medium text-ink">{education.degree}</span>
                <span className="text-muted"> · {education.school}</span>
              </p>
              <p>
                <span className="eyebrow mr-3">{achievement.year}</span>
                <span className="font-medium text-ink">
                  {achievement.title}
                </span>
                <span className="text-muted"> · {achievement.org}</span>
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.18}>
            <ul className="mt-8 flex flex-wrap gap-2">
              {skills.map((skill) => (
                <li
                  key={skill}
                  className="rounded-full border border-[color:var(--line)] px-3 py-1 text-xs font-medium text-muted"
                >
                  {skill}
                </li>
              ))}
            </ul>
          </Reveal>

          <Reveal delay={0.2}>
            <dl className="mt-10 grid gap-6 sm:grid-cols-3">
              {about.stats.map((stat) => (
                <div
                  key={stat.label}
                  className="border-t border-[color:var(--line)] pt-4"
                >
                  <dt className="eyebrow mb-2">{stat.label}</dt>
                  <dd className="display text-2xl">{stat.value}</dd>
                </div>
              ))}
            </dl>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
