"use client";

import { useState } from "react";
import { categories, moreWork, projects } from "@/data/site";

const rest = projects.slice(1); // the first project is the featured case above the list
const lead = (text: string) => `${text.split(". ")[0].replace(/\.$/, "")}.`;

export function ProjectList() {
  const [filter, setFilter] = useState<(typeof categories)[number]["id"]>("all");
  const [open, setOpen] = useState<string | null>(null);
  const [more, setMore] = useState(false);

  const rows = rest.filter((p) => filter === "all" || p.cat === filter);

  return (
    <>
      <div className="mb-2 mt-12 flex flex-wrap items-center justify-between gap-4" data-reveal>
        <p className="mono">More projects · tap to expand</p>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter projects">
          {categories.map((c) => {
            const on = filter === c.id;
            return (
              <button
                key={c.id}
                type="button"
                aria-pressed={on}
                onClick={() => {
                  setFilter(c.id);
                  setOpen(null);
                }}
                className={`cursor-pointer rounded border px-3.5 py-[9px] text-[13px] font-medium transition-colors ${on ? "border-accent bg-accent text-accent-ink" : "border-border text-text-2 hover:border-text-3"}`}
              >
                {c.label} <span className="opacity-60">{c.id === "all" ? rest.length : rest.filter((p) => p.cat === c.id).length}</span>
              </button>
            );
          })}
        </div>
      </div>

      <ul data-reveal>
        {rows.map((p, i) => {
          const isOpen = open === p.title;
          return (
            <li key={p.title} className="border-t border-border">
              <button
                type="button"
                aria-expanded={isOpen}
                aria-controls={`project-${i}`}
                onClick={() => setOpen(isOpen ? null : p.title)}
                className="grid w-full cursor-pointer grid-cols-[1fr_32px] items-center gap-x-6 gap-y-1.5 py-5 text-left md:grid-cols-[1fr_1fr_32px]"
              >
                <span className="font-head text-[22px] font-semibold leading-[1.2]">{p.title}</span>
                <span className="text-[15px] text-text-2 max-md:row-start-2">{lead(p.text)}</span>
                <span className="col-start-2 row-start-1 grid h-8 w-8 place-items-center rounded border border-border text-lg text-accent md:col-start-3" aria-hidden="true">
                  {isOpen ? "−" : "+"}
                </span>
              </button>
              {isOpen && (
                <div id={`project-${i}`} className="grid max-w-[820px] gap-3.5 pb-6">
                  <p className="eyebrow">{p.kind}</p>
                  <p className="text-text-2 [text-wrap:pretty]">{p.text}</p>
                  <ul className="flex flex-wrap gap-2">
                    {p.stack.map((s) => (
                      <li key={s} className="rounded border border-border px-2.5 py-[5px] font-mono text-[11px] text-text-2">
                        {s}
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </li>
          );
        })}
      </ul>

      <button
        type="button"
        aria-expanded={more}
        aria-controls="more-work"
        onClick={() => setMore((v) => !v)}
        className="w-full cursor-pointer border-y border-border py-[18px] text-left text-[15px] font-medium text-text-2 transition-colors hover:text-text"
      >
        {more ? "Hide the rest −" : `Also shipped: ${moreWork.length} more internal tools +`}
      </button>
      {more && (
        <ul id="more-work">
          {moreWork.map((m) => (
            <li key={m.name} className="grid gap-x-6 gap-y-1 border-b border-border py-4 text-[15px] md:grid-cols-3">
              <strong className="font-semibold">{m.name}</strong>
              <span className="text-text-2">{m.text}</span>
              <span className="font-mono text-xs text-text-3">{m.stack}</span>
            </li>
          ))}
        </ul>
      )}
    </>
  );
}
