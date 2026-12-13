"use client";

import { useEffect, useRef } from "react";

const LAYERS = [4, 6, 7, 6, 3];
const ACCENT = "200,245,96";

type Node = { x: number; y: number; glow: number };
type Pulse = { layer: number; from: number; to: number; t: number; speed: number };

// The hero background: a small network with signals travelling left to right.
export function NeuralNet({ className = "" }: { className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    let width = 0;
    let height = 0;
    let nodes: Node[][] = [];
    let pulses: Pulse[] = [];
    let lastSpawn = 0;
    let raf = 0;

    const spawn = (layer: number, from: number) => {
      if (layer >= LAYERS.length - 1 || pulses.length >= 50) return;
      pulses.push({ layer, from, to: Math.floor(Math.random() * LAYERS[layer + 1]), t: 0, speed: 0.011 + Math.random() * 0.01 });
    };

    const draw = (ts: number) => {
      if (!reduced) raf = requestAnimationFrame(draw);
      if (ts - lastSpawn > 380) {
        lastSpawn = ts;
        spawn(0, Math.floor(Math.random() * LAYERS[0]));
      }
      ctx.clearRect(0, 0, width, height);

      ctx.lineWidth = 1;
      ctx.strokeStyle = "rgba(163,171,184,0.09)";
      ctx.beginPath();
      for (let l = 0; l < LAYERS.length - 1; l++)
        for (const a of nodes[l])
          for (const b of nodes[l + 1]) {
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
          }
      ctx.stroke();

      pulses = pulses.filter((p) => {
        p.t += p.speed;
        const a = nodes[p.layer][p.from];
        const b = nodes[p.layer + 1][p.to];
        if (p.t >= 1) {
          b.glow = 1;
          const children = Math.random() < 0.55 ? 1 : Math.random() < 0.6 ? 2 : 0;
          for (let i = 0; i < children; i++) spawn(p.layer + 1, p.to);
          return false;
        }
        const tail = Math.max(0, p.t - 0.2);
        const x = a.x + (b.x - a.x) * p.t;
        const y = a.y + (b.y - a.y) * p.t;
        const xs = a.x + (b.x - a.x) * tail;
        const ys = a.y + (b.y - a.y) * tail;
        const gradient = ctx.createLinearGradient(xs, ys, x, y);
        gradient.addColorStop(0, `rgba(${ACCENT},0)`);
        gradient.addColorStop(1, `rgba(${ACCENT},.85)`);
        ctx.strokeStyle = gradient;
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.moveTo(xs, ys);
        ctx.lineTo(x, y);
        ctx.stroke();
        ctx.fillStyle = `rgb(${ACCENT})`;
        ctx.beginPath();
        ctx.arc(x, y, 2, 0, 7);
        ctx.fill();
        return true;
      });

      for (const layer of nodes)
        for (const n of layer) {
          n.glow *= 0.955;
          ctx.beginPath();
          ctx.arc(n.x, n.y, 4, 0, 7);
          ctx.fillStyle = "#121418";
          ctx.fill();
          ctx.lineWidth = 1;
          ctx.strokeStyle = "rgba(163,171,184,.35)";
          ctx.stroke();
          if (n.glow > 0.02) {
            ctx.beginPath();
            ctx.arc(n.x, n.y, 4 + 9 * n.glow, 0, 7);
            ctx.fillStyle = `rgba(${ACCENT},${0.16 * n.glow})`;
            ctx.fill();
            ctx.beginPath();
            ctx.arc(n.x, n.y, 4, 0, 7);
            ctx.fillStyle = `rgba(${ACCENT},${n.glow})`;
            ctx.fill();
          }
        }
    };

    const layout = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      width = rect.width;
      height = rect.height;
      canvas.width = width * dpr;
      canvas.height = height * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const x0 = width * 0.4;
      const x1 = width * 0.97;
      nodes = LAYERS.map((count, li) =>
        Array.from({ length: count }, (_, i) => ({
          x: x0 + ((x1 - x0) * li) / (LAYERS.length - 1),
          y: height * 0.12 + (height * 0.76 * (i + 0.5)) / count,
          glow: 0,
        })),
      );
      pulses = [];
      if (reduced) draw(0);
    };

    const observer = new ResizeObserver(layout);
    observer.observe(canvas);
    layout();
    if (!reduced) raf = requestAnimationFrame(draw);

    return () => {
      cancelAnimationFrame(raf);
      observer.disconnect();
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className={`pointer-events-none absolute inset-0 h-full w-full [mask-image:linear-gradient(90deg,transparent_30%,#000_62%)] ${className}`}
    />
  );
}
