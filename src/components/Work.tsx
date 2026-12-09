import { moreWork, projects, type Project } from "@/data/site";
import { Icon } from "./Icon";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;

function ProjectCard({ p, index }: { p: Project; index: number }) {
  const big = p.size === "big";
  const ink = p.accent;
  return (
    <article
      data-reveal
      style={css({ "--d": `${(index % 3) * 70}ms` })}
      className={`card-lift flex flex-col gap-7 rounded-2xl border p-6 sm:p-8 ${big ? "md:col-span-6 xl:col-span-4" : "md:col-span-3 xl:col-span-2"} ${ink ? "border-accent bg-accent text-accent-ink hover:!border-accent" : "border-border bg-surface"}`}
    >
      <div className="grid flex-1 content-start gap-4">
        <div className={`flex items-center justify-between gap-3 ${ink ? "" : "text-text-3"}`}>
          <p className={`mono ${ink ? "!text-accent-ink" : ""}`}>{p.kind}</p>
          <Icon name={p.icon} />
        </div>
        <h3 className={`font-head font-semibold leading-[1.1] ${big ? "text-[clamp(30px,3.2vw,40px)] tracking-[-0.025em]" : "text-[28px] tracking-[-0.02em]"}`}>{p.title}</h3>
        <p className={`${big ? "text-[17px]" : "text-[15px]"} ${ink ? "text-accent-ink/80" : "text-text-2"}`}>{p.text}</p>
        {p.facts && (
          <dl className="flex flex-wrap gap-x-8 gap-y-4 pt-3">
            {p.facts.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className={`mt-1 text-[13px] ${ink ? "text-accent-ink/80" : "text-text-2"}`}>{label}</dt>
                <dd className={`font-head text-4xl font-semibold leading-[1.1] tracking-[-0.03em] ${ink ? "" : "text-accent"}`}>{value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
      <ul className="flex flex-wrap gap-2">
        {p.stack.map((s) => (
          <li key={s} className={`rounded border px-2.5 py-1.5 font-mono text-[11px] ${ink ? "border-accent-ink/20" : "border-border text-text-2"}`}>
            {s}
          </li>
        ))}
      </ul>
    </article>
  );
}

export function Work() {
  return (
    <section id="work" className="wrap section">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6" data-reveal>
        <div>
          <p className="eyebrow"><span>01</span>Selected work</p>
          <h2 className="h2 mt-4">In production, not in a demo.</h2>
        </div>
        <p className="max-w-[360px] text-[15px] text-text-2">Most of this is private company and client code, so each project is described rather than linked.</p>
      </div>

      <div className="grid gap-5 md:grid-cols-6">
        {projects.map((p, i) => (
          <ProjectCard key={p.title} p={p} index={i} />
        ))}
      </div>

      <div className="mt-12">
        <p className="mono" data-reveal>Also shipped</p>
        <ul className="mt-4">
          {moreWork.map((row) => (
            <li key={row.name} data-reveal className="grid items-center gap-x-8 gap-y-2 border-t border-border py-[22px] md:grid-cols-[240px_1fr] xl:grid-cols-[320px_1fr_240px]">
              <h3 className="font-head text-xl font-semibold">{row.name}</h3>
              <p className="text-[15px] text-text-2">{row.text}</p>
              <p className="font-mono text-xs text-text-2 md:col-start-2 xl:col-start-3 xl:text-right">{row.stack}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
