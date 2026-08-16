import { siteConfig } from "@/data/site";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-[color:var(--line)] py-10">
      <div className="container flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="display text-xl">{siteConfig.name}</p>
          <p className="mt-1 text-sm text-muted">
            © {year} {siteConfig.fullName}. Crafted with Next.js & GSAP.
          </p>
        </div>

        <ul className="flex flex-wrap gap-x-5 gap-y-2">
          {siteConfig.socials.map((social) => (
            <li key={social.label}>
              <a
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm font-medium text-ink-soft transition-colors hover:text-accent"
              >
                {social.label}
              </a>
            </li>
          ))}
        </ul>
      </div>
    </footer>
  );
}
