"use client";

import { ChatPanel, useChat } from "./Chat";
import { Icon } from "./Icon";

const questions = [
  "What has he shipped to production?",
  "Can he build a RAG assistant for our documents?",
  "Which stacks does he work in?",
  "Is he open to remote work?",
];

export function AskAgent() {
  const chat = useChat();
  return (
    <section id="ask" className="wrap grid items-center gap-12 pt-[clamp(64px,8vw,104px)] lg:grid-cols-[1fr_minmax(0,600px)] lg:gap-20">
      <div data-reveal>
        <p className="eyebrow">
          <span>05</span>Ask the agent
        </p>
        <h2 className="h2 mt-4">Don&apos;t read the page. Ask it.</h2>
        <p className="mt-4 max-w-[500px] text-lg text-text-2">
          An assistant that knows my CV and project notes answers questions about my work. It answers only from what is on this site, and says so when it doesn&apos;t know.
        </p>
        <p className="mono mt-9">Try asking</p>
        <ul className="mt-2.5 grid justify-items-start gap-2.5">
          {questions.map((q) => (
            <li key={q}>
              <button type="button" onClick={() => chat.send(q)} disabled={chat.busy} className="flex cursor-pointer items-center gap-2.5 rounded-lg border border-border px-4 py-[11px] text-left text-[15px] transition-colors hover:border-text-3 hover:bg-surface disabled:cursor-default disabled:opacity-60">
                {q}
                <Icon name="arrow-up-right" size={16} className="flex-none text-text-3" />
              </button>
            </li>
          ))}
        </ul>
      </div>
      <div data-reveal style={{ "--d": "120ms" } as React.CSSProperties}>
        <ChatPanel chat={chat} inputId="ask-input" className="h-[560px]" />
      </div>
    </section>
  );
}
