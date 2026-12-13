"use client";

import { useEffect, useState } from "react";
import { contact } from "@/data/site";
import snapshot from "@/data/contributions.json";

// [date "YYYY-MM-DD", contributions that day, level 0 to 4]
type Day = [date: string, count: number, level: number];
type Data = { total: number; days: Day[] };

const USER = contact.github.split("/").pop();
// A public mirror of the profile's contribution calendar that browsers are allowed to read.
const SOURCE = `https://github-contributions-api.jogruber.de/v4/${USER}?y=last`;

// GitHub's own dark-theme greens, so the card reads as the profile calendar it mirrors.
const LEVELS = ["bg-[#151b23]", "bg-[#033a16]", "bg-[#196c2e]", "bg-[#2ea043]", "bg-[#56d364]"];
const utc = (date: string) => new Date(`${date}T00:00:00Z`);
const fmt = (date: string, options: Intl.DateTimeFormatOptions) => utc(date).toLocaleDateString("en-US", { timeZone: "UTC", ...options });

// The last twelve months of GitHub activity.
// contributions.json is a copy of the calendar as the profile owner sees it, private work included
// (transcribed from a screenshot taken on 13 Dec 2026; the per-day counts are estimates that add up
// to the real total). The public calendar leaves private work out, so the live numbers only take
// over once they show at least as much as the saved copy.
export function ContributionGraph() {
  const [data, setData] = useState<Data>(snapshot as Data);

  useEffect(() => {
    const abort = new AbortController();
    fetch(SOURCE, { signal: abort.signal })
      .then((res) => (res.ok ? res.json() : Promise.reject(new Error("unavailable"))))
      .then((json: { total: { lastYear: number }; contributions: { date: string; count: number; level: number }[] }) => {
        if (!json.contributions?.length || json.total.lastYear < snapshot.total) return;
        setData({ total: json.total.lastYear, days: json.contributions.map((c) => [c.date, c.count, c.level]) });
      })
      .catch(() => {
        // Offline or the mirror is down: the saved copy stays on screen.
      });
    return () => abort.abort();
  }, []);

  const { days, total } = data;
  const offset = utc(days[0][0]).getUTCDay(); // Sunday is row 0
  const weeks = Math.ceil((offset + days.length) / 7);
  const first = days[0][0];
  const last = days[days.length - 1][0];

  // A month is labelled above the first week that starts in it.
  const months: { week: number; label: string }[] = [];
  for (let w = 0; w < weeks; w++) {
    const day = days[Math.max(0, w * 7 - offset)];
    const label = fmt(day[0], { month: "short" });
    const prev = months[months.length - 1];
    if (!prev) months.push({ week: w, label });
    else if (prev.label !== label) {
      // A sliver of a month at the left edge would collide with the next label.
      if (prev.week === 0 && w < 3) months.pop();
      months.push({ week: w, label });
    }
  }

  return (
    <figure className="grid gap-4 rounded-2xl border border-[#3d444d] bg-[#0d1117] p-[clamp(18px,3vw,28px)] text-text">
      <figcaption className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
        <span className="font-head text-xl font-semibold">
          {total.toLocaleString("en-US")} contributions in the last year
        </span>
        <span className="font-mono text-xs text-text-2">
          {fmt(first, { month: "short", year: "numeric" })} to {fmt(last, { month: "short", year: "numeric" })}
        </span>
      </figcaption>

      {/* Newest weeks sit on the right, so a narrow screen starts scrolled to them. */}
      <div className="overflow-x-auto [direction:rtl]">
        <div
          role="img"
          aria-label={`GitHub contribution calendar: ${total} contributions between ${fmt(first, { month: "long", year: "numeric" })} and ${fmt(last, { month: "long", year: "numeric" })}`}
          className="grid min-w-[720px] gap-[3px] [direction:ltr]"
          style={{ gridTemplateColumns: `28px repeat(${weeks}, minmax(0, 1fr))` }}
        >
          {months.map((m) => (
            <span key={`${m.label}-${m.week}`} aria-hidden="true" className="whitespace-nowrap pb-1 font-mono text-[11px] text-text-2" style={{ gridRow: 1, gridColumn: m.week + 2 }}>
              {m.label}
            </span>
          ))}
          {["Mon", "Wed", "Fri"].map((d, i) => (
            <span key={d} aria-hidden="true" className="self-center font-mono text-[11px] leading-none text-text-2" style={{ gridRow: i * 2 + 3, gridColumn: 1 }}>
              {d}
            </span>
          ))}
          {days.map(([date, count, level], i) => (
            <span
              key={date}
              aria-hidden="true"
              title={`${count} contribution${count === 1 ? "" : "s"} on ${fmt(date, { month: "short", day: "numeric", year: "numeric" })}`}
              className={`aspect-square rounded-[3px] ${LEVELS[level] ?? LEVELS[0]}`}
              style={{ gridRow: ((i + offset) % 7) + 2, gridColumn: Math.floor((i + offset) / 7) + 2 }}
            />
          ))}
        </div>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-x-6 gap-y-2 font-mono text-xs text-text-2">
        <a href={contact.github} target="_blank" rel="noreferrer" className="underline underline-offset-4 transition-colors hover:text-accent">
          github.com/{USER} ↗
        </a>
        <span className="flex items-center gap-1.5" aria-hidden="true">
          Less
          {LEVELS.map((c) => (
            <span key={c} className={`h-3 w-3 rounded-[3px] ${c}`} />
          ))}
          More
        </span>
      </div>
    </figure>
  );
}
