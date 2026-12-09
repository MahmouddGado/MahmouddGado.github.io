"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { answer, type Reply } from "@/lib/agent";
import { greeting } from "@/data/knowledge";
import { Icon } from "./Icon";

type Message = { role: "user"; text: string } | ({ role: "agent" } & Reply);

const READING_MS = 700;
const WORD_MS = 33; // about 30 words a second

export function useChat() {
  const [messages, setMessages] = useState<Message[]>([]);
  const [thinking, setThinking] = useState(false);
  const [stream, setStream] = useState<{ reply: Reply; shown: number } | null>(null);
  const timers = useRef<number[]>([]);

  useEffect(() => () => timers.current.forEach(clearTimeout), []);

  const busy = thinking || stream !== null;

  const send = useCallback(
    (raw: string) => {
      const text = raw.trim();
      if (!text || busy) return;
      setMessages((m) => [...m, { role: "user", text }]);
      const reply = answer(text);
      const finish = () => {
        setStream(null);
        setMessages((m) => [...m, { role: "agent", ...reply }]);
      };
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
        finish();
        return;
      }
      setThinking(true);
      const total = reply.text.join(" ").split(" ").length;
      timers.current.push(
        window.setTimeout(() => {
          setThinking(false);
          let shown = 0;
          const step = () => {
            shown += 1;
            if (shown >= total) return finish();
            setStream({ reply, shown });
            timers.current.push(window.setTimeout(step, WORD_MS));
          };
          step();
        }, READING_MS),
      );
    },
    [busy],
  );

  return { messages, thinking, stream, busy, send };
}

type ChatState = ReturnType<typeof useChat>;

// Shows the first `limit` words of a multi-paragraph answer.
function Paragraphs({ text, limit = Infinity }: { text: string[]; limit?: number }) {
  const paragraphs = text.map((p) => p.split(" "));
  // Words already used by the paragraphs before each one.
  const before = paragraphs.map((_, i) => paragraphs.slice(0, i).reduce((n, w) => n + w.length, 0));
  return (
    <>
      {paragraphs.map((words, i) => {
        const left = limit - before[i];
        if (left <= 0) return null;
        return (
          <p key={i} className="text-[15px] leading-[1.6]">
            {words.slice(0, left).join(" ")}
          </p>
        );
      })}
    </>
  );
}

function Sources({ sources }: { sources: string[] }) {
  if (!sources.length) return null;
  return (
    <ul className="flex flex-wrap items-center gap-1.5">
      <li className="mono !text-[10px]">From</li>
      {sources.map((s) => (
        <li key={s} className="rounded border border-border px-2 py-1 font-mono text-[10px] text-text-2">
          {s}
        </li>
      ))}
    </ul>
  );
}

export function ChatPanel({
  chat,
  suggestions = [],
  onClose,
  onHandoff,
  inputId,
  className = "",
}: {
  chat: ChatState;
  suggestions?: string[];
  onClose?: () => void;
  onHandoff?: () => void;
  inputId: string;
  className?: string;
}) {
  const { messages, thinking, stream, busy, send } = chat;
  const [value, setValue] = useState("");
  const scroller = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = scroller.current;
    if (el) el.scrollTop = el.scrollHeight;
  }, [messages, thinking, stream]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    send(value);
    setValue("");
  };

  const last = messages[messages.length - 1];
  const followUps = !busy && last?.role === "agent" ? last.followUps : [];

  return (
    <div className={`flex flex-col overflow-hidden rounded-2xl border border-border bg-surface ${className}`}>
      <div className="flex items-center gap-3 border-b border-border px-5 py-4">
        <span className="orb h-9 w-9" aria-hidden="true" />
        <div className="min-w-0 flex-1">
          <p className="font-head text-[17px] font-semibold leading-tight">Gado Agent</p>
          <p className="text-xs text-text-2">Answers from the CV and project notes</p>
        </div>
        {onClose ? (
          <button type="button" onClick={onClose} aria-label="Close chat" className="grid h-10 w-10 cursor-pointer place-items-center rounded-lg text-text-2 hover:bg-surface-2 hover:text-text">
            <Icon name="x" size={18} />
          </button>
        ) : (
          <span className="mono flex items-center gap-2">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            Online
          </span>
        )}
      </div>

      <div ref={scroller} className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto p-5" aria-live="polite">
        <div className="grid gap-2.5">
          <Paragraphs text={greeting} />
        </div>

        {messages.length === 0 && suggestions.length > 0 && (
          <ul className="grid justify-items-start gap-2">
            {suggestions.map((q) => (
              <li key={q}>
                <button type="button" onClick={() => send(q)} className="cursor-pointer rounded-lg border border-border px-3.5 py-2 text-left text-sm transition-colors hover:border-text-3 hover:bg-surface-2">
                  {q}
                </button>
              </li>
            ))}
          </ul>
        )}

        {messages.map((m, i) =>
          m.role === "user" ? (
            <div key={i} className="flex justify-end">
              <p className="max-w-[85%] rounded-xl rounded-br-sm bg-surface-2 px-3.5 py-2.5 text-[15px] leading-snug">{m.text}</p>
            </div>
          ) : (
            <div key={i} className="grid gap-2.5">
              <Paragraphs text={m.text} />
              <Sources sources={m.sources} />
              {!m.known && (
                <a href="#contact" onClick={onHandoff} className="btn btn-primary !w-fit !px-4 !py-2.5 text-sm">
                  Send him a message
                  <Icon name="arrow-up-right" size={16} />
                </a>
              )}
            </div>
          ),
        )}

        {thinking && (
          <div className="flex items-center gap-3">
            <span className="dots" aria-hidden="true">
              <i />
              <i />
              <i />
            </span>
            <span className="text-[13px] text-text-3">Reading project notes</span>
          </div>
        )}

        {stream && (
          <div className="grid gap-2.5" aria-hidden="true">
            <Paragraphs text={stream.reply.text} limit={stream.shown} />
          </div>
        )}

        {followUps.length > 0 && (
          <ul className="flex flex-wrap gap-2">
            {followUps.map((q) => (
              <li key={q}>
                <button type="button" onClick={() => send(q)} className="cursor-pointer rounded-lg border border-border px-3 py-2 text-left text-[13px] transition-colors hover:border-text-3 hover:bg-surface-2">
                  {q}
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <form onSubmit={submit} className="flex items-center gap-3 border-t border-border py-3 pl-5 pr-3">
        <label htmlFor={inputId} className="sr-only">
          Ask a question about Mahmoud or his systems
        </label>
        <input
          id={inputId}
          value={value}
          onChange={(e) => setValue(e.target.value)}
          placeholder="Ask about a project, a skill or availability"
          autoComplete="off"
          className="min-w-0 flex-1 bg-transparent py-2 text-[15px] outline-none placeholder:text-text-3"
        />
        <button type="submit" disabled={busy || !value.trim()} aria-label="Send question" className="grid h-11 w-11 flex-none cursor-pointer place-items-center rounded-lg bg-accent text-accent-ink transition-opacity disabled:cursor-default disabled:opacity-40">
          <Icon name="arrow-up" size={20} />
        </button>
      </form>
    </div>
  );
}
