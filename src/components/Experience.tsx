import { experience } from '@/data/content';

export default function Experience() {
  return (
    <section id="resume" className="py-18">
      <div className="mx-auto max-w-[1080px] px-6">
        <h2 className="mb-9 text-center text-[clamp(30px,4.5vw,40px)] font-medium tracking-tight">Experience</h2>
        <div className="mx-auto max-w-[880px]">
          {experience.map((j) => (
            <div key={j.company} data-job
              className="relative grid gap-4 pb-12 after:absolute after:top-24 after:bottom-2 after:left-[43px] after:w-px after:origin-top after:bg-line after:[transform:scaleY(var(--p,1))] last:after:hidden max-md:after:hidden md:grid-cols-[88px_1fr] md:gap-7">
              <div className="badge flex size-22 flex-col items-center justify-center rounded-full border border-line text-center font-mono text-10 leading-normal text-mute max-md:size-auto max-md:flex-row max-md:justify-start max-md:gap-2 max-md:border-0">
                <span>{j.from}</span><span>to</span><span>{j.to}</span>
              </div>
              <div>
                <h3 className="mt-1.5 mb-0.5 text-24 font-medium tracking-tight">{j.role}</h3>
                <div className="mb-3 text-14 font-semibold">{j.company}</div>
                <ul className="list-disc pl-5 text-14 leading-relaxed text-mute">
                  {j.points.map((p) => <li key={p} className="mb-1">{p}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
