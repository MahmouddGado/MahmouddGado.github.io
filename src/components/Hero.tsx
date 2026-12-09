import Image from "next/image";
import { contact, pipeline, stats, ticker } from "@/data/site";
import { Icon } from "./Icon";
import { ShaderCanvas } from "./ShaderCanvas";

const LOOP = 6; // seconds for one signal pass
const css = (vars: Record<string, string>) => vars as React.CSSProperties;
// When the signal reaches step i (the comet covers 125% of the track per loop).
const at = (i: number) => `${(((i + 0.5) / pipeline.length / 1.254) * LOOP).toFixed(2)}s`;

function Chip({ icon, label, accent, className, delay }: { icon: string; label: string; accent?: boolean; className: string; delay: string }) {
  return (
    <span
      className={`absolute flex animate-float items-center gap-2 rounded-lg px-3.5 py-[9px] font-mono text-xs shadow-[0_8px_24px_rgb(0_0_0/0.4)] ${accent ? "bg-accent text-accent-ink" : "border border-border bg-surface text-text"} ${className}`}
      style={{ animationDelay: delay }}
    >
      <Icon name={icon} size={15} className={accent ? "" : "text-accent"} />
      {label}
    </span>
  );
}

export function Hero() {
  return (
    <section id="top" className="relative isolate overflow-hidden">
      <ShaderCanvas intensity={0.7} className="-z-10" />
      <div className="wrap grid gap-10 pb-[clamp(48px,6vw,72px)] pt-[clamp(32px,4.5vw,64px)] lg:gap-12">
        <div className="grid items-center gap-10 xl:grid-cols-[minmax(0,1fr)_460px]">
          <div className="grid gap-8 lg:gap-10">
            <p className="rise flex flex-wrap items-center gap-x-3.5 gap-y-1 font-mono text-[13px] uppercase tracking-[0.12em] text-text-2">
              <span className="font-bold text-accent" aria-hidden="true">&gt;_</span>
              <span>Applied AI Engineer</span>
              <span className="text-text-3" aria-hidden="true">/</span>
              <span>Forward Deployed</span>
              <span className="text-text-3" aria-hidden="true">/</span>
              <span>Cairo, Egypt</span>
            </p>

            <h1 className="font-head text-[clamp(36px,4.3vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em]">
              <span className="rise sm:block" style={css({ "--d": "80ms" })}>I turn slow, manual work </span>
              <span className="rise sm:block" style={css({ "--d": "160ms" })}>into AI systems that </span>
              <span className="rise block text-accent" style={css({ "--d": "240ms" })}>run themselves.</span>
            </h1>

            <p className="rise max-w-[640px] text-[clamp(17px,1.5vw,20px)] leading-normal text-text-2" style={css({ "--d": "320ms" })}>
              I build LLM agents, RAG pipelines and the web and mobile apps around them, then deploy them into real fintech and enterprise systems. From the first discovery call to production.
            </p>

            <div className="rise flex flex-wrap gap-3" style={css({ "--d": "400ms" })}>
              <a href="#contact" className="btn btn-primary max-sm:w-full">
                Start a project
                <Icon name="arrow-up-right" size={18} />
              </a>
              <a href={contact.cv} download className="btn max-sm:w-full">
                <Icon name="download" size={18} />
                Download CV
              </a>
            </div>
          </div>

          <div className="portrait-in relative mx-auto aspect-[46/56] w-full max-w-[460px] max-xl:max-w-[400px]">
            <div className="absolute inset-x-[2.2%] bottom-[5%] top-[5.4%] overflow-hidden rounded-2xl border border-border">
              <Image src="/portrait-ai.jpg" alt="Illustrated portrait of Mahmoud Gado with circuit lines on a dark background" fill priority sizes="(max-width: 1024px) 400px, 460px" className="object-cover" />
              <div className="absolute inset-x-0 bottom-0 h-[36%] bg-gradient-to-b from-transparent to-bg/90" />
              <div className="absolute bottom-6 left-6">
                <p className="font-head text-2xl font-semibold">{contact.name}</p>
                <p className="mono mt-1 !text-accent">{contact.role}</p>
              </div>
            </div>
            <Chip icon="bot" label="LLM agents" className="left-0 top-[17%]" delay="0s" />
            <Chip icon="sparkles" label="RAG" accent className="right-0 top-[2%]" delay="-1.6s" />
            <Chip icon="rocket" label="POC to production" className="left-0 top-[54%]" delay="-3.1s" />
            <span className="absolute bottom-[14%] right-0 flex animate-float items-center gap-2.5 rounded-full border border-border bg-surface py-2 pl-2 pr-3.5" style={{ animationDelay: "-2.2s" }}>
              <span className="orb h-7 w-7" aria-hidden="true" />
              <span className="dots" aria-hidden="true"><i /><i /><i /></span>
            </span>
          </div>
        </div>

        <div className="grid gap-6 rounded-2xl border border-border bg-surface p-5 sm:p-7" data-reveal style={css({ "--loop": `${LOOP}s` })}>
          <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-3">
            <p className="mono">One request, start to finish<span className="mx-3">·</span>OMS Mail Agent</p>
            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 font-mono text-xs text-text-2">
              <li className="flex items-center gap-2 text-accent">
                <span className="dots" aria-hidden="true"><i /><i /><i /></span>
                Running
              </li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-accent" />LLM step</li>
              <li className="flex items-center gap-2"><span className="h-2 w-2 rounded-full bg-text-3" />Deterministic code</li>
            </ul>
          </div>

          <div className="signal" aria-hidden="true">
            {pipeline.map((_, i) => (
              <span key={i} className="signal-node max-xl:hidden" style={{ left: `${((i + 0.5) / pipeline.length) * 100}%`, ...css({ "--at": at(i) }) }} />
            ))}
          </div>

          <ol className="grid grid-cols-2 gap-x-3 gap-y-7 sm:grid-cols-4 xl:grid-cols-7">
            {pipeline.map((step, i) => (
              <li key={step.title} className="grid content-start gap-3.5">
                <span className={`h-[3px] rounded-sm ${step.llm ? "bg-accent" : "bg-border"}`} />
                <span className="flex items-center justify-between">
                  <Icon name={step.icon} className={step.llm ? "text-accent" : "text-text-2"} />
                  <span className="font-mono text-xs text-text-3">0{i + 1}</span>
                </span>
                <h3 className="step-lit font-head text-xl font-semibold xl:[animation-delay:var(--at)]" style={css({ "--at": at(i) })}>{step.title}</h3>
                <p className="text-sm leading-[1.45] text-text-2">{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </div>

      <div className="wrap">
        <dl className="grid grid-cols-2 gap-x-6 gap-y-8 border-y border-border py-9 lg:grid-cols-4 lg:gap-10">
          {stats.map((s, i) => (
            <div key={s.label} className="flex flex-col-reverse justify-end" data-reveal style={css({ "--d": `${i * 70}ms` })}>
              <dt className="mt-2 max-w-[230px] text-sm leading-[1.45] text-text-2">{s.label}</dt>
              <dd className="font-head text-[clamp(40px,4.4vw,52px)] font-semibold leading-[1.1] tracking-[-0.03em]">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </div>

      <div className="ticker overflow-hidden py-6" aria-label={`Capabilities: ${ticker.join(", ")}`}>
        <div className="ticker-track flex w-max animate-ticker">
          {[0, 1].map((copy) => (
            <ul key={copy} className="flex items-center" aria-hidden="true">
              {[...ticker, ...ticker].map((word, i) => (
                <li key={i} className="flex items-center gap-10 pr-10 font-mono text-[13px] uppercase tracking-[0.12em] text-text-2">
                  {word}
                  <Icon name="sparkle" size={14} className="text-accent" />
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
