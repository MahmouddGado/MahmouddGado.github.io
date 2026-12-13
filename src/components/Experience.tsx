import { ContributionGraph } from "./ContributionGraph";
import { certifications, contact, labColumns, openSource, roles, toolbox } from "@/data/site";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;

export function Experience() {
  return (
    <section id="about" className="wrap section grid grid-cols-[repeat(auto-fit,minmax(min(100%,440px),1fr))] items-start gap-[clamp(40px,6vw,80px)]">
      <div data-reveal>
        <p className="eyebrow">03 · Experience</p>
        <h2 className="h2 mb-8 mt-3.5">Close to the people who use it.</h2>
        <ol>
          {roles.map((r) => (
            <li key={r.title} className="grid gap-x-7 gap-y-1.5 border-t border-border py-6 sm:grid-cols-[110px_1fr]">
              <p className="pt-1 font-mono text-xs text-text-2">{r.when}</p>
              <div>
                <h3 className="font-head text-[22px] font-semibold">{r.title}</h3>
                <p className="mb-2 mt-1 text-sm text-accent">{r.org.replace(/\s+·\s+/g, " · ")}</p>
                <p className="text-[15px] text-text-2">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <aside className="grid gap-6 rounded-2xl border border-border bg-surface p-[clamp(22px,3vw,32px)]" data-reveal style={css({ "--d": "120ms" })}>
        <p className="mono">Toolbox</p>
        {toolbox.map((g) => (
          <div key={g.group}>
            <h3 className="mb-2.5 font-head text-[17px] font-semibold">{g.group}</h3>
            <ul className="flex flex-wrap gap-1.5">
              {g.items.map((item) => (
                <li key={item} className="rounded bg-surface-2 px-[11px] py-1.5 text-[13px]">{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <details className="border-t border-border pt-[18px]">
          <summary className="mono cursor-pointer">Certifications ({certifications.length})</summary>
          <ul className="mt-3 grid list-disc gap-2 pl-[18px] text-sm text-text-2">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </details>
      </aside>
    </section>
  );
}

export function Lab() {
  return (
    <section id="lab" className="on-light bg-light text-ink">
      <div className="wrap section grid gap-10">
        <div className="flex flex-wrap items-end justify-between gap-5" data-reveal>
          <div>
            <p className="eyebrow !text-ink-2">04 · The lab</p>
            <h2 className="h2 mt-3.5">140+ public experiments.</h2>
          </div>
          <a href={contact.githubLab} target="_blank" rel="noreferrer" className="rounded bg-ink px-[18px] py-3 font-mono text-[13px] text-text transition-colors hover:text-accent">
            github.com/MahmouddSalama ↗
          </a>
        </div>

        <div className="grid grid-cols-2 gap-3 sm:grid-cols-[repeat(auto-fit,minmax(180px,1fr))]" data-reveal>
          {labColumns.map((col) => (
            <div key={col.title} className="rounded-xl border border-light-border bg-light-surface p-[18px]">
              <p className="font-head text-[32px] font-semibold leading-none">{col.items.length}</p>
              <p className="mt-2 text-sm text-ink-2">{col.title}</p>
            </div>
          ))}
        </div>

        <div data-reveal>
          <p className="mono mb-4 !text-ink-2">Open source</p>
          <div className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,280px),1fr))] gap-4">
            {openSource.map((repo) => (
              <a key={repo.name} href={repo.href} target="_blank" rel="noreferrer" className="grid gap-3 rounded-2xl border border-light-border bg-light-surface p-6 transition-colors hover:border-ink">
                <span className="break-all font-mono text-base font-semibold">{repo.name} ↗</span>
                <span className="text-[15px] text-ink-2">{repo.text}</span>
                <span className="font-mono text-xs text-ink-2">{repo.stack}</span>
              </a>
            ))}
          </div>
        </div>

        <div data-reveal>
          <p className="mono mb-4 !text-ink-2">GitHub activity</p>
          <ContributionGraph />
        </div>
      </div>
    </section>
  );
}
