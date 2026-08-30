"use client";

import { experience } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { Reveal } from "@/components/ui/Reveal";

export function Experience() {
  return (
    <section
      id="experience"
      className="section bg-bg-elevated"
      aria-labelledby="experience-heading"
    >
      <div className="container">
        <div className="mb-12 flex flex-col gap-4 md:mb-16 md:flex-row md:items-end md:justify-between">
          <div>
            <p className="eyebrow mb-3">Experience</p>
            <h2 id="experience-heading" className="sr-only">
              Where I&apos;ve worked
            </h2>
            <SplitHeadline
              text="Work Experience"
              as="p"
              className="display text-[clamp(2.4rem,6vw,4.5rem)]"
              scrub
            />
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-muted md:text-base">
            Product teams in Tehran, Sari, London, and Cologne — web, mini apps,
            and mobile.
          </p>
        </div>

        <ol className="space-y-6">
          {experience.map((job, index) => (
            <li key={job.company}>
              <Reveal delay={index * 0.06} y={32}>
                <article className="rounded-[1.75rem] border border-[color:var(--line)] bg-bg p-6 md:p-8">
                  <div className="mb-4 flex flex-col gap-2 md:flex-row md:items-baseline md:justify-between">
                    <div>
                      <h3 className="display text-2xl md:text-3xl">
                        {job.company}
                      </h3>
                      <p className="mt-1 font-medium text-ink-soft">
                        {job.role}
                      </p>
                    </div>
                    <div className="text-sm text-muted md:text-right">
                      <p>{job.period}</p>
                      <p>{job.place}</p>
                    </div>
                  </div>
                  <p className="mb-5 max-w-3xl leading-relaxed text-ink-soft">
                    {job.summary}
                  </p>
                  <ul className="grid gap-2 text-sm text-ink-soft md:grid-cols-2">
                    {job.highlights.map((item) => (
                      <li key={item} className="flex gap-2">
                        <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
