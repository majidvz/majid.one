import { site } from '@/lib/site';
import { works } from '@/data/content';

const id = (hash: string) => `${site.url}/#${hash}`;

/** schema.org graph: WebSite, ProfilePage, Person, banner image, breadcrumb and a portfolio list. */
export const schema = {
  '@context': 'https://schema.org',
  '@graph': [
    {
      '@type': 'WebSite',
      '@id': id('website'),
      url: site.url,
      name: site.name,
      description: site.description,
      inLanguage: 'en',
      publisher: { '@id': id('person') },
    },
    {
      '@type': 'ProfilePage',
      '@id': id('webpage'),
      url: site.url,
      name: site.title,
      description: site.description,
      inLanguage: 'en',
      isPartOf: { '@id': id('website') },
      about: { '@id': id('person') },
      mainEntity: { '@id': id('person') },
      primaryImageOfPage: { '@id': id('banner') },
      breadcrumb: { '@id': id('breadcrumb') },
    },
    {
      '@type': 'ImageObject',
      '@id': id('banner'),
      url: `${site.url}${site.ogImage.path}`,
      contentUrl: `${site.url}${site.ogImage.path}`,
      width: site.ogImage.width,
      height: site.ogImage.height,
      caption: site.ogImage.alt,
    },
    {
      '@type': 'Person',
      '@id': id('person'),
      name: site.name,
      alternateName: site.handle,
      url: site.url,
      image: { '@type': 'ImageObject', url: `${site.url}/me.jpg` },
      email: `mailto:${site.email}`,
      jobTitle: 'Front-end developer',
      description: site.description,
      address: { '@type': 'PostalAddress', addressLocality: 'Tehran', addressCountry: 'IR' },
      alumniOf: { '@type': 'CollegeOrUniversity', name: 'Payam-e-Noor University' },
      knowsAbout: ['React', 'TypeScript', 'Next.js', 'React Native', 'Tailwind CSS', 'Web performance'],
      sameAs: site.social,
    },
    {
      '@type': 'BreadcrumbList',
      '@id': id('breadcrumb'),
      itemListElement: [{ '@type': 'ListItem', position: 1, name: 'Home', item: site.url }],
    },
    {
      '@type': 'ItemList',
      '@id': id('works'),
      name: 'Selected works',
      itemListElement: works.map((w, i) => ({
        '@type': 'ListItem',
        position: i + 1,
        item: {
          '@type': 'CreativeWork',
          name: w.title,
          description: w.text,
          url: w.href,
          image: `${site.url}${w.img}`,
          creator: { '@id': id('person') },
        },
      })),
    },
  ],
};
