import { contacts } from '@/data/content';

export const site = {
  name: 'Majid Valizadeh',
  handle: 'MajidVZ',
  twitter: '@majidvz',
  url: process.env.NEXT_PUBLIC_SITE_URL ?? 'https://majid.one',
  title: 'Majid Valizadeh – Front-end developer (React, TypeScript, Next.js)',
  description:
    'Majid Valizadeh is a front-end developer with 5+ years of experience building fast, responsive web and mobile apps with React, TypeScript, Next.js and React Native. Based in Tehran, available for projects.',
  email: 'themajidv@gmail.com',
  /** Social preview banner (1200x630) used by Open Graph and Twitter cards. */
  ogImage: { path: '/og-banner.png', width: 1200, height: 630, alt: 'Majid Valizadeh – Front-end developer' },
  /** Profile URLs, taken from the contacts list so they stay in one place. */
  social: contacts.map((c) => c.href).filter((h) => h.startsWith('http')),
};
