"use client";

import { useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { Hero } from "@/components/hero/Hero";
import { Projects } from "@/components/sections/Projects";
import { Experience } from "@/components/sections/Experience";
import { Expertise } from "@/components/sections/Expertise";
import { About } from "@/components/sections/About";
import { Contact } from "@/components/sections/Contact";
import { CustomCursor } from "@/components/ui/CustomCursor";
import { SourceButton } from "@/components/ui/SourceButton";
import { registerGsap, ScrollTrigger } from "@/lib/gsap";

registerGsap();

export function HomePage() {
  useEffect(() => {
    const onResize = () => ScrollTrigger.refresh();
    window.addEventListener("resize", onResize);
    const t = window.setTimeout(() => ScrollTrigger.refresh(), 400);
    return () => {
      window.removeEventListener("resize", onResize);
      window.clearTimeout(t);
    };
  }, []);

  return (
    <>
      <CustomCursor />
      <SourceButton />
      <Header />
      <main>
        <Hero />
        <Projects />
        <Experience />
        <Expertise />
        <About />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
