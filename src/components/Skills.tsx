import { skills } from '@/data/content';

export default function Skills() {
  return (
    <section id="skills" className="py-18">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2 className="mb-9 text-center text-[clamp(30px,4.5vw,40px)] font-medium tracking-tight">Main Skills</h2>
        <div data-stagger className="mx-auto grid max-w-[960px] grid-cols-[repeat(auto-fit,minmax(280px,1fr))] gap-5">
          {skills.map((s) => (
            <div key={s.title} data-tilt className="spot relative overflow-hidden rounded-16 border border-line p-7">
              <b className="mb-1.5 block text-20 font-medium tracking-tight">{s.title}</b>
              <span className="text-14 text-mute">{s.text}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
