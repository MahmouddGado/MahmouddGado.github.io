"use client";

import { useEffect, useState } from "react";
import { nav } from "@/data/site";
import { Icon } from "./Icon";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [stuck, setStuck] = useState(false);

  useEffect(() => {
    const onScroll = () => setStuck(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const askAi = () => {
    setOpen(false);
    window.dispatchEvent(new Event("open-chat"));
  };

  return (
    <header className={`sticky top-0 z-30 border-b backdrop-blur-md transition-colors ${stuck ? "border-border bg-bg/85" : "border-transparent bg-bg/60"}`}>
      <div className="wrap flex items-center justify-between gap-6 py-5">
        <a href="#top" className="flex items-center gap-3 font-head text-lg font-semibold">
          <span className="grid h-9 w-9 place-items-center rounded-lg bg-accent font-mono text-[13px] font-bold text-accent-ink">MG</span>
          Mahmoud Gado
        </a>

        <nav
          id="site-nav"
          aria-label="Main"
          className={`max-lg:absolute max-lg:inset-x-0 max-lg:top-full max-lg:border-b max-lg:border-border max-lg:bg-bg max-lg:px-5 max-lg:pb-5 ${open ? "max-lg:block" : "max-lg:hidden"}`}
        >
          <ul className="flex items-center gap-9 text-[15px] text-text-2 max-lg:flex-col max-lg:items-stretch max-lg:gap-0">
            {nav.map((item) => (
              <li key={item.href}>
                <a href={item.href} onClick={() => setOpen(false)} className="block transition-colors hover:text-text max-lg:border-t max-lg:border-border max-lg:py-3.5 max-lg:text-lg max-lg:text-text">
                  {item.label}
                </a>
              </li>
            ))}
            <li>
              <button type="button" onClick={askAi} className="flex cursor-pointer items-center gap-1.5 text-accent max-lg:w-full max-lg:border-t max-lg:border-border max-lg:py-3.5 max-lg:text-lg">
                <Icon name="sparkles" size={15} />
                Ask AI
              </button>
            </li>
          </ul>
        </nav>

        <div className="flex items-center gap-5">
          <span className="hidden items-center gap-2 font-mono text-xs text-text-2 xl:flex">
            <span className="pulse-dot h-2 w-2 rounded-full bg-accent" />
            Open to remote work
          </span>
          <a href="#contact" className="btn !px-[18px] !py-2.5 text-sm max-sm:hidden">
            Let&apos;s talk
          </a>
          <button
            type="button"
            className="grid h-11 w-11 cursor-pointer place-items-center rounded-lg border border-border lg:hidden"
            aria-expanded={open}
            aria-controls="site-nav"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} />
          </button>
        </div>
      </div>
    </header>
  );
}
