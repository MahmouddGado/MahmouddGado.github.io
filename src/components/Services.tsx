import { agentRun, processSteps, services } from "@/data/site";
import { Icon } from "./Icon";
import { ShaderCanvas } from "./ShaderCanvas";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;
const LOOP = 8;

function Head({ n, icon, big }: { n: string; icon: string; big?: boolean }) {
  return (
    <div className="flex items-center justify-between">
      <span className={`grid h-11 w-11 place-items-center rounded-lg ${big ? "bg-accent text-accent-ink" : "bg-surface-2 text-accent"}`}>
        <Icon name={icon} />
      </span>
      <span className="font-mono text-xs text-text-3">{n}</span>
    </div>
  );
}

function Tags({ tags }: { tags: string[] }) {
  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((t) => (
        <li key={t} className="rounded border border-border px-2.5 py-1.5 font-mono text-[11px] text-text-2">{t}</li>
      ))}
    </ul>
  );
}

export function Services() {
  const { agents, rag, cards, deploy } = services;
  return (
    <section id="services">
      <div className="wrap section grid gap-14">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-6" data-reveal>
          <div>
            <p className="eyebrow"><span>04</span>Services</p>
            <h2 className="h2 mt-4">What you can hire me for.</h2>
          </div>
          <p className="max-w-[400px] text-text-2">One engineer for the whole path: the model, the app around it, and the deployment into the systems you already run.</p>
        </div>

        <div className="grid gap-5">
          <div className="grid gap-5 xl:grid-cols-[1fr_400px]">
            <article className="card-lift relative isolate grid gap-7 overflow-hidden rounded-2xl border border-border bg-bg p-7 md:grid-cols-[1fr_minmax(0,330px)] md:gap-9" data-reveal>
              <ShaderCanvas intensity={0.3} className="-z-10" />
              <div className="flex flex-col gap-3.5">
                <Head n="01" icon="bot" big />
                <h3 className="font-head text-[clamp(28px,2.6vw,34px)] font-semibold leading-[1.1] tracking-[-0.025em]">{agents.title}</h3>
                <p className="flex-1 text-text-2">{agents.text}</p>
                <Tags tags={agents.tags} />
              </div>
              <div className="flex flex-col overflow-hidden rounded-xl border border-border bg-surface">
                <div className="flex items-center justify-between border-b border-border px-4 py-3">
                  <span className="font-mono text-xs">agent.run()</span>
                  <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                </div>
                <ol className="grid flex-1 content-around gap-3 px-4 py-4">
                  {agentRun.map((s, i) => (
                    <li key={s.label} className="run-step flex items-center gap-3" style={css({ "--at": `${i * 1.2}s` })}>
                      <Icon name={s.icon} size={16} className={s.kind === "LLM" ? "text-accent" : "text-text-2"} />
                      <span className="flex-1 text-sm">{s.label}</span>
                      {s.kind && <span className={`font-mono text-[10px] tracking-[0.08em] ${s.kind === "LLM" ? "text-accent" : "text-text-3"}`}>{s.kind}</span>}
                      <Icon name="check" size={14} className="run-check text-text-3" />
                    </li>
                  ))}
                </ol>
              </div>
            </article>

            <article className="card-lift flex flex-col gap-3.5 rounded-2xl border border-border bg-bg p-7" data-reveal style={css({ "--d": "70ms" })}>
              <Head n="02" icon="book-open-text" />
              <h3 className="font-head text-2xl font-semibold leading-[1.1] tracking-[-0.02em]">{rag.title}</h3>
              <p className="flex-1 text-[15px] text-text-2">{rag.text}</p>
              <ol className="grid gap-2">
                {rag.flow.map((f, i) => {
                  const last = i === rag.flow.length - 1;
                  return (
                    <li key={f.label} className={`flex items-center gap-2.5 rounded-lg px-3 py-[9px] text-[13px] ${last ? "bg-accent font-semibold text-accent-ink" : "border border-border bg-surface"}`}>
                      <Icon name={f.icon} size={15} className={last ? "" : "text-text-2"} />
                      {f.label}
                    </li>
                  );
                })}
              </ol>
            </article>
          </div>

          <div className="grid gap-5 md:grid-cols-3">
            {cards.map((c, i) => (
              <article key={c.title} className="card-lift flex flex-col gap-3.5 rounded-2xl border border-border bg-bg p-7" data-reveal style={css({ "--d": `${i * 70}ms` })}>
                <Head n={c.n} icon={c.icon} />
                <h3 className="font-head text-2xl font-semibold leading-[1.1] tracking-[-0.02em]">{c.title}</h3>
                <p className="flex-1 text-[15px] text-text-2">{c.text}</p>
                <Tags tags={c.tags} />
              </article>
            ))}
          </div>

          <article className="grid items-center gap-x-10 gap-y-6 rounded-2xl border border-border bg-bg p-7 lg:grid-cols-[minmax(0,400px)_1fr]" data-reveal>
            <div className="grid gap-3">
              <div className="flex items-center gap-3.5">
                <span className="grid h-11 w-11 place-items-center rounded-lg bg-surface-2 text-accent"><Icon name="server-cog" /></span>
                <span className="font-mono text-xs text-text-3">06</span>
              </div>
              <h3 className="font-head text-2xl font-semibold tracking-[-0.02em]">{deploy.title}</h3>
              <p className="text-[15px] text-text-2">{deploy.text}</p>
            </div>
            <div className="grid gap-4" style={css({ "--loop": `${LOOP}s` })}>
              <div className="signal max-sm:hidden" aria-hidden="true">
                {deploy.stages.map((_, i) => (
                  <span key={i} className="signal-node" style={{ left: `${((i + 0.5) / deploy.stages.length) * 100}%`, ...css({ "--at": `${(((i + 0.5) / deploy.stages.length / 1.254) * LOOP).toFixed(2)}s` }) }} />
                ))}
              </div>
              <ol className="grid grid-cols-2 gap-y-3 font-mono text-xs text-text-2 sm:grid-cols-7 sm:text-center">
                {deploy.stages.map((s, i) => (
                  <li key={s} className={i === deploy.stages.length - 1 ? "text-accent" : ""}>{s}</li>
                ))}
              </ol>
            </div>
          </article>
        </div>

        <div className="rounded-2xl border border-border bg-surface p-6 sm:p-10" data-reveal>
          <p className="mono">How a project runs</p>
          <ol className="mt-8 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
            {processSteps.map((s) => (
              <li key={s.n}>
                <span className="font-mono text-xs text-accent">{s.n}</span>
                <h3 className="mt-3 font-head text-[28px] font-semibold tracking-[-0.02em]">{s.title}</h3>
                <p className="mt-3 text-[15px] text-text-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
