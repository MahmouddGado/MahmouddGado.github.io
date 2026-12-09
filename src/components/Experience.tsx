import { certifications, contact, labColumns, openSource, roles, toolbox } from "@/data/site";
import { Icon } from "./Icon";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;

export function Experience() {
  return (
    <section id="experience" className="wrap section grid items-start gap-12 xl:grid-cols-[1fr_minmax(0,500px)] xl:gap-20">
      <div>
        <div data-reveal>
          <p className="eyebrow"><span>03</span>Experience</p>
          <h2 className="h2 mt-4">Close to the people who use it.</h2>
        </div>
        <ol className="mt-10">
          {roles.map((r) => (
            <li key={r.title} className="grid gap-x-8 gap-y-2 border-t border-border py-7 sm:grid-cols-[120px_1fr]" data-reveal>
              <p className="pt-1.5 font-mono text-xs text-text-2">{r.when}</p>
              <div>
                <h3 className="font-head text-2xl font-semibold leading-tight">{r.title}</h3>
                <p className="mt-2 text-sm text-accent">{r.org}</p>
                <p className="mt-2 text-[15px] leading-[1.6] text-text-2">{r.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <aside className="grid gap-8 rounded-2xl border border-border bg-surface p-6 sm:p-8" data-reveal style={css({ "--d": "120ms" })}>
        <p className="mono">Toolbox</p>
        {toolbox.map((g) => (
          <div key={g.group}>
            <h3 className="font-head text-lg font-semibold">{g.group}</h3>
            <ul className="mt-3 flex flex-wrap gap-2">
              {g.items.map((item) => (
                <li key={item} className="rounded bg-surface-2 px-3 py-[7px] text-[13px]">{item}</li>
              ))}
            </ul>
          </div>
        ))}
        <div className="border-t border-border pt-6">
          <p className="mono">Certifications</p>
          <ul className="mt-2.5 grid gap-2.5 text-sm leading-[1.45] text-text-2">
            {certifications.map((c) => (
              <li key={c}>{c}</li>
            ))}
          </ul>
        </div>
      </aside>
    </section>
  );
}

export function Lab() {
  return (
    <section id="lab" className="on-light bg-light text-ink">
      <div className="wrap section">
        <div className="mb-14 flex flex-wrap items-end justify-between gap-6" data-reveal>
          <div>
            <p className="eyebrow !text-ink-2"><span>04</span>The lab</p>
            <h2 className="h2 mt-4">140+ public experiments.</h2>
          </div>
          <a href={contact.githubLab} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-lg bg-ink px-[18px] py-3 font-mono text-[13px] text-text transition-transform hover:-translate-y-0.5">
            <Icon name="code" size={18} />
            github.com/MahmouddSalama
          </a>
        </div>

        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {labColumns.map((col, i) => (
            <div key={col.title} className="border-t-2 border-ink pt-5" data-reveal style={css({ "--d": `${(i % 3) * 70}ms` })}>
              <h3 className="mb-5 font-head text-[22px] font-semibold">{col.title}</h3>
              <ul className="grid gap-3.5 text-[15px] text-ink-2">
                {col.items.map((item) => (
                  <li key={item.label}>
                    {item.href ? (
                      <a href={item.href} target="_blank" rel="noreferrer" className="underline decoration-transparent underline-offset-4 transition-colors hover:text-ink hover:decoration-ink">
                        {item.label}
                      </a>
                    ) : (
                      item.label
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div id="open-source" className="mt-14 scroll-mt-24">
          <p className="mono !text-ink-2" data-reveal>Open source</p>
          <div className="mt-6 grid gap-5 lg:grid-cols-3">
            {openSource.map((repo, i) => (
              <a key={repo.name} href={repo.href} target="_blank" rel="noreferrer" data-reveal style={css({ "--d": `${i * 70}ms` })} className="flex flex-col gap-4 rounded-2xl border border-light-border bg-light-surface p-7 transition-[transform,border-color] duration-200 hover:-translate-y-[3px] hover:border-ink">
                <span className="flex items-center justify-between gap-3">
                  <span className="break-all font-mono text-[17px] font-semibold">{repo.name}</span>
                  <Icon name="arrow-up-right" size={18} className="flex-none" />
                </span>
                <span className="flex-1 text-[15px] text-ink-2">{repo.text}</span>
                <span className="font-mono text-xs text-ink-2">{repo.stack}</span>
              </a>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
