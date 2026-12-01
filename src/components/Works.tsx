import { works } from '@/data/content';

export default function Works() {
  return (
    <section id="works" className="py-18">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2 className="mb-9 text-center text-[clamp(30px,4.5vw,40px)] font-medium tracking-tight">Works</h2>
        <div data-stagger className="grid grid-cols-[repeat(auto-fit,minmax(300px,1fr))] gap-5">
          {works.map((w) => (
            <a key={w.title} href={w.href} target="_blank" rel="noopener noreferrer" data-work data-tilt data-img={w.img}
              className="spot relative flex min-h-[190px] flex-col gap-2 overflow-hidden rounded-16 border border-line p-7 transition-colors hover:bg-card">
              <b className="text-24 font-medium tracking-tight">{w.title}</b>
              <span className="text-14 text-mute">{w.text}</span>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
