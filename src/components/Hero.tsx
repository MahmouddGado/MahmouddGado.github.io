import Image from "next/image";
import { contact, stats } from "@/data/site";
import { NeuralNet } from "./NeuralNet";
import { PortraitScan } from "./PortraitScan";

const css = (vars: Record<string, string>) => vars as React.CSSProperties;

export function Hero() {
  return (
    <>
      <section
        id="top"
        className="wrap relative grid grid-cols-[repeat(auto-fit,minmax(min(100%,460px),1fr))] items-center gap-[clamp(32px,5vw,72px)] pb-[clamp(36px,5vw,64px)] pt-[clamp(24px,6vw,88px)]"
      >
        <NeuralNet className="max-md:opacity-50" />
        <div className="relative z-[1] grid gap-6 md:gap-7">
          {/* Phones: who this is, at a glance, before the pitch. */}
          <div className="rise flex items-center gap-4 md:hidden">
            <div className="relative w-[136px] flex-none">
              <div className="relative aspect-[4/5] overflow-hidden rounded-xl border border-border">
                <Image src="/portrait-ai.jpg" alt="Illustrated portrait of Mahmoud Gado" fill priority sizes="136px" className="object-cover" />
              </div>
              <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-xl">
                <PortraitScan id="scan-glow-sm" />
              </div>
            </div>
            <div className="grid min-w-0 justify-items-start gap-1.5">
              <p className="font-head text-2xl font-semibold leading-[1.1]">{contact.name}</p>
              <p className="font-mono text-xs uppercase tracking-[0.08em] text-accent">{contact.role}</p>
              <p className="text-sm text-text-2">Forward Deployed · Cairo, Egypt</p>
              <p className="mt-1 flex items-center gap-2 rounded-full border border-border px-2.5 py-1 font-mono text-[11px] text-text-2">
                <span className="pulse-dot h-1.5 w-1.5 rounded-full bg-accent" />
                Open to remote work
              </p>
            </div>
          </div>
          <p className="rise flex flex-wrap max-md:hidden gap-x-3.5 gap-y-1 font-mono text-[13px] uppercase tracking-[0.12em] text-text-2">
            <span className="font-bold text-accent" aria-hidden="true">&gt;_</span>
            <span>Applied AI Engineer</span>
            <span className="text-text-3" aria-hidden="true">/</span>
            <span>Forward Deployed</span>
            <span className="text-text-3" aria-hidden="true">/</span>
            <span>Cairo, Egypt</span>
          </p>
          <h1 className="rise font-head text-[clamp(34px,5.4vw,68px)] font-semibold leading-[1.02] tracking-[-0.035em] [text-wrap:balance]" style={css({ "--d": "90ms" })}>
            I turn slow, manual work into AI systems that <span className="text-accent">run themselves.</span>
          </h1>
          <p className="rise max-w-[600px] text-[clamp(17px,1.5vw,20px)] text-text-2 [text-wrap:pretty]" style={css({ "--d": "180ms" })}>
            I build LLM agents, RAG pipelines and the web and mobile apps around them, then deploy them into real fintech and enterprise systems. From the first discovery call to production.
          </p>
          <div className="rise flex flex-wrap gap-3" style={css({ "--d": "270ms" })}>
            <a href="#contact" className="btn btn-primary flex-1 max-md:px-3 md:max-w-[240px] md:flex-[1_1_180px]">
              Start a project ↗
            </a>
            <a href={contact.cv} download className="btn flex-1 max-md:px-3 md:max-w-[240px] md:flex-[1_1_180px]">
              ↓ Download CV
            </a>
          </div>
          <ul className="rise flex flex-wrap gap-x-5 gap-y-2 font-mono text-[13px] text-text-2 md:hidden" style={css({ "--d": "360ms" })}>
            <li><a href={contact.linkedin} target="_blank" rel="noreferrer" className="underline underline-offset-4">LinkedIn ↗</a></li>
            <li><a href={contact.github} target="_blank" rel="noreferrer" className="underline underline-offset-4">GitHub ↗</a></li>
            <li><a href={`mailto:${contact.email}`} className="underline underline-offset-4">Email ↗</a></li>
          </ul>
        </div>

        <div className="portrait-in relative z-[1] w-full max-w-[400px] justify-self-end max-md:hidden">
          <div className="relative aspect-[4/5] overflow-hidden rounded-2xl border border-border">
            <Image src="/portrait-ai.jpg" alt="Illustrated portrait of Mahmoud Gado" fill priority sizes="400px" className="object-cover" />
            <div className="absolute inset-x-0 bottom-0 bg-gradient-to-b from-transparent to-bg/[0.92] px-6 pb-[22px] pt-[60px]">
              <p className="font-head text-[22px] font-semibold">{contact.name}</p>
              <p className="mt-1 font-mono text-xs uppercase tracking-[0.08em] text-accent">{contact.role}</p>
            </div>
          </div>
          <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-2xl">
            <PortraitScan id="scan-glow-lg" />
          </div>
        </div>
      </section>

      <section id="stats" className="wrap" aria-label="In numbers">
        <dl className="grid grid-cols-[repeat(auto-fit,minmax(min(100%,150px),1fr))] gap-x-8 gap-y-7 border-y border-border py-7">
          {stats.map((s) => (
            <div key={s.label} className="flex flex-col-reverse justify-end">
              <dt className="mt-1.5 max-w-[230px] text-sm leading-[1.45] text-text-2">{s.label}</dt>
              <dd className="font-head text-[clamp(34px,3.6vw,48px)] font-semibold leading-[1.1] tracking-[-0.03em]">
                <span data-count={s.value}>{s.value}</span>
                {s.suffix}
              </dd>
            </div>
          ))}
        </dl>
      </section>
    </>
  );
}
