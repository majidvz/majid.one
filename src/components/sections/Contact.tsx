"use client";

import { siteConfig } from "@/data/site";
import { SplitHeadline } from "@/components/ui/SplitHeadline";
import { MagneticButton } from "@/components/ui/MagneticButton";
import { Reveal } from "@/components/ui/Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      className="section noise-panel relative overflow-hidden"
      aria-labelledby="contact-heading"
    >
      <div className="container relative z-10">
        <p className="eyebrow mb-4">Have a project in mind?</p>
        <h2 id="contact-heading" className="sr-only">
          Let’s build something great together.
        </h2>
        <SplitHeadline
          text="Let’s build something great together."
          as="p"
          className="display mb-6 max-w-4xl text-[clamp(2.2rem,7vw,5rem)]"
          scrub
        />

        <Reveal>
          <p className="mb-10 max-w-xl text-lg text-ink-soft">
            Tell me what you&apos;re working on. I&apos;ll translate goals into
            design, motion, and solid front-end engineering.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="flex flex-wrap gap-3">
            <MagneticButton href={`mailto:${siteConfig.email}`}>
              {siteConfig.email}
            </MagneticButton>
            <MagneticButton
              href={siteConfig.phoneHref}
              className="magnetic--ghost"
            >
              {siteConfig.phone}
            </MagneticButton>
            <MagneticButton
              href={siteConfig.socials[0].href}
              external
              className="magnetic--ghost"
            >
              LinkedIn
            </MagneticButton>
            <MagneticButton
              href={siteConfig.socials[1].href}
              external
              className="magnetic--ghost"
            >
              GitHub
            </MagneticButton>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
