"use client";

import { useEffect, useRef, useState, type CSSProperties } from "react";
import { gsap, useGSAP, registerGsap } from "@/lib/gsap";

registerGsap();

const PHRASES = [
  "shipping React products",
  "Next.js + TypeScript",
  "Telegram mini apps",
  "React Native at speed",
  "Ant Design systems",
  "dashboards that stay fast",
] as const;

const CHIPS = [
  { label: "React", top: "3%", left: "68%" },
  { label: "Next.js", top: "16%", left: "-4%" },
  { label: "TypeScript", top: "34%", left: "74%" },
  { label: "Ant Design", top: "48%", left: "-6%" },
  { label: "Tailwind", top: "71%", left: "58%" },
  { label: "Zustand", top: "86%", left: "8%" },
] as const;

const PRODUCTS = [
  { name: "Landing", meta: "Conversion" },
  { name: "Mini app", meta: "Telegram" },
  { name: "Native", meta: "Mobile" },
  { name: "Dashboard", meta: "Data UI" },
] as const;

const FLOWS = [
  { label: "BimeBazar", hint: "Insure" },
  { label: "Register", hint: "Batch" },
  { label: "Yara", hint: "Trade" },
] as const;

const COMPANIES = ["Ariomex", "4AM Global", "Ampada", "Tad Group"] as const;

const METRICS = [
  { end: 5, suffix: "+", label: "Years" },
  { end: 7, suffix: "", label: "Products" },
  { end: 1, suffix: "st", label: "Front-end" },
] as const;

const BAR_HEIGHTS = [40, 68, 52, 88, 60, 74, 46];

export function HeroCraft() {
  const root = useRef<HTMLDivElement>(null);
  const [phrase, setPhrase] = useState(0);
  const [typed, setTyped] = useState("");
  const [activeTile, setActiveTile] = useState(0);
  const [activeFlow, setActiveFlow] = useState(1);
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    const update = () => setReduced(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  useEffect(() => {
    const full = PHRASES[phrase];

    if (reduced) {
      const timer = window.setTimeout(
        () => setPhrase((p) => (p + 1) % PHRASES.length),
        2400,
      );
      return () => window.clearTimeout(timer);
    }

    let i = 0;
    let writing = true;
    let timer = 0;

    const step = () => {
      if (writing) {
        i += 1;
        setTyped(full.slice(0, i));
        if (i >= full.length) {
          writing = false;
          timer = window.setTimeout(step, 1500);
          return;
        }
        timer = window.setTimeout(step, 40);
        return;
      }

      i -= 1;
      setTyped(full.slice(0, Math.max(i, 0)));
      if (i <= 0) {
        setPhrase((p) => (p + 1) % PHRASES.length);
        return;
      }
      timer = window.setTimeout(step, 20);
    };

    timer = window.setTimeout(step, 280);
    return () => window.clearTimeout(timer);
  }, [phrase, reduced]);

  useEffect(() => {
    if (reduced) return;
    const tiles = window.setInterval(() => {
      setActiveTile((n) => (n + 1) % PRODUCTS.length);
    }, 2400);
    const flows = window.setInterval(() => {
      setActiveFlow((n) => (n + 1) % FLOWS.length);
    }, 2100);
    return () => {
      window.clearInterval(tiles);
      window.clearInterval(flows);
    };
  }, [reduced]);

  useGSAP(
    () => {
      const el = root.current;
      if (!el) return;

      const prefersReduced = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;
      const isCollage = window.matchMedia("(min-width: 64rem)").matches;
      const layers = el.querySelectorAll<HTMLElement>("[data-craft-layer]");
      const floats = el.querySelectorAll<HTMLElement>("[data-craft-float]");
      const tiles = el.querySelectorAll<HTMLElement>("[data-craft-tile]");
      const bars = el.querySelectorAll<HTMLElement>("[data-craft-bar]");
      const flows = el.querySelectorAll<HTMLElement>("[data-craft-flow]");
      const chips = el.querySelectorAll<HTMLElement>("[data-craft-chip]");
      const companies = el.querySelectorAll<HTMLElement>("[data-craft-company]");
      const metrics = el.querySelectorAll<HTMLElement>("[data-craft-metric]");
      const extras = el.querySelectorAll<HTMLElement>("[data-craft-extra]");
      const dots = el.querySelectorAll<HTMLElement>("[data-craft-dot]");

      const web = el.querySelector<HTMLElement>('[data-craft-layer="web"]');
      const phone = el.querySelector<HTMLElement>('[data-craft-layer="phone"]');
      const dash = el.querySelector<HTMLElement>('[data-craft-layer="dash"]');
      const award = el.querySelector<HTMLElement>('[data-craft-layer="award"]');
      const place = el.querySelector<HTMLElement>('[data-craft-layer="place"]');

      if (prefersReduced) {
        gsap.set([layers, floats, tiles, bars, flows, chips, companies, extras], {
          autoAlpha: 1,
          x: 0,
          y: 0,
          scale: 1,
          rotate: 0,
        });
        metrics.forEach((node, i) => {
          node.textContent = `${METRICS[i].end}${METRICS[i].suffix}`;
        });
        return;
      }

      gsap.set(layers, { autoAlpha: 0 });
      gsap.set([tiles, flows, chips, companies, extras, bars], { autoAlpha: 0 });

      const tl = gsap.timeline({ delay: 0.22 });

      tl.fromTo(
        dots,
        { scale: 0.4, autoAlpha: 0 },
        { scale: 1, autoAlpha: 1, duration: 0.4, stagger: 0.08, ease: "back.out(2)" },
        0,
      )
        .fromTo(
          web,
          { y: 36, rotate: 1.6, autoAlpha: 0 },
          { y: 0, rotate: 0, autoAlpha: 1, duration: 0.95, ease: "power3.out" },
          0.08,
        )
        .fromTo(
          tiles,
          { y: 14, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.07, ease: "power3.out" },
          0.42,
        )
        .fromTo(
          phone,
          { x: 32, y: 12, rotate: -3, autoAlpha: 0 },
          { x: 0, y: 0, rotate: 0, autoAlpha: 1, duration: 0.9, ease: "power3.out" },
          0.28,
        )
        .fromTo(
          flows,
          { x: 16, autoAlpha: 0 },
          { x: 0, autoAlpha: 1, duration: 0.45, stagger: 0.08, ease: "power3.out" },
          0.55,
        )
        .fromTo(
          dash,
          { y: 28, rotate: -1.2, autoAlpha: 0 },
          { y: 0, rotate: 0, autoAlpha: 1, duration: 0.85, ease: "power3.out" },
          0.4,
        )
        .fromTo(
          bars,
          { scaleY: 0, autoAlpha: 1 },
          {
            scaleY: 1,
            autoAlpha: 1,
            duration: 0.7,
            stagger: 0.05,
            ease: "power3.out",
            transformOrigin: "bottom",
          },
          0.62,
        )
        .fromTo(
          extras,
          { y: 10, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.5, stagger: 0.08, ease: "power3.out" },
          0.7,
        )
        .fromTo(
          award,
          { scale: 0.82, y: 12, autoAlpha: 0 },
          { scale: 1, y: 0, autoAlpha: 1, duration: 0.6, ease: "back.out(1.6)" },
          0.62,
        )
        .fromTo(
          place,
          { scale: 0.86, autoAlpha: 0 },
          { scale: 1, autoAlpha: 1, duration: 0.5, ease: "back.out(1.8)" },
          0.78,
        )
        .fromTo(
          chips,
          { scale: 0.6, y: 10, autoAlpha: 0 },
          {
            scale: 1,
            y: 0,
            autoAlpha: 1,
            duration: 0.55,
            stagger: 0.06,
            ease: "back.out(1.7)",
          },
          0.5,
        )
        .fromTo(
          companies,
          { y: 8, autoAlpha: 0 },
          { y: 0, autoAlpha: 1, duration: 0.4, stagger: 0.06, ease: "power2.out" },
          0.86,
        );

      metrics.forEach((node, i) => {
        const obj = { n: 0 };
        gsap.to(obj, {
          n: METRICS[i].end,
          duration: 1.15,
          delay: 0.85 + i * 0.12,
          ease: "power2.out",
          onUpdate: () => {
            node.textContent = `${Math.round(obj.n)}${METRICS[i].suffix}`;
          },
        });
      });

      const floatScale = isCollage ? 1 : 0.35;
      const floatMap: Array<[HTMLElement | null, number, number]> = [
        [el.querySelector('[data-craft-float="web"]'), -9 * floatScale, 4.4],
        [el.querySelector('[data-craft-float="phone"]'), 11 * floatScale, 3.7],
        [el.querySelector('[data-craft-float="dash"]'), -7 * floatScale, 5.1],
        [el.querySelector('[data-craft-float="award"]'), -5 * floatScale, 3.9],
        [el.querySelector('[data-craft-float="place"]'), 6 * floatScale, 4.6],
      ];

      floatMap.forEach(([node, y, duration], i) => {
        if (!node) return;
        gsap.to(node, {
          y,
          duration,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.1 + i * 0.12,
        });
      });

      chips.forEach((chip, i) => {
        gsap.to(chip, {
          y: i % 2 === 0 ? -7 * floatScale : 6 * floatScale,
          x: isCollage ? (i % 3 === 0 ? 4 : -3) : 0,
          rotate: isCollage ? (i % 2 === 0 ? 2.4 : -2.2) : 0,
          duration: 3 + (i % 4) * 0.45,
          repeat: -1,
          yoyo: true,
          ease: "sine.inOut",
          delay: 1.2 + i * 0.1,
        });
      });

      gsap.to(bars, {
        scaleY: 0.62,
        transformOrigin: "bottom",
        duration: 1.15,
        stagger: { each: 0.13, repeat: -1, yoyo: true },
        ease: "sine.inOut",
        delay: 1.4,
      });

      gsap.to(companies, {
        backgroundColor: "rgba(15, 118, 110, 0.16)",
        color: "#0f766e",
        duration: 0.45,
        stagger: { each: 0.75, repeat: -1, yoyo: true },
        delay: 1.6,
      });

      const depth: Array<[HTMLElement | null, number, number]> = [
        [web, 16, 10],
        [phone, -20, 14],
        [dash, 12, -9],
        [award, -10, 8],
        [place, 9, -7],
      ];

      const movers = depth
        .filter((entry): entry is [HTMLElement, number, number] => Boolean(entry[0]))
        .map(([node, dx, dy]) => ({
          x: gsap.quickTo(node, "x", { duration: 0.75, ease: "power3.out" }),
          y: gsap.quickTo(node, "y", { duration: 0.75, ease: "power3.out" }),
          dx,
          dy,
        }));

      const onMove = (event: PointerEvent) => {
        if (!window.matchMedia("(pointer: fine)").matches) return;
        const rect = el.getBoundingClientRect();
        const px = (event.clientX - rect.left) / rect.width - 0.5;
        const py = (event.clientY - rect.top) / rect.height - 0.5;
        movers.forEach(({ x, y, dx, dy }) => {
          x(px * dx);
          y(py * dy);
        });
      };

      const onLeave = () => {
        movers.forEach(({ x, y }) => {
          x(0);
          y(0);
        });
      };

      const enableParallax = () => {
        el.addEventListener("pointermove", onMove);
        el.addEventListener("pointerleave", onLeave);
      };

      tl.eventCallback("onComplete", enableParallax);

      return () => {
        tl.eventCallback("onComplete", null);
        el.removeEventListener("pointermove", onMove);
        el.removeEventListener("pointerleave", onLeave);
      };
    },
    { scope: root },
  );

  return (
    <div
      ref={root}
      className="hero-craft relative mx-auto flex w-full flex-col gap-3 overflow-hidden lg:block lg:aspect-[0.92] lg:overflow-visible lg:pb-5"
      aria-hidden
    >
      <div
        data-craft-layer="web"
        className="relative z-1 w-full lg:absolute lg:top-[2%] lg:left-[4%] lg:w-[76%]"
      >
        <div
          data-craft-float="web"
          className="relative overflow-hidden rounded-2xl border border-line bg-bg-elevated shadow-[0_22px_50px_rgba(18,22,28,0.12)]"
        >
          <span className="hero-craft__scan" />
          <div className="flex items-center gap-1.5 border-b border-line px-3 py-2">
            <span data-craft-dot className="h-2 w-2 rounded-full bg-[#e8b4b4]" />
            <span data-craft-dot className="h-2 w-2 rounded-full bg-[#ead7a4]" />
            <span data-craft-dot className="h-2 w-2 rounded-full bg-[#b8d4c4]" />
            <span className="ml-2 truncate font-mono text-[10px] text-muted">
              app / react · next · ts
            </span>
          </div>
          <div className="space-y-2.5 p-3.5">
            <div className="flex items-center justify-between gap-2">
              <span className="text-[10px] font-semibold tracking-[0.16em] text-muted uppercase">
                Product UI
              </span>
              <span className="hero-craft__live rounded-full bg-accent/10 px-2 py-0.5 text-[10px] font-semibold text-accent">
                5+ years
              </span>
            </div>
            <p className="display text-[1.55rem] leading-[0.95] text-ink lg:text-[1.7rem]">
              Interfaces
              <br />
              people use.
            </p>
            <p className="min-h-[1.35em] font-mono text-[11px] text-accent">
              {reduced ? PHRASES[phrase] : typed}
              {reduced ? null : <span className="hero-craft__caret" />}
            </p>
            <div className="grid grid-cols-4 gap-1.5">
              {PRODUCTS.map((item, i) => (
                <div
                  key={item.name}
                  data-craft-tile
                  className={`rounded-lg px-1.5 py-1.5 transition-[background,transform,box-shadow] duration-500 ${
                    activeTile === i
                      ? "bg-[color-mix(in_oklab,var(--accent)_18%,white)] shadow-[0_6px_16px_rgba(15,118,110,0.16)]"
                      : "bg-[color-mix(in_oklab,var(--accent)_8%,white)]"
                  }`}
                >
                  <div
                    className={`mb-1 h-1 w-5 rounded-full transition-colors duration-500 ${
                      activeTile === i ? "bg-accent" : "bg-accent/35"
                    }`}
                  />
                  <p className="text-[9px] font-semibold text-ink sm:text-[10px]">
                    {item.name}
                  </p>
                  <p className="text-[8px] text-muted">{item.meta}</p>
                </div>
              ))}
            </div>
            <div className="flex gap-3 border-t border-line pt-2">
              {METRICS.map((item) => (
                <div key={item.label} data-craft-extra>
                  <p data-craft-metric className="display text-sm text-ink">
                    0{item.suffix}
                  </p>
                  <p className="text-[8px] tracking-[0.12em] text-muted uppercase">
                    {item.label}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-2 items-stretch gap-3 lg:contents">
        <div
          data-craft-layer="phone"
          className="relative z-2 min-w-0 lg:absolute lg:right-0 lg:bottom-[14%] lg:w-[38%]"
        >
          <div
            data-craft-float="phone"
            className="h-full overflow-hidden rounded-[1.35rem] border border-line bg-ink text-bg-elevated shadow-[0_18px_40px_rgba(18,22,28,0.22)]"
          >
            <div className="px-2.5 pt-2.5 pb-1.5">
              <div className="mx-auto mb-2.5 h-1 w-7 rounded-full bg-white/20" />
              <p className="flex items-center gap-1.5 text-[8px] tracking-[0.16em] text-white/40 uppercase">
                <span className="hero-craft__dot" />
                Telegram
              </p>
              <p className="display mt-0.5 text-[0.95rem] leading-none">Mini App</p>
            </div>
            <div className="space-y-1.5 bg-white/10 px-2.5 pt-2 pb-2.5">
              {FLOWS.map((flow, i) => (
                <div
                  key={flow.label}
                  data-craft-flow
                  className={`flex items-center justify-between rounded-lg px-2 py-1.5 transition-[background,transform,color] duration-500 ${
                    activeFlow === i
                      ? "scale-[1.03] bg-accent/90 text-bg-elevated"
                      : "bg-white/10"
                  }`}
                >
                  <span className="text-[9px] font-semibold">{flow.label}</span>
                  <span className="text-[8px] opacity-70">{flow.hint}</span>
                </div>
              ))}
            </div>
          </div>
        </div>

        <div className="flex min-w-0 flex-col gap-3 lg:contents">
          <div
            data-craft-layer="dash"
            className="relative z-2 lg:absolute lg:bottom-[2%] lg:left-[2%] lg:w-[54%]"
          >
            <div
              data-craft-float="dash"
              className="rounded-2xl border border-line bg-bg-elevated/95 p-3 shadow-[0_14px_32px_rgba(18,22,28,0.1)] backdrop-blur"
            >
              <p className="mb-2 text-[9px] font-semibold tracking-[0.14em] text-muted uppercase">
                Dashboard · React Query
              </p>
              <div className="mb-2 flex h-6.5 items-end gap-1">
                {BAR_HEIGHTS.map((h, i) => (
                  <span
                    key={i}
                    data-craft-bar
                    className="w-full origin-bottom rounded-sm bg-accent/25"
                    style={{ height: `${h * 0.28}px` }}
                  />
                ))}
              </div>
              <div className="flex justify-between text-[8px] text-muted">
                <span>Perf · −lag</span>
                <span>SSR / SSG</span>
                <span>A11y</span>
              </div>
            </div>
          </div>

          <div
            data-craft-layer="award"
            className="relative z-3 lg:absolute lg:top-[38%] lg:left-[8%] lg:max-w-[46%]"
          >
            <div
              data-craft-float="award"
              className="rounded-xl border border-line bg-bg-elevated px-2.5 py-2 shadow-[0_10px_24px_rgba(18,22,28,0.08)]"
            >
              <p className="text-[8px] tracking-[0.14em] text-accent uppercase">
                2017 · First place
              </p>
              <p className="mt-0.5 text-[10px] leading-snug font-semibold text-ink">
                Front-end challenge · SBU
              </p>
            </div>
          </div>
        </div>
      </div>

      <div
        data-craft-layer="place"
        className="relative z-3 w-fit lg:absolute lg:top-[58%] lg:right-[36%]"
      >
        <div
          data-craft-float="place"
          className="rounded-full border border-line bg-bg-elevated px-2.5 py-1 text-[9px] font-semibold text-ink-soft shadow-sm"
        >
          Tehran · Remote EU
        </div>
      </div>

      <div className="flex flex-wrap gap-1.5 lg:contents">
        {CHIPS.map((chip) => (
          <span
            key={chip.label}
            data-craft-chip
            className="rounded-full border border-line bg-bg-elevated/90 px-2.5 py-1 text-[10px] font-semibold tracking-wide text-ink-soft backdrop-blur lg:absolute lg:z-3"
            style={
              {
                "--chip-top": chip.top,
                "--chip-left": chip.left,
              } as CSSProperties
            }
          >
            {chip.label}
          </span>
        ))}
      </div>

      <div className="relative z-1 flex flex-wrap gap-1.5 lg:absolute lg:bottom-[-2%] lg:left-[4%] lg:max-w-[92%]">
        {COMPANIES.map((company) => (
          <span
            key={company}
            data-craft-company
            className="rounded-full bg-ink/5 px-2 py-0.5 text-[8px] font-semibold tracking-wide text-muted"
          >
            {company}
          </span>
        ))}
      </div>
    </div>
  );
}
