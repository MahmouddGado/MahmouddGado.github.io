"use client";

import { useEffect, useRef, useState } from "react";
import { starters } from "@/data/knowledge";
import { ChatPanel, useChat } from "./Chat";

// The floating chat in the bottom-right corner of every screen.
export function ChatWidget() {
  const chat = useChat();
  const [open, setOpen] = useState(false);
  const [hint, setHint] = useState(false);
  const launcher = useRef<HTMLButtonElement>(null);

  // Show the hint bubble a few seconds after arrival, then take it away so it never sits over content.
  useEffect(() => {
    const show = window.setTimeout(() => setHint(true), 4000);
    const hide = window.setTimeout(() => setHint(false), 11000);
    return () => {
      clearTimeout(show);
      clearTimeout(hide);
    };
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        launcher.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    document.getElementById("widget-input")?.focus();
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  // "Ask AI" links elsewhere on the page open the widget.
  useEffect(() => {
    const onOpen = () => setOpen(true);
    window.addEventListener("open-chat", onOpen);
    return () => window.removeEventListener("open-chat", onOpen);
  }, []);

  return (
    <div className="fixed bottom-4 right-4 z-40 flex flex-col items-end gap-3 sm:bottom-6 sm:right-6">
      {open ? (
        <div role="dialog" aria-label="Chat with Gado Agent" className="rise">
          <ChatPanel
            chat={chat}
            suggestions={starters}
            onClose={() => {
              setOpen(false);
              launcher.current?.focus();
            }}
            onHandoff={() => setOpen(false)}
            inputId="widget-input"
            className="h-[min(640px,calc(100dvh-7rem))] w-[min(400px,calc(100vw-2rem))] shadow-[0_24px_60px_rgb(0_0_0/0.55)]"
          />
        </div>
      ) : (
        hint && (
          <p className="rise rounded-xl rounded-br-sm border border-border bg-surface-2 px-4 py-3 text-sm shadow-[0_8px_24px_rgb(0_0_0/0.4)] max-sm:hidden">
            Ask me anything about Mahmoud
          </p>
        )
      )}
      {!open && (
        <button
          ref={launcher}
          type="button"
          onClick={() => setOpen(true)}
          aria-label="Open chat: ask AI about Mahmoud"
          className="flex cursor-pointer items-center gap-2.5 rounded-full bg-accent p-2.5 font-semibold sm:pr-[18px] text-accent-ink shadow-[0_8px_24px_rgb(0_0_0/0.4)] transition-transform hover:-translate-y-0.5"
        >
          <span className="orb h-10 w-10 ring-2 ring-accent-ink/20" aria-hidden="true" />
          <span className="max-sm:sr-only">Ask AI</span>
        </button>
      )}
    </div>
  );
}
