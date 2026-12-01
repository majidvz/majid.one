import Link from 'next/link';

const links = [['home', 'Home'], ['resume', 'Resume'], ['works', 'Works']];

export default function Header() {
  return (
    <header className="sticky top-0 z-5 bg-bg/90 backdrop-blur-md">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-[1080px] items-center justify-between px-6 text-14">
        <div className="flex items-center gap-8">
          <Link href="/" className="text-18 font-semibold tracking-tight">
            MajidVZ<span className="text-link">.</span>
          </Link>
          <div className="hidden gap-6 md:flex">
            {links.map(([id, label]) => (
              <a key={id} href={`#${id}`} data-nav={id} className={`hover:text-link ${id === 'home' ? 'text-link' : ''}`}>{label}</a>
            ))}
          </div>
        </div>
        <a href="#contact" data-magnet className="inline-block rounded-full bg-fg px-5 py-2.5 text-14 font-medium whitespace-nowrap text-bg">
          Let’s be in touch
        </a>
      </nav>
    </header>
  );
}
