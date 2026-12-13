import { processSteps, services } from "@/data/site";

export function Services() {
  return (
    <section id="services" className="mt-[clamp(64px,8vw,104px)] bg-surface">
      <div className="wrap section grid gap-10">
        <div className="flex flex-wrap items-end justify-between gap-x-12 gap-y-5" data-reveal>
          <div>
            <p className="eyebrow">02 · Services</p>
            <h2 className="h2 mt-3.5">What you can hire me for.</h2>
          </div>
          <p className="max-w-[400px] text-text-2">One engineer for the whole path: the model, the app around it, and the deployment into the systems you already run.</p>
        </div>

        <div className="grid gap-px sm:grid-cols-2 lg:grid-cols-3 overflow-hidden rounded-2xl border border-border bg-border" data-reveal>
          {services.map((s) => (
            <article key={s.n} className="grid content-start gap-3 bg-bg p-5 sm:p-7">
              <span className="font-mono text-xs text-accent">{s.n}</span>
              <h3 className="font-head text-[22px] font-semibold leading-[1.15] tracking-[-0.02em]">{s.title}</h3>
              <p className="text-[15px] text-text-2">{s.text}</p>
            </article>
          ))}
        </div>

        <div data-reveal>
          <p className="mono mb-5">How a project runs</p>
          <ol className="grid grid-cols-2 gap-x-4 gap-y-6 md:grid-cols-4 md:gap-6">
            {processSteps.map((s) => (
              <li key={s.n} className="border-t-2 border-accent pt-4">
                <span className="font-mono text-xs text-accent">{s.n}</span>
                <h3 className="mb-1.5 mt-2 font-head text-2xl font-semibold">{s.title}</h3>
                <p className="text-[15px] text-text-2">{s.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
