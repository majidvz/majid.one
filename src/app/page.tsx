import Header from '@/components/Header';
import Hero from '@/components/Hero';
import Marquee from '@/components/Marquee';
import Skills from '@/components/Skills';
import Experience from '@/components/Experience';
import Works from '@/components/Works';
import Contact from '@/components/Contact';
import Cursor from '@/components/Cursor';
import Motion from '@/components/Motion';
import { site } from '@/lib/site';

const jsonLd = {
  '@context': 'https://schema.org',
  '@type': 'Person',
  name: site.name,
  alternateName: site.handle,
  url: site.url,
  image: `${site.url}/me.jpg`,
  email: `mailto:${site.email}`,
  jobTitle: 'Front-end developer',
  description: site.description,
  address: { '@type': 'PostalAddress', addressLocality: 'Tehran', addressCountry: 'IR' },
  alumniOf: { '@type': 'CollegeOrUniversity', name: 'Payam-e-Noor University' },
  knowsAbout: ['React', 'TypeScript', 'Next.js', 'React Native', 'Tailwind CSS', 'Web performance'],
  sameAs: site.social,
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, '\\u003c') }} />
      <a href="#home" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-full focus:bg-fg focus:px-4 focus:py-2 focus:text-14 focus:text-bg">Skip to content</a>
      <Header />
      <main id="home">
        <Hero />
        <Marquee />
        <Skills />
        <Experience />
        <Works />
        <Contact />
      </main>
      <footer className="py-6 pb-12 text-center text-12 text-mute">© 2026 Majid Valizadeh</footer>
      <div data-bar className="pointer-events-none fixed inset-x-0 top-0 z-40 h-[3px] origin-left scale-x-0 bg-blue-500" aria-hidden="true" />
      <Cursor />
      <Motion />
    </>
  );
}
