"use client";

import { useState } from "react";
import { contact, nav } from "@/data/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <header className="sticky top-0 z-30 border-b border-border bg-bg/[0.88] backdrop-blur-md">
      <div className="wrap flex items-center justify-between gap-6 py-3.5">
        <a href="#top" className="flex items-center gap-3 font-head text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent font-mono text-[13px] font-bold text-accent-ink">MG</span>
          Mahmoud Gado
        </a>

        <nav aria-label="Main" className="max-md:hidden">
          <ul className="flex gap-8 text-[15px] text-text-2">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} className="transition-colors hover:text-accent">{item.label}</a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-5 max-md:hidden">
          <span className="flex items-center gap-2 font-mono text-xs text-text-2 max-lg:hidden">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            Open to remote work
          </span>
          <a href="#contact" className="btn btn-primary !px-[18px] !py-2.5 text-sm">
            Let&apos;s talk
          </a>
        </div>

        <button
          type="button"
          className="h-11 cursor-pointer rounded border border-border px-4 text-sm font-medium md:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((v) => !v)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <nav id="mobile-nav" aria-label="Main" className="grid px-5 pb-4 text-lg md:hidden">
          {nav.map((item) => (
            <a key={item.href} href={item.href} onClick={close} className="border-t border-border py-3.5 transition-colors hover:text-accent">
              {item.label}
            </a>
          ))}
          <a href={contact.cv} download onClick={close} className="border-t border-border py-3.5 transition-colors hover:text-accent">
            ↓ Download CV
          </a>
          <a href="#contact" onClick={close} className="mt-2 rounded bg-accent p-3.5 text-center font-semibold text-accent-ink">
            Let&apos;s talk
          </a>
        </nav>
      )}
    </header>
  );
}
