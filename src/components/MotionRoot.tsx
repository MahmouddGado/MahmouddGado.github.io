"use client";

import { useEffect } from "react";

// One observer for the whole page: reveals [data-reveal] elements as they scroll into view
// and counts [data-count] numbers up once. Mounted once in the page.
export function MotionRoot() {
  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reveals = Array.from(document.querySelectorAll<HTMLElement>("[data-reveal]"));
    const counters = Array.from(document.querySelectorAll<HTMLElement>("[data-count]"));

    if (reduced || !("IntersectionObserver" in window)) {
      reveals.forEach((el) => el.classList.add("in"));
      return;
    }

    const countUp = (el: HTMLElement) => {
      const target = Number(el.dataset.count);
      const start = performance.now();
      const duration = 900;
      const tick = (now: number) => {
        const p = Math.min(1, (now - start) / duration);
        const eased = 1 - Math.pow(1 - p, 3);
        el.textContent = String(Math.round(target * eased));
        if (p < 1) requestAnimationFrame(tick);
      };
      requestAnimationFrame(tick);
    };

    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (!entry.isIntersecting) continue;
          const el = entry.target as HTMLElement;
          if (el.dataset.count !== undefined) countUp(el);
          else el.classList.add("in");
          io.unobserve(el);
        }
      },
      { threshold: 0, rootMargin: "0px 0px -8% 0px" },
    );

    reveals.forEach((el) => io.observe(el));
    counters.forEach((el) => io.observe(el));

    // Cards light up under the pointer: the position feeds the .card-lift spotlight in globals.css.
    const onMove = (e: PointerEvent) => {
      const card = (e.target as HTMLElement | null)?.closest?.<HTMLElement>(".card-lift");
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty("--mx", `${e.clientX - r.left}px`);
      card.style.setProperty("--my", `${e.clientY - r.top}px`);
    };
    document.addEventListener("pointermove", onMove, { passive: true });

    // A focused control must be visible at once, even inside a pending group.
    const onFocus = (e: FocusEvent) => {
      const host = (e.target as HTMLElement | null)?.closest?.("[data-reveal]");
      host?.classList.add("in");
    };
    document.addEventListener("focusin", onFocus);

    return () => {
      io.disconnect();
      document.removeEventListener("focusin", onFocus);
      document.removeEventListener("pointermove", onMove);
    };
  }, []);

  return null;
}
