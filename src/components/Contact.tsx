import { contacts } from '@/data/content';

export default function Contact() {
  return (
    <section id="contact" className="py-18">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2 className="mb-9 text-center text-[clamp(30px,4.5vw,40px)] font-medium tracking-tight">Let’s be in touch</h2>
        <p className="-mt-5 mb-9 text-center text-14 text-mute">I’ll reply asap.</p>
        <ul data-stagger className="mx-auto max-w-[760px] list-none p-0">
          {contacts.map((c) => (
            <li key={c.name} className="first:*:border-t">
              <a href={c.href} {...(c.href.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
                className="flex items-baseline justify-between gap-4 border-b border-line px-1 py-[22px] transition-[padding,color] duration-300 hover:pl-5 hover:text-link">
                <span className="text-[clamp(26px,4.5vw,44px)] leading-[1.1] font-medium tracking-tight">{c.name}</span>
                <em className="font-mono text-12 break-all text-mute not-italic">{c.handle} ↗</em>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
