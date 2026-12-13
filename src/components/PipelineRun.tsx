"use client";

import { useEffect, useState, useSyncExternalStore } from "react";
import { pipeline } from "@/data/site";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (onChange: () => void) => {
  const mq = window.matchMedia(QUERY);
  mq.addEventListener("change", onChange);
  return () => mq.removeEventListener("change", onChange);
};

// One request walking through the agent's seven steps, then starting again.
export function PipelineRun() {
  const reduced = useSyncExternalStore(subscribe, () => window.matchMedia(QUERY).matches, () => false);
  const [tick, setTick] = useState(0);
  const count = pipeline.length;

  useEffect(() => {
    if (reduced) return;
    // Two extra beats hold the finished state before the loop restarts.
    const id = window.setInterval(() => setTick((t) => (t + 1) % (count + 2)), 1100);
    return () => clearInterval(id);
  }, [reduced, count]);

  const step = reduced ? count : tick;
  const done = step >= count;

  return (
    <div className="self-start overflow-hidden rounded-xl border border-border bg-bg">
      <div className="flex flex-wrap justify-between gap-x-4 gap-y-1 border-b border-border px-4 py-3 font-mono text-xs">
        <span>One request, start to finish</span>
        <span className="text-text-2">{done ? "Done · reply sent" : `Step ${step + 1} of ${count} · ${pipeline[step].title}`}</span>
      </div>
      <div className="h-0.5 bg-surface-2" aria-hidden="true">
        <div className="h-full bg-accent transition-[width] duration-[900ms] ease-in-out" style={{ width: `${(Math.min(step + 1, count) / count) * 100}%` }} />
      </div>
      <ol className="px-4 py-1.5">
        {pipeline.map((p, i) => (
          <li
            key={p.title}
            className={`-mx-2.5 grid grid-cols-[28px_1fr_auto] items-baseline gap-2.5 rounded-lg border-t border-surface-2 p-2.5 transition-colors duration-[400ms] ${i === step ? "bg-surface-2" : ""}`}
          >
            <span className={`font-mono text-xs transition-colors duration-[400ms] ${i <= step ? "text-accent" : "text-text-3"}`}>{i < step ? "✓" : `0${i + 1}`}</span>
            <span>
              <strong className="font-semibold">{p.title}</strong> <span className="text-sm text-text-2 max-sm:block">{p.text}</span>
            </span>
            <span className={`font-mono text-[10px] tracking-[0.08em] ${p.llm ? "text-accent" : "text-text-3"}`}>{p.llm ? "LLM" : "CODE"}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
