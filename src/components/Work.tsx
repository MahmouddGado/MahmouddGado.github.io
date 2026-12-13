import { projects } from "@/data/site";
import { PipelineRun } from "./PipelineRun";
import { ProjectList } from "./ProjectList";

export function Work() {
  const featured = projects[0];
  return (
    <section id="work" className="wrap pt-[clamp(64px,8vw,104px)]">
      <div className="mb-8 flex flex-wrap items-end justify-between gap-x-12 gap-y-5" data-reveal>
        <div>
          <p className="eyebrow">01 · Selected work</p>
          <h2 className="h2 mt-3.5">In production, not in a demo.</h2>
        </div>
        <p className="max-w-[360px] text-[15px] text-text-2">Most of this is private company and client code, so each project is described rather than linked.</p>
      </div>

      <article className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,420px),1fr))] gap-[clamp(24px,4vw,48px)] rounded-2xl border border-border bg-surface p-[clamp(22px,3vw,36px)]" data-reveal>
        <div className="grid content-start gap-[18px]">
          <p className="mono">Featured case · {featured.kind.replace(/\s+·\s+/g, " · ")}</p>
          <h3 className="font-head text-[clamp(30px,3.4vw,42px)] font-semibold leading-[1.05] tracking-[-0.025em]">{featured.title}</h3>
          <p className="text-[17px] text-text-2 [text-wrap:pretty]">{featured.text}</p>
          <dl className="mt-1.5 grid grid-cols-3 gap-3 sm:flex sm:flex-wrap sm:gap-x-9 sm:gap-y-4">
            {featured.facts?.map(([value, label]) => (
              <div key={label} className="flex flex-col-reverse">
                <dt className="mt-0.5 text-[13px] text-text-2">{label}</dt>
                <dd className="font-head text-[32px] font-semibold sm:text-[38px] leading-[1.1] text-accent">{value}</dd>
              </div>
            ))}
          </dl>
        </div>
        <PipelineRun />
      </article>

      <ProjectList />
    </section>
  );
}
