import { site } from '@/lib/site';

const url = encodeURIComponent(site.url);
const text = encodeURIComponent(`${site.name} – Front-end developer`);

const share = [
  { name: 'X', href: `https://x.com/intent/post?url=${url}&text=${text}` },
  { name: 'LinkedIn', href: `https://www.linkedin.com/sharing/share-offsite/?url=${url}` },
  { name: 'Facebook', href: `https://www.facebook.com/sharer/sharer.php?u=${url}` },
  { name: 'Telegram', href: `https://t.me/share/url?url=${url}&text=${text}` },
  { name: 'WhatsApp', href: `https://wa.me/?text=${text}%20${url}` },
];

export default function Footer() {
  return (
    <footer className="mx-auto flex max-w-[1080px] flex-col items-center gap-4 px-6 py-6 pb-12 text-12 text-mute">
      <nav aria-label="Share this website" className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
        <span>Share</span>
        {share.map((s) => (
          <a key={s.name} href={s.href} target="_blank" rel="noopener noreferrer" className="hover:text-link">{s.name}</a>
        ))}
      </nav>
      <p>© 2026 Majid Valizadeh</p>
    </footer>
  );
}
