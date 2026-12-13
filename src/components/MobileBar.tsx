"use client";

import { useEffect, useState } from "react";
import { contact } from "@/data/site";

const item = "flex h-12 flex-1 cursor-pointer items-center justify-center gap-2 rounded text-sm font-semibold";

// Phones only: the three things a visitor most often wants, always one tap away.
// It stays out of the way at the top of the page, while the contact form is on screen and while the chat is open.
export function MobileBar() {
  const [scrolled, setScrolled] = useState(false);
  const [atContact, setAtContact] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 480);
    window.addEventListener("scroll", onScroll, { passive: true });
    const target = document.getElementById("contact");
    const observer = new IntersectionObserver(([entry]) => setAtContact(entry.isIntersecting), { rootMargin: "0px 0px -30% 0px" });
    if (target) observer.observe(target);
    return () => {
      window.removeEventListener("scroll", onScroll);
      observer.disconnect();
    };
  }, []);

  const shown = scrolled && !atContact;

  return (
    <div
      inert={!shown}
      className={`fixed inset-x-0 bottom-0 z-30 border-t border-border bg-bg/95 px-3 pt-2.5 backdrop-blur-md transition-transform duration-300 pb-[max(0.625rem,env(safe-area-inset-bottom))] [[data-chat-open]_&]:translate-y-full md:hidden ${shown ? "" : "translate-y-full"}`}
    >
      <div className="flex gap-2">
        <a href={contact.cv} download className={`${item} border border-border`}>
          ↓ CV
        </a>
        <a href="#contact" className={`${item} bg-accent text-accent-ink`}>
          Contact
        </a>
        <button type="button" onClick={() => window.dispatchEvent(new Event("open-chat"))} className={`${item} border border-border`}>
          <span className="orb h-5 w-5" aria-hidden="true" />
          Ask AI
        </button>
      </div>
    </div>
  );
}
