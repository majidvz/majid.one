import { Fragment } from 'react';
import { marquee } from '@/data/content';

export default function Marquee() {
  return (
    <div className="mt-14 mb-6 overflow-hidden border-y border-line py-[22px]" aria-hidden="true">
      <div data-mq className="flex w-max whitespace-nowrap text-[clamp(32px,6vw,72px)] leading-[1.1] font-medium tracking-tight">
        {[...marquee, ...marquee].map((t, i) => (
          <Fragment key={i}>
            <span>{t}</span>
            <i className="mx-[.6em] size-[.18em] self-center rounded-full bg-link" />
          </Fragment>
        ))}
      </div>
    </div>
  );
}
