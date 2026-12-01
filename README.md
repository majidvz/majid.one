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

## SEO and social sharing

Set `NEXT_PUBLIC_SITE_URL` (default `https://majid.one`).

- **Preview banner:** `public/og-banner.png` (1200x630) is used for `og:image` and `twitter:image`. Replace the file to change the banner; the tags are in `src/app/layout.tsx`.
- **Cards:** Open Graph (Facebook, LinkedIn, Telegram, WhatsApp) and Twitter/X `summary_large_image`, with `twitter:site`/`creator` set to `@majidvz`.
- **Schemas:** `src/lib/schema.ts` outputs JSON-LD (`WebSite`, `ProfilePage`, `Person` with `sameAs` for your social profiles, `ImageObject`, `BreadcrumbList`, and an `ItemList` of your works).
- **Share links:** the footer has Share on X, LinkedIn, Facebook, Telegram and WhatsApp.
- Also included: sitemap, robots, manifest and generated icons.

After deploying, clear each platform's cached preview: Facebook Sharing Debugger, LinkedIn Post Inspector, and X/Telegram (re-share the URL).
