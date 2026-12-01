import Image from 'next/image';
import { intro } from '@/data/content';

const Word = ({ t }: { t: string }) => (
  <span aria-hidden="true" className="inline-block overflow-hidden pb-[.12em] align-top">
    <span className="w inline-block">
      {[...t].map((c, i) => <span key={i} className="c inline-block">{c}</span>)}
    </span>
  </span>
);

export default function Hero() {
  return (
    <div data-hero className="mx-auto max-w-[1080px] px-6 pt-14 pb-10">
      <h1 aria-label="Hi, I’m Majid" className="mt-10 mb-3 text-center text-[clamp(44px,9vw,96px)] leading-[1.05] font-medium tracking-tight">
        <Word t="Hi," /> <Word t="I’m" />{' '}
        <span aria-hidden="true" className="inline-block overflow-hidden pb-[.12em] align-top">
          <Image src="/me.jpg" alt="Majid Valizadeh" width={256} height={256} priority
            className="me mx-[.04em] mt-[.12em] block h-[.85em] w-[1.4em] rounded-full object-cover object-[50%_24%]" />
        </span>{' '}
        <Word t="Majid" />
      </h1>
      <p className="mb-7 text-center text-[clamp(18px,2.6vw,24px)] text-mute">
      <span className="inline-block overflow-hidden align-bottom leading-[1.35]">
      I build
        </span>
        {' '}
        <span className="inline-block overflow-hidden align-bottom leading-[1.35]">
          <span data-swap className="inline-block text-link">web apps</span>
        </span>
      </p>
      <p data-intro className="mx-auto max-w-[760px] text-center text-18 leading-[1.55]">
        {intro.split(' ').map((w, i) => <span key={i} className="rw">{w} </span>)}
      </p>
    </div>
  );
}
