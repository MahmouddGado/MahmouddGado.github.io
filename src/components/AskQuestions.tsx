"use client";

import { questions } from "@/data/site";

// Each question opens the chat widget and asks it there.
export function AskQuestions() {
  return (
    <div className="flex flex-wrap gap-2">
      {questions.map((q) => (
        <button
          key={q}
          type="button"
          onClick={() => window.dispatchEvent(new CustomEvent("open-chat", { detail: q }))}
          className="cursor-pointer rounded border border-border px-3.5 py-2.5 text-left text-sm transition-colors hover:border-text-3 hover:bg-surface"
        >
          {q}
        </button>
      ))}
    </div>
  );
}
