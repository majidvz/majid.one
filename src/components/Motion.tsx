'use client';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useGSAP } from '@gsap/react';

gsap.registerPlugin(ScrollTrigger, useGSAP);

const $ = (s: string) => document.querySelector<HTMLElement>(s)!;
const $$ = (s: string) => gsap.utils.toArray<HTMLElement>(s);
export const WORDS = [
  'web applications',
  'mobile experiences',
  'data-driven dashboards',
  'interactive interfaces',
  'fast digital products',
];

export default function Motion() {
  useGSAP(() => {
    // active nav link
    const links: Record<string, HTMLElement> = {};
    $$('[data-nav]').forEach((a) => { links[a.dataset.nav!] = a; });
    const setOn = (id: string) => Object.entries(links).forEach(([k, a]) => a.classList.toggle('text-link', k === id));
    ['resume', 'works'].forEach((id) =>
      ScrollTrigger.create({
        trigger: '#' + id, start: 'top 55%', end: 'bottom 55%',
        onToggle: (s) => { if (s.isActive) setOn(id); },
        onLeaveBack: () => { if (id === 'resume') setOn('home'); },
      }),
    );

    const mm = gsap.matchMedia();
    mm.add('(prefers-reduced-motion: no-preference)', () => {
      const ease = 'power3.out';

      // hero intro
      gsap.from('header nav > *', { y: -12, opacity: 0, duration: 0.6, stagger: 0.1, ease });
      gsap.from('h1 .w', { yPercent: 115, duration: 0.9, stagger: 0.09, ease: 'power4.out', delay: 0.15 });
      gsap.from('.me', { scale: 0.4, opacity: 0, rotate: -10, duration: 0.9, ease: 'back.out(1.6)', delay: 0.45 });
      gsap.from('[data-intro]', { y: 20, opacity: 0, duration: 0.8, delay: 0.55, ease });

      // read-on-scroll: pin the hero and light up the intro word by word
      const rw = $$('.rw');
      gsap.set(rw, { opacity: 0.18 });
      gsap.to(rw, {
        opacity: 1, stagger: 1, duration: 1, ease: 'none',
        scrollTrigger: { trigger: '[data-hero]', start: 'top 64px', end: '+=600', scrub: true, pin: true, anticipatePin: 1, refreshPriority: 1 },
      });

      // rotating role word
      const sw = $('[data-swap]');
      const tl = gsap.timeline({ repeat: -1 });
      WORDS.forEach((_, i) => {
        tl.to(sw, { yPercent: -120, opacity: 0, duration: 0.35, ease: 'power2.in', delay: 2, onComplete: () => { sw.textContent = WORDS[(i + 1) % WORDS.length]; } })
          .fromTo(sw, { yPercent: 120, opacity: 0 }, { yPercent: 0, opacity: 1, duration: 0.45, ease: 'power3.out' });
      });

      // scroll reveals
      $$('h2').forEach((el) => gsap.from(el, { y: 30, opacity: 0, duration: 0.8, ease, scrollTrigger: { trigger: el, start: 'top 88%' } }));
      $$('[data-stagger]').forEach((el) =>
        gsap.from(el.children, { y: 40, opacity: 0, duration: 0.8, stagger: 0.1, ease, scrollTrigger: { trigger: el, start: 'top 85%' } }),
      );
      $$('[data-job]').forEach((j) => {
        gsap.timeline({ scrollTrigger: { trigger: j, start: 'top 80%' } })
          .from(j.querySelector('.badge'), { scale: 0.6, opacity: 0, duration: 0.5, ease: 'back.out(1.7)' })
          .from(j.lastElementChild, { x: 30, opacity: 0, duration: 0.7, ease }, '<0.1')
          .fromTo(j, { '--p': 0 }, { '--p': 1, duration: 0.9, ease: 'power2.inOut' }, '<');
      });
      gsap.to('[data-bar]', { scaleX: 1, ease: 'none', scrollTrigger: { start: 0, end: 'max', scrub: 0.3 } });

      // skills marquee reacts to scroll speed
      const mq = gsap.to('[data-mq]', { xPercent: -50, duration: 35, ease: 'none', repeat: -1 });
      ScrollTrigger.create({
        onUpdate: (s) => {
          const d = s.direction || 1;
          mq.timeScale(d * (1 + Math.min(Math.abs(s.getVelocity()) / 200, 8)));
          gsap.to(mq, { timeScale: d, duration: 0.8, overwrite: true });
        },
      });

      // mouse-only effects
      if (!matchMedia('(hover:hover) and (pointer:fine)').matches) return;
      const ac = new AbortController();
      const opt = { signal: ac.signal };

      const letters = $$('h1 .c');
      let mx = -999, my = -999, tick = false;
      const weights = () => {
        tick = false;
        letters.forEach((c) => {
          const r = c.getBoundingClientRect();
          const t = Math.max(0, 1 - Math.hypot(mx - (r.left + r.width / 2), my - (r.top + r.height / 2)) / 180);
          c.style.fontWeight = String(Math.round(500 + 200 * t * t));
        });
      };
      addEventListener('mousemove', (e) => { mx = e.clientX; my = e.clientY; if (!tick) { tick = true; requestAnimationFrame(weights); } }, opt);

      const me = $('.me');
      me.addEventListener('mouseenter', () => gsap.to(me, { width: '2.2em', duration: 0.7, ease: 'elastic.out(1,.55)' }), opt);
      me.addEventListener('mousemove', (e) => {
        const r = me.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
        me.style.objectPosition = `${px * 100}% ${15 + py * 30}%`;
        gsap.to(me, { rotation: (px - 0.5) * 6, duration: 0.4, overwrite: 'auto' });
      }, opt);
      me.addEventListener('mouseleave', () => {
        gsap.to(me, { width: '1.4em', rotation: 0, duration: 0.7, ease: 'elastic.out(1,.55)' });
        me.style.objectPosition = '50% 24%';
      }, opt);
      me.addEventListener('click', () => gsap.fromTo(me, { rotationY: 0 }, { rotationY: 360, duration: 0.9, ease: 'power3.inOut' }), opt);

      $$('[data-magnet]').forEach((el) => {
        const xt = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
        const yt = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect();
          xt((e.clientX - r.left - r.width / 2) * 0.35); yt((e.clientY - r.top - r.height / 2) * 0.35);
        }, opt);
        el.addEventListener('mouseleave', () => { xt(0); yt(0); }, opt);
      });

      $$('[data-tilt]').forEach((el) => {
        gsap.set(el, { transformPerspective: 900 });
        const rx = gsap.quickTo(el, 'rotationX', { duration: 0.5, ease: 'power3.out' });
        const ry = gsap.quickTo(el, 'rotationY', { duration: 0.5, ease: 'power3.out' });
        el.addEventListener('mousemove', (e) => {
          const r = el.getBoundingClientRect(), px = (e.clientX - r.left) / r.width, py = (e.clientY - r.top) / r.height;
          el.style.setProperty('--mx', px * 100 + '%'); el.style.setProperty('--my', py * 100 + '%');
          ry((px - 0.5) * 8); rx(-(py - 0.5) * 8);
        }, opt);
        el.addEventListener('mouseleave', () => { rx(0); ry(0); }, opt);
      });

      return () => ac.abort();
    });

    return () => mm.revert();
  });

  return null;
}
