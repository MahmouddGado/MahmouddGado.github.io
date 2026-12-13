"use client";

import { useEffect, useRef } from "react";

// Circuit lines traced over the portrait, in the image's own 1024 x 1024 coordinates.
const PATHS = [
  "M599 200 L620 240 L616 255 L587 272 L565 300 L540 320 L535 347",
  "M457 322 L452 345",
  "M537 390 L536 460 L552 477 L575 492",
  "M536 430 L510 425 L505 430 L467 430 L462 425",
  "M572 490 L600 470 L645 457",
  "M572 490 L547 512 L540 525 L542 560 L560 580",
  "M575 492 L605 500 L605 530",
  "M540 530 L505 520 L472 500 L472 480 L445 460 L442 440",
  "M442 440 L442 490 L465 525 L490 525",
  "M545 530 L590 555 L607 575 L610 620 L612 635",
  "M500 530 L530 560 L545 570 L550 600",
  "M345 575 L335 600 L332 650 L340 685 L345 715 L342 735",
  "M300 612 L330 630",
  "M370 640 L365 670 L380 700 L390 720 L415 720 L410 710",
  "M452 745 L452 800",
  "M467 750 L467 805",
  "M512 800 L512 835",
];
const DOTS = [
  [530, 315],
  [507, 465],
  [527, 545],
  [537, 572],
  [550, 607],
];
const DASH = 70;

// Light pulses that run along the circuit lines of the portrait.
// `id` names the glow filter, so two portraits on one page do not share it.
export function PortraitScan({ id }: { id: string }) {
  const paths = useRef<(SVGPathElement | null)[]>([]);
  const dots = useRef<(SVGCircleElement | null)[]>([]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      // No motion: show every line fully lit instead.
      paths.current.forEach((el) => el?.style.setProperty("stroke-dasharray", "none"));
      return;
    }
    const rand = Math.random;
    const runs = paths.current.map((el) => {
      const length = el ? el.getTotalLength() : 0;
      return { length, pos: rand() * (length + DASH), speed: 70 + rand() * 110 };
    });
    const blinks = DOTS.map(() => ({ phase: rand() * 6.28, freq: 0.6 + rand() * 1.4 }));
    let raf = 0;
    let last = performance.now();

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      runs.forEach((run, i) => {
        const el = paths.current[i];
        if (!el) return;
        run.pos += run.speed * dt;
        if (run.pos > run.length + DASH) {
          run.pos = -rand() * run.length * 0.35;
          run.speed = 70 + rand() * 110;
        }
        el.style.strokeDashoffset = String(DASH - run.pos);
      });
      dots.current.forEach((el, i) => {
        if (!el) return;
        const wave = 0.5 + 0.5 * Math.sin((now / 1000) * blinks[i].freq * 3 + blinks[i].phase);
        el.style.opacity = String(0.45 + 0.55 * wave ** 3);
      });
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, []);

  return (
    <svg aria-hidden="true" viewBox="0 0 1024 1024" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full mix-blend-screen">
      <defs>
        <filter id={id} x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge>
            <feMergeNode in="b" />
            <feMergeNode in="b" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>
      <g fill="none" stroke="rgba(80,165,255,.28)" strokeWidth="2" strokeLinejoin="round" strokeLinecap="round">
        {PATHS.map((d) => (
          <path key={d} d={d} />
        ))}
      </g>
      <g filter={`url(#${id})`} fill="none" stroke="#9fd8ff" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
        {PATHS.map((d, i) => (
          <path
            key={d}
            ref={(el) => {
              paths.current[i] = el;
            }}
            d={d}
            strokeDasharray={`${DASH} 4000`}
            strokeDashoffset={DASH}
          />
        ))}
      </g>
      <g filter={`url(#${id})`} fill="#cdeeff">
        {DOTS.map(([cx, cy], i) => (
          <circle
            key={i}
            ref={(el) => {
              dots.current[i] = el;
            }}
            cx={cx}
            cy={cy}
            r="4.5"
          />
        ))}
      </g>
    </svg>
  );
}
