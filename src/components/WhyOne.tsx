import { ownerLayers, vendorChain } from "@/data/site";
import { Icon } from "./Icon";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;
const LOOP = 5; // seconds for the packet to pass all five layers

export function WhyOne() {
  return (
    <section id="one" className="wrap section">
      <div className="mb-12 flex flex-wrap items-end justify-between gap-x-12 gap-y-6" data-reveal>
        <div>
          <p className="eyebrow"><span>01</span>Why one engineer</p>
          <h2 className="h2 mt-4 max-w-[820px]">Four vendors and three handoffs, or one owner.</h2>
        </div>
        <p className="max-w-[400px] text-text-2">AI projects stall between the people who build the model and the people who connect it to real systems. I do both, and everything between.</p>
      </div>

      <div className="grid gap-5 lg:grid-cols-2">
        <article className="flex flex-col gap-3 rounded-2xl border border-dashed border-border p-6 sm:p-8" data-reveal>
          <p className="mono mb-2">The usual way</p>
          {vendorChain.map((v) => (
            <div key={v.who} className="grid gap-3">
              <p className="rounded-lg border border-border bg-surface px-4 py-3.5 text-[15px] text-text-2">
                <span className="font-medium text-text">{v.who}</span> {v.does}
              </p>
              {v.gap && (
                <p className="flex items-center gap-2.5 pl-4 font-mono text-xs text-danger">
                  <Icon name="x" size={14} />
                  {v.gap}
                </p>
              )}
            </div>
          ))}
        </article>

        <article className="glow relative flex flex-col gap-3 rounded-2xl border border-accent bg-surface p-6 sm:p-8" data-reveal style={css({ "--d": "90ms", "--loop": `${LOOP}s` })}>
          <p className="mono mb-2 !text-accent">With me: one owner, one thread</p>
          <ol className="rail grid gap-3">
            {ownerLayers.map((l, i) => (
              <li key={l.title} className="rail-step flex items-start gap-3.5 rounded-lg bg-bg px-4 py-3.5" style={css({ "--at": `${((i + 0.5) / ownerLayers.length) * LOOP * 0.9}s` })}>
                <Icon name={l.icon} size={18} className="mt-0.5 flex-none text-accent" />
                <p className="text-[15px] text-text-2">
                  <span className="font-medium text-text">{l.title}.</span> {l.text}
                </p>
              </li>
            ))}
          </ol>
        </article>
      </div>
    </section>
  );
}
