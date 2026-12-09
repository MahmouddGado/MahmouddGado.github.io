import { knowledge, unknown, type Entry } from "@/data/knowledge";

export type Reply = {
  text: string[];
  sources: string[];
  followUps: string[];
  known: boolean;
};

const STRONG = 3;
const WEAK = 1;
const THRESHOLD = 3;

const normalise = (s: string) =>
  ` ${s
    .toLowerCase()
    .replace(/[^a-z0-9/+\-\s]/g, " ")
    .replace(/\s+/g, " ")
    .trim()} `;

// A term matches on word boundaries; a term ending in a stem (e.g. "hallucinat") matches as a prefix.
function has(question: string, term: string) {
  const t = term.toLowerCase();
  if (question.includes(` ${t} `)) return true;
  if (t.length >= 6) return question.includes(` ${t}`);
  // Plurals only for real words: "hi" must not match "his".
  return t.length >= 4 && question.includes(` ${t}s `);
}

function score(question: string, entry: Entry) {
  let strong = 0;
  for (const term of entry.strong) if (has(question, term)) strong += STRONG + term.split(" ").length - 1;
  if (strong === 0) return 0;
  let weak = 0;
  for (const term of entry.weak ?? []) if (has(question, term)) weak += WEAK;
  return strong + weak;
}

export function answer(input: string): Reply {
  const question = normalise(input);
  let best: Entry | undefined;
  let bestScore = 0;
  for (const entry of knowledge) {
    const s = score(question, entry);
    if (s > bestScore) {
      best = entry;
      bestScore = s;
    }
  }
  if (!best || bestScore < THRESHOLD) {
    return { text: unknown, sources: [], followUps: [], known: false };
  }
  return { text: best.answer, sources: best.sources, followUps: best.followUps ?? [], known: true };
}
