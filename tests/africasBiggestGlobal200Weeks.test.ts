import { describe, expect, it } from "vitest";
import { readFileSync } from "node:fs";
import { GET } from "../app/api/v1/africas-biggest/route";
import type { AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";
import { GLOBAL_200_READ_ON, GLOBAL_200_SOURCE, GLOBAL_200_WEEKS } from "../app/data/global200Weeks";

// 30 Dec 2026, Paul, of a count of African artists' weeks on the Billboard
// Global 200: "Can we track the top 5 here". Each artist's songs read off
// their own Global 200 chart history at Billboard that day.
const body = (await GET().json()) as { dataAsOf: string; data: AfricasBiggestData };
const d = body.data;
const all = d.groups.flatMap((g) => g.boards);
const board = (id: string) => {
  const b = all.find((x) => x.id === id);
  if (!b) throw new Error(`no ${id}`);
  return b;
};
const lines = (id: string) => board(id).rows.map((r) => `${r.rank}${r.tie ? "=" : ""} ${r.flag} ${r.name} ${r.value}${r.line ? ` (${r.line})` : ""}`);
const READ_30_DEC = { label: "Read", iso: "2026-12-30", long: "30 Dec 2026" };
const total = (name: string) => GLOBAL_200_WEEKS.find((a) => a.name === name)!.songs.reduce((n, [, w]) => n + w, 0);

describe("Africa's Biggest: most weeks on the Billboard Global 200", () => {
  it("adds up each artist's Global 200 songs: the top five", () => {
    expect(lines("most-global-200-weeks")).toEqual([
      "1 🇳🇬 Tems 148 weeks (6 songs)",
      "2 🇳🇬 Wizkid 137 weeks (7 songs)",
      "3 🇳🇬 Burna Boy 134 weeks (11 songs)",
      "4 🇳🇬 Rema 129 weeks (3 songs)",
      "5 🇿🇦 Tyla 104 weeks (5 songs)",
    ]);
    const b = board("most-global-200-weeks");
    expect([b.group, b.title, b.kind, b.source, b.counts, b.words, b.note]).toEqual([
      "billboard",
      "Most weeks on the Billboard Global 200",
      "amount",
      "Billboard",
      "The weeks of every song, lead or featured, added up",
      "weeks on the Billboard Global 200",
      "The chart began in September 2020.",
    ]);
    expect(b.date).toEqual(READ_30_DEC);
    expect([GLOBAL_200_READ_ON, GLOBAL_200_SOURCE]).toEqual([READ_30_DEC.iso, b.source]);
    expect(b.rows.map((r) => r.board)).toEqual(["tems", "wizkid", "burna-boy", "rema", "tyla"]);
    expect(b.rows.map((r) => r.country)).toEqual(["Nigeria", "Nigeria", "Nigeria", "Nigeria", "South Africa"]);
    for (const r of b.rows) expect(r.amount, r.name).toBe(total(r.name));
  });

  it("matches each page's Songs box, and the totals the count on X gives", () => {
    // Songs: the box at the top of each artist's Global 200 page, 30 Dec 2026.
    // Weeks: the count on X that asked for this board (Tems 148, Wizkid 137,
    // Burna Boy 134, Rema 129, Tyla 104), typed apart from the rows it checks.
    const READ: Record<string, [weeks: number, songs: number]> = { Tems: [148, 6], Wizkid: [137, 7], "Burna Boy": [134, 11], Rema: [129, 3], Tyla: [104, 5] };
    expect(Object.fromEntries(GLOBAL_200_WEEKS.map((a) => [a.name, [total(a.name), a.songs.length]]))).toEqual(READ);
    for (const a of GLOBAL_200_WEEKS) {
      expect(a.slug, a.name).toMatch(/^[a-z0-9-]+$/);
      expect(new Set(a.songs.map(([title]) => title)).size, a.name).toBe(a.songs.length);
      for (const [title, weeks] of a.songs) expect(Number.isInteger(weeks) && weeks >= 1, `${a.name}: ${title}`).toBe(true);
    }
    // "Essence" counts for both of the African artists it credits.
    const essence = (name: string) => GLOBAL_200_WEEKS.find((a) => a.name === name)!.songs.find(([title]) => title === "Essence");
    expect([essence("Wizkid"), essence("Tems")]).toEqual([
      ["Essence", 29],
      ["Essence", 29],
    ]);
  });

  it("sits beside the Hot 100's weeks, on the page and in the measures, and leaves the answer's lines alone", () => {
    const ids = d.groups.find((g) => g.id === "billboard")!.boards.map((b) => b.id);
    expect(ids.indexOf("most-global-200-weeks")).toBe(ids.indexOf("most-hot-100-weeks") + 1);
    expect(ids.at(-1)).toBe("most-uk-singles-weeks");
    const ms = d.measures.map((m) => m.board);
    expect(ms.indexOf("most-global-200-weeks")).toBe(ms.indexOf("most-hot-100-weeks") + 1);
    expect(d.measures.find((m) => m.board === "most-global-200-weeks")).toEqual({
      board: "most-global-200-weeks",
      measure: "Most weeks on the Billboard Global 200",
      leader: "Tems",
      figure: "148",
      next: "Wizkid, 137",
    });
    // Tems's line stays her first lead, the Hot 100's weeks, which comes first in the measures.
    expect(d.answer.text).toContain("Tems has the most weeks on the Hot 100");
    expect(d.answer.text).not.toContain("the most weeks on the Billboard Global 200");
  });

  it("answers who has the most weeks on the Global 200, in words, after the Hot 100's question", () => {
    const q = "Which African artist has the most weeks on the Billboard Global 200?";
    expect(d.questions.find((x) => x.q === q)?.a).toBe("Tems, with 148 weeks over six songs. Wizkid is next with 137.");
    const qs = d.questions.map((x) => x.q);
    expect(qs.indexOf(q)).toBe(qs.indexOf("Which African artist has the most weeks on the Billboard Hot 100?") + 1);
  });

  it("the weekly monitor issue reads GLOBAL_200_READ_ON from this file", () => {
    // Pulled out of scripts/check-stats.mjs rather than restated, as the Hot
    // 100's test does, so a renamed constant or a moved file fails here and
    // not as a silent "read date not found" row in the Monday issue.
    const monitor = readFileSync("scripts/check-stats.mjs", "utf8");
    const at = monitor.indexOf('file: "app/data/global200Weeks.ts"');
    expect(at, "check-stats.mjs has no HAND_READS entry for the Global 200 weeks board").toBeGreaterThan(-1);
    const entry = monitor.slice(at);
    const re = /re: \/(.+?)\/,/.exec(entry)?.[1];
    expect(re, "the entry has no read-date pattern").toBeTruthy();
    expect(new RegExp(re!).exec(readFileSync("app/data/global200Weeks.ts", "utf8"))?.[1]).toBe(GLOBAL_200_READ_ON);
    // A new issue every week: asked about on the Monday after the next one is out.
    expect([Number(/everyDays: (\d+)/.exec(entry)?.[1]), Number(/slack: (\d+)/.exec(entry)?.[1])]).toEqual([7, 1]);
    expect(monitor.slice(monitor.lastIndexOf("label:", at))).toMatch(/^label: "Most weeks on the Billboard Global 200[^"]*\/records\/africas-biggest/);
  });
});
