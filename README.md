# Majid Valizadeh – personal site

Next.js 15 (App Router) + TypeScript + Tailwind CSS v4 + GSAP.

    npm install
    npm run dev      # http://localhost:3000
    npm run build && npm start

- Content (experience, skills, works, contacts) lives in `src/data/content.ts`.
- Design tokens are in `src/app/globals.css` (`@theme`).
- Project screenshots (used as the cursor on hover) are in `public/works/`.
- Fonts are fetched by `next/font/google` at build time, so the first build needs internet.
- Next.js has its own bundler, so Vite is not used. For a Vite + React + TS version, the components port directly.

## SEO

Set `NEXT_PUBLIC_SITE_URL` (default `https://majid.one`). Metadata, Open Graph / Twitter cards, JSON-LD (Person), sitemap, robots, manifest and generated icons are in `src/app` and `src/lib/site.ts`.
