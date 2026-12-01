'use client';
import { useEffect, useRef } from 'react';
import { works } from '@/data/content';

export default function Cursor() {
  const cur = useRef<HTMLDivElement>(null);
  const card = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
    const c = cur.current!, m = card.current!, inner = m.firstElementChild as HTMLElement;
    const root = document.documentElement;
    const reduce = matchMedia('(prefers-reduced-motion:reduce)').matches;
    works.forEach((w) => { new Image().src = w.img; });
    let x = -100, y = -100, cx = x, cy = y, seen = false, raf = 0;

    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      if (!seen) { seen = true; cx = x; cy = y; root.classList.add('has-cur'); }
      const t = e.target as Element;
      c.classList.toggle('on', !!t.closest('a,button,.me'));
      const wk = t.closest<HTMLElement>('[data-work]');
      c.classList.toggle('hide', !!wk);
      m.classList.toggle('show', !!wk);
      if (wk) inner.style.backgroundImage = `url("${wk.dataset.img}")`;
    };
    const out = () => { c.style.opacity = '0'; m.classList.remove('show'); };
    const over = () => { c.style.opacity = '1'; };
    const loop = () => {
      const k = reduce ? 1 : 0.2;
      cx += (x - cx) * k; cy += (y - cy) * k;
      c.style.transform = `translate(${cx - c.offsetWidth / 2}px,${cy - c.offsetHeight / 2}px)`;
      const tilt = Math.max(-12, Math.min(12, (x - cx) * 0.1));
      m.style.transform = `translate(${cx - 160}px,${cy - 100}px) rotate(${tilt}deg)`;
      raf = requestAnimationFrame(loop);
    };

    addEventListener('mousemove', move);
    document.addEventListener('mouseleave', out);
    document.addEventListener('mouseenter', over);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      removeEventListener('mousemove', move);
      document.removeEventListener('mouseleave', out);
      document.removeEventListener('mouseenter', over);
      root.classList.remove('has-cur');
    };
  }, []);

  return (
    <>
      <div ref={card} className="cimg" aria-hidden="true"><div /></div>
      <div ref={cur} className="cur" aria-hidden="true" />
    </>
  );
}
