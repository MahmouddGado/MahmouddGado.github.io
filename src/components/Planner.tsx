"use client";

import { useState } from "react";
import { plans } from "@/data/site";
import { Icon } from "./Icon";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;
const kindClass = { LLM: "bg-accent text-accent-ink", CODE: "bg-surface-2 text-text", APP: "border border-border text-text-2" };

export function Planner() {
  const [id, setId] = useState(plans[0].id);
  const plan = plans.find((p) => p.id === id) ?? plans[0];

  return (
    <section id="plan" className="bg-surface">
      <div className="wrap section grid gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6" data-reveal>
          <div>
            <p className="eyebrow"><span>03</span>Plan your system</p>
            <h2 className="h2 mt-4">What eats your team&apos;s week?</h2>
          </div>
          <p className="max-w-[400px] text-text-2">Pick the closest one. You get the system I would build, and the project where I already shipped it.</p>
        </div>

        <div role="group" aria-label="Your process" className="flex flex-wrap gap-2.5" data-reveal>
          {plans.map((p) => {
            const on = p.id === id;
            return (
              <button
                key={p.id}
                type="button"
                aria-pressed={on}
                onClick={() => setId(p.id)}
                className={`flex min-h-11 cursor-pointer items-center gap-2.5 rounded-full border px-[18px] py-2.5 text-[15px] transition-colors ${on ? "border-accent bg-accent font-semibold text-accent-ink" : "border-border bg-bg hover:border-text-3"}`}
              >
                <Icon name={p.icon} size={16} />
                {p.label}
              </button>
            );
          })}
        </div>

        <div className="grid gap-5 lg:grid-cols-[1fr_minmax(0,460px)]" data-reveal aria-live="polite">
          <article key={`a-${plan.id}`} className="swap grid gap-7 rounded-2xl border border-border bg-bg p-6 sm:p-8">
            <div>
              <p className="mono">Today</p>
              <p className="mt-2 text-lg">{plan.today}</p>
            </div>
            <div>
              <p className="mono !text-accent">What I build</p>
              <p className="mt-2 font-head text-[clamp(22px,2.2vw,28px)] font-semibold leading-[1.2] tracking-[-0.02em]">{plan.build}</p>
            </div>
            <ol className="grid gap-2.5">
              {plan.layers.map((l, i) => (
                <li key={l.text} className="swap flex items-center gap-3.5 rounded-lg border border-border bg-surface px-4 py-3" style={css({ "--d": `${120 + i * 90}ms` })}>
                  <span className={`w-[52px] flex-none rounded py-1 text-center font-mono text-[10px] font-semibold tracking-[0.08em] ${kindClass[l.kind]}`}>{l.kind}</span>
                  <span className="text-[15px]">{l.text}</span>
                </li>
              ))}
            </ol>
          </article>

          <article key={`b-${plan.id}`} className="swap flex flex-col gap-5 rounded-2xl border border-accent bg-accent p-6 text-accent-ink sm:p-8" style={css({ "--d": "80ms" })}>
            <p className="mono !text-accent-ink">Already shipped</p>
            <h3 className="font-head text-[clamp(28px,2.8vw,36px)] font-semibold leading-[1.1] tracking-[-0.025em]">{plan.proof}</h3>
            <p className="flex-1 text-accent-ink/80">{plan.proofText}</p>
            <ul className="flex flex-wrap gap-2">
              {plan.stack.map((s) => (
                <li key={s} className="rounded border border-accent-ink/20 px-2.5 py-1.5 font-mono text-[11px]">{s}</li>
              ))}
            </ul>
            <a href="#contact" onClick={() => window.dispatchEvent(new CustomEvent("plan-need", { detail: plan }))} className="flex items-center justify-center gap-2.5 rounded-lg bg-accent-ink px-6 py-4 font-semibold text-text transition-transform hover:-translate-y-0.5">
              Get this plan for my team
              <Icon name="arrow-up-right" size={18} />
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
