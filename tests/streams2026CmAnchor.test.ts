import { describe, it, expect } from "vitest";
// @ts-expect-error — plain .mjs helper, no types
import { alignLedgers } from "../scripts/stats-lib.mjs";
import { readFileSync } from "node:fs";
import { join } from "node:path";
import {
  statBoxes,
  pastMark,
  streamsOf,
  streamsRecordOf,
  recordNote2025,
  runningYearMarks,
  streamsRecord2025,
  type RankRow,
} from "../app/data/africasBiggest";
import { updates } from "../app/data/updates";
import { allFirsts } from "../app/data/firsts";

/**
 * The 30 Dec 2026 re-anchor of the 2026 running-streams board, on ChartMasters'
 * Playcounts Tool read directly, all five on one read, with the career offset
 * (docs/sourcing/chartmasters/reads/2026-12-30.json).
 *
 * The board was held at its 22 Dec checkpoint: the bot banked no daily for
 * Wizkid's 23 and 24 Dec (kworb built no pages for those days, and his 25 Dec
 * page fell 51,195,069 below his 22 Dec page) or for Tems' 27 Dec (her 28 Dec
 * page moved 3,131,873, under its own daily), so no later day could be
 * published for all five. The career total was held as well: kworb's raw sum
 * for Burna Boy fell 10,049,458 on its 28 Dec page and moved 23,779 on its
 * 29 Dec page while ChartMasters kept rising. Paul, 30 Dec, asked for the
 * ChartMasters links ("give me the chartmasters links for the 8 artists"),
 * then for the dated ones ("give other links to opens as well"), and opened
 * each himself. On his rule of 14 Oct ("use
 * chartmasters for all 5"), all five move together, on one read, through
 * ChartMasters' 28 Dec, a day every page printed, so nothing is inferred. They
 * are paired with kworb's 29 Dec pages, the run taking --kworb-frozen for Tems,
 * whose page was on 28 Dec, and --force for the offset's +38,013,358 step.
 * These hold the rows to that read, the pairs to kworb's pages as read, the
 * offset's step to both read files, and the shipped board to the reason it
 * was needed.
 *
 * The 12 Dec 2026 re-anchor before it (docs/sourcing/chartmasters/reads/2026-12-12.json)
 * read the Tool through 10 Dec, paired with kworb's 11 Dec pages (Tems
 * --kworb-frozen); the offset's −18,912,973 step was inside the guard. The
 * board was held at its 27 Nov checkpoint: kworb never built Burna Boy's
 * 1 Dec page or Tems' 28 and 29 Nov pages, so no later day could be published
 * for all five. The career offset had drifted as well: kworb's 30 Nov page moved
 * 18,765,164 more than its own daily, and raw plus the offset carried it. Paul,
 * 12 Dec: "update all number on the website that needs chartsmaster to update".
 * On his rule of 14 Oct ("use chartmasters for all 5"), all five move together,
 * on one read, through ChartMasters' 10 Dec, a day every page printed, so
 * nothing is inferred. They are paired with kworb's 11 Dec pages, the run
 * taking --kworb-frozen for Tems, whose page was on 10 Dec; the offset's step
 * was inside the script's guard. These hold the rows to that read, the pairs to
 * kworb's pages as read, the offset's step to both read files, and the shipped
 * board to the reason it was needed.
 *
 * The 18 Nov 2026 re-anchor before it (docs/sourcing/chartmasters/reads/2026-11-18.json)
 * read the Tool through 16 Nov, paired with kworb's 17 Nov pages (Wizkid, Tems
 * and Tyla --kworb-frozen), and took --force for the offset's +45,624,440 step.
 *
 * The 18 Oct 2026 re-anchor before that (docs/sourcing/chartmasters/reads/2026-10-18.json)
 * read ChartMasters' public artist pages, all five on one fetch, and dated
 * their newest points to 16 Oct by inference; Tems ran with --kworb-frozen.
 *
 * The 14 Oct 2026 re-anchor before that (docs/sourcing/chartmasters/reads/2026-10-14.json),
 * all five on one read. Paul, 14 Oct: "use chartmasters for all 5 now". kworb's Tems page froze on
 * its 12 Oct build while the other four moved to 13 Oct, so the board, which
 * publishes all five rows on their common day or none, was held on 12 Oct. A
 * Tems-only re-anchor that morning would have published four kworb ledgers
 * beside one ChartMasters read and was reverted; this one moves all five
 * together, on one read, through ChartMasters' 12 Oct (dated by inference:
 * the page prints no day), paired with kworb's 13 Oct pages and run with
 * --kworb-frozen for Tems. These hold the rows to that read and hold the
 * dating to kworb's dailies, so a later edit cannot quietly mix two reads.
 *
 * The 8 Oct 2026 re-anchor before it (docs/sourcing/chartmasters/reads/2026-10-08.json)
 * moved every checkpoint past a 5 Oct kworb hole: kworb skipped its 5 Oct page
 * for Burna Boy, Tems and Asake, their totals fell across the gap, the
 * skipped-day fill refused, and a hole in three ledgers held all five. These
 * hold the rows to the read — ChartMasters' total minus the 2025 close, for
 * one day, all five — and hold the record lines to the rows, so a crossing the
 * bot writes later is said the day it happens and not before.
 *
 * Nothing here pins a board string: the stats bot runs this suite before it
 * commits, and the rows move every day from the anchor.
 */

const json = (p: string) => JSON.parse(readFileSync(join(process.cwd(), p), "utf8"));
const CONFIG = json("scripts/watched-metrics.json");
const READ_FILE = "docs/sourcing/chartmasters/reads/2026-12-30.json";
const READ = json(READ_FILE);
const READ_1212 = json("docs/sourcing/chartmasters/reads/2026-12-12.json");
const READ_1018 = json("docs/sourcing/chartmasters/reads/2026-10-18.json");
const READ_1014 = json("docs/sourcing/chartmasters/reads/2026-10-14.json");
const READ_1008 = json("docs/sourcing/chartmasters/reads/2026-10-08.json");
const SERIES = json("docs/sourcing/chartmasters/reads/2026-10-08-series.json");
const CLOSES = json("docs/sourcing/chartmasters/closes-2025.json");
const TOOL_0930 = json("docs/sourcing/chartmasters/reads/2026-10-02.json");

const SLUG: Record<string, string> = {
  "streams-2026-burna": "burna-boy",
  "streams-2026-wizkid": "wizkid",
  "streams-2026-tems": "tems",
  "streams-2026-asake": "asake",
  "streams-2026-tyla": "tyla",
};
const CM_DAY = "December 28, 2026";
const KWORB_DAY = "2026-12-29"; // ChartMasters day N pairs with kworb's page stamped N+1
const CM_DAY_1212 = "December 10, 2026"; // the 12 Dec read's day
const CM_DAY_1018 = "October 16, 2026"; // the 18 Oct read's day
const CM_DAY_1014 = "October 12, 2026"; // the 14 Oct read's day
const READ_TAG = `read ${READ.readOn}`; // how each anchor's source names the read it came from
/** The one whose kworb page had not reached 29 Dec at the read. */
const FROZEN = ["streams-2026-tems"];

type Ledger = { id: string; anchor: { date: string; value: number; source: string }; checkpoint: { date: string; value: number }; readings: Record<string, number> };
const group: Ledger[] = CONFIG.metrics.filter((m: { group?: string }) => m.group === "streams-2026");
const cmTotal = (slug: string): number => READ.artists[slug].days[CM_DAY];
const close = (slug: string): number => CLOSES[slug].close;

/** The board as it stood before the re-anchor (3e40d41b, the bot's commit
 *  before the read): checkpoints on kworb's 22 Dec, where it had been held since
 *  the 23 Dec run, and the dailies banked since. Wizkid's 23 and 24 Dec and
 *  Tems' 27 Dec are holes: kworb built no 23 or 24 Dec pages, Wizkid's 25 Dec
 *  page fell below his 22 Dec page, and Tems' 28 Dec page moved less than its
 *  own daily. Burna Boy's, Asake's and Tyla's 23 and 24 Dec are equal halves of
 *  their 25 Dec pages' movement above the day's daily. */
const BEFORE: Record<string, { checkpoint: { date: string; value: number }; readings: Record<string, number> }> = {
  "streams-2026-burna": { checkpoint: { date: "2026-12-22", value: 2_478_556_797 }, readings: { "2026-12-23": 4_217_833, "2026-12-24": 4_217_833, "2026-12-25": 7_859_749, "2026-12-26": 7_085_820, "2026-12-27": 7_189_877, "2026-12-28": 6_681_580, "2026-12-29": 7_158_788 } },
  "streams-2026-wizkid": { checkpoint: { date: "2026-12-22", value: 2_397_244_789 }, readings: { "2026-12-25": 5_759_540, "2026-12-26": 5_297_308, "2026-12-27": 5_293_316, "2026-12-28": 5_061_749, "2026-12-29": 5_421_096 } },
  "streams-2026-tems": { checkpoint: { date: "2026-12-22", value: 2_303_328_127 }, readings: { "2026-12-23": 5_088_615, "2026-12-24": 5_089_507, "2026-12-25": 4_298_117, "2026-12-26": 4_292_114, "2026-12-28": 4_374_778 } },
  "streams-2026-asake": { checkpoint: { date: "2026-12-22", value: 1_992_631_592 }, readings: { "2026-12-23": 6_104_434, "2026-12-24": 6_104_434, "2026-12-25": 6_559_179, "2026-12-26": 6_530_018, "2026-12-27": 5_947_750, "2026-12-28": 5_394_864, "2026-12-29": 5_776_107 } },
  "streams-2026-tyla": { checkpoint: { date: "2026-12-22", value: 1_497_179_565 }, readings: { "2026-12-23": 2_504_674, "2026-12-24": 2_504_674, "2026-12-25": 2_387_001, "2026-12-26": 1_904_411, "2026-12-27": 2_203_241, "2026-12-28": 2_195_504, "2026-12-29": 2_434_340 } },
};
/** The 12 Dec anchors this read replaced: the same relation on the 12 Dec read
 *  (ChartMasters through 10 Dec minus the close), dated by kworb's 11 Dec pages. */
const ANCHOR_1212 = (id: string) => ({ date: "2026-12-11", value: READ_1212.artists[SLUG[id]].days[CM_DAY_1212] - close(SLUG[id]) });
/** The 14 Oct anchors (ChartMasters through 12 Oct minus the close), dated 13 Oct. */
const ANCHOR_1014 = (id: string) => ({ date: "2026-10-13", value: READ_1014.artists[SLUG[id]].days[CM_DAY_1014] - close(SLUG[id]) });

/** The read an anchor's source names: chartmasters-anchor.mjs ends it "read <readOn>". */
const readOf = (source: string): string | undefined => [...source.matchAll(/\bread (\d{4}-\d{2}-\d{2})/g)].at(-1)?.[1];
/** One read: every anchor on one date, every source naming the same read. */
const oneRead = (anchors: { date: string; source: string }[]): boolean =>
  new Set(anchors.map((a) => a.date)).size === 1 && new Set(anchors.map((a) => readOf(a.source))).size === 1;

describe("the 2026 rows are ChartMasters through 28 Dec minus each 2025 close", () => {
  it("every row's anchor is the read's total minus its close, dated by kworb's 29 Dec page", () => {
    expect(group.map((m) => m.id).sort()).toEqual(Object.keys(SLUG).sort());
    for (const m of group) {
      const slug = SLUG[m.id];
      expect(m.anchor.date, m.id).toBe(KWORB_DAY);
      expect(m.anchor.value, m.id).toBe(cmTotal(slug) - close(slug));
      // The source names where the total was read, the page Paul opened, the
      // day the Tool printed, and what the close is; it opens with the read
      // file's own line for the artist, as the script writes it.
      expect(m.anchor.source.startsWith(`${READ.artists[slug].source}, total through `), m.id).toBe(true);
      expect(m.anchor.source, m.id).toContain("ChartMasters Playcounts Tool");
      expect(m.anchor.source, m.id).toContain(`valid_as_of=${READ.toolRead.validAsOf}`);
      expect(m.anchor.source, m.id).toContain(`Streams updated through ${CM_DAY}`);
      // The label, where the read kept it (Burna Boy's and Wizkid's tabs were read again for it).
      if (READ.toolRead.labels[slug]) expect(m.anchor.source, m.id).toContain(READ.toolRead.labels[slug]);
      expect(m.anchor.source, m.id).toContain(close(slug).toLocaleString("en-US"));
      expect(m.anchor.source, m.id).toContain(READ_TAG);
    }
  });

  it("all five or none: one date, one read, and the group publishes a common day from it", () => {
    // One read file, one day in it for each of the five. It carries the
    // Career Records artists read the same evening as well.
    expect(Object.keys(READ.artists)).toEqual(expect.arrayContaining(Object.values(SLUG)));
    for (const slug of Object.values(SLUG)) expect(Object.keys(READ.artists[slug].days), slug).toEqual([CM_DAY]);
    expect(oneRead(group.map((m) => m.anchor))).toBe(true);
    for (const m of group) expect(readOf(m.anchor.source), m.id).toBe(READ.readOn);
    const aligned = alignLedgers(group);
    expect(aligned, "the five ledgers cannot reach a common day").not.toBeNull();
    expect(aligned.date >= KWORB_DAY).toBe(true);
  });

  it("why it was needed: the shipped board was stuck on 22 Dec, behind three days no ledger carried", () => {
    const before = (ledgers: typeof BEFORE) => alignLedgers(Object.keys(SLUG).map((id) => ({ id, ...ledgers[id] })));
    expect(before(BEFORE)?.date, "Wizkid had no daily for 23 Dec").toBe("2026-12-22");
    for (const d of ["2026-12-23", "2026-12-24"]) expect(Object.keys(BEFORE["streams-2026-wizkid"].readings)).not.toContain(d);
    expect(Object.keys(BEFORE["streams-2026-tems"].readings)).not.toContain("2026-12-27");
    // Negative control: those three days filled, the board would have reached
    // Tems' newest page, so the holes were the whole of the hold.
    const filled = structuredClone(BEFORE);
    for (const d of ["2026-12-23", "2026-12-24"]) filled["streams-2026-wizkid"].readings[d] = READ.toolRead.daily.wizkid;
    filled["streams-2026-tems"].readings["2026-12-27"] = READ.kworbStamps.tems.daily;
    expect(before(filled)?.date).toBe(READ.kworbStamps.tems.lastUpdated);
  });

  it("negative control: a plain run anchors four rows and publishes nothing, and a subset filled by hand is two reads", () => {
    // Without --kworb-frozen the script anchors only the rows whose kworb page
    // had reached 29 Dec and leaves Tems on the 12 Dec anchor and kworb's
    // dailies: no common day, so the board holds.
    const plain = group.map((m) =>
      FROZEN.includes(m.id)
        ? { id: m.id, anchor: { ...ANCHOR_1212(m.id), source: "… read 2026-12-12" }, ...BEFORE[m.id] }
        : { id: m.id, anchor: m.anchor, checkpoint: { date: m.anchor.date, value: m.anchor.value }, readings: {} },
    );
    expect(alignLedgers(plain)).toBeNull();
    // Filled by hand to 29 Dec (her 27 Dec hole and her missing 29 Dec, from
    // her 28 Dec page's daily), alignLedgers alone would publish it, which is
    // why the invariant is the anchors', not the alignment's.
    const day = (id: string): number => READ.kworbStamps[SLUG[id]].daily;
    const filled = plain.map((m) =>
      FROZEN.includes(m.id)
        ? { ...m, readings: { ...m.readings, "2026-12-27": day(m.id), [KWORB_DAY]: day(m.id) } }
        : m,
    );
    expect(alignLedgers(filled)?.date).toBe(KWORB_DAY);
    expect(oneRead(filled.map((m) => m.anchor))).toBe(false);
  });

  it("negative control: the 12 Dec anchors and the 22 Dec board are not the read", () => {
    for (const m of group) {
      expect(m.anchor.value, m.id).not.toBe(ANCHOR_1212(m.id).value);
      expect(m.anchor.date, m.id).not.toBe(ANCHOR_1212(m.id).date);
    }
    for (const [id, b] of Object.entries(BEFORE)) {
      const slug = SLUG[id];
      const now = cmTotal(slug) - close(slug);
      expect(b.checkpoint.value, id).not.toBe(now);
      // Seven of ChartMasters' days behind (22–28 Dec).
      expect(now - b.checkpoint.value, id).toBeGreaterThan(7 * 2_000_000);
      expect(now - b.checkpoint.value, id).toBeLessThan(7 * 12_000_000);
      expect((b.checkpoint.value / 1e9).toFixed(3), id).not.toBe((now / 1e9).toFixed(3));
    }
  });

  it("the pairs are kworb's pages as read: four on 29 Dec, Tems frozen and saying so", () => {
    const stamps = Object.fromEntries(Object.entries(SLUG).map(([id, slug]) => [id, READ.kworbStamps[slug].lastUpdated]));
    expect(stamps).toEqual({
      "streams-2026-burna": "2026-12-29",
      "streams-2026-wizkid": "2026-12-29",
      "streams-2026-tems": "2026-12-28",
      "streams-2026-asake": "2026-12-29",
      "streams-2026-tyla": "2026-12-29",
    });
    for (const m of group) {
      const stamp = READ.kworbStamps[SLUG[m.id]];
      // The page read is the page the shipped ledger last banked.
      expect(BEFORE[m.id].readings[stamp.lastUpdated], m.id).toBe(stamp.daily);
      if (FROZEN.includes(m.id)) {
        expect(stamp.lastUpdated < KWORB_DAY, m.id).toBe(true);
        expect(m.anchor.source, m.id).toContain(`--kworb-frozen (kworb's newest page was ${stamp.lastUpdated}; dailies resume from the first page stamped after ${KWORB_DAY})`);
      } else {
        expect(stamp.lastUpdated, m.id).toBe(KWORB_DAY);
        expect(m.anchor.source, m.id).not.toContain("--kworb-frozen");
      }
    }
    // The career pair is Burna Boy's page as read.
    expect(READ.careerPair).toEqual({ chartmasters: CM_DAY, kworbPage: KWORB_DAY, kworbRaw: READ.kworbStamps["burna-boy"].total });
  });

  it("the career offset's step adds up, each side from its own read file, and is over the script's guard, so the run took --force", () => {
    const s = READ.offsetStep;
    const p = READ_1212.careerPair;
    expect(s.previousPair).toMatchObject({ chartmasters: READ_1212.artists["burna-boy"].days[p.chartmasters], kworbPage: p.kworbPage, kworbRaw: p.kworbRaw });
    expect(s.previousPair.offset).toBe(s.previousPair.chartmasters - s.previousPair.kworbRaw);
    expect(s.chartmastersGain).toBe(cmTotal("burna-boy") - s.previousPair.chartmasters);
    expect(s.kworbRawGain).toBe(READ.careerPair.kworbRaw - s.previousPair.kworbRaw);
    expect(s.rawAboveDailies).toBe(s.kworbRawGain - s.kworbDailies);
    const offset = CONFIG.metrics.find((m: { id: string }) => m.id === "spotify-total-streams").offset;
    expect(offset).toBe(cmTotal("burna-boy") - READ.careerPair.kworbRaw);
    expect(offset - s.previousPair.offset).toBe(s.chartmastersGain - s.kworbRawGain);
    expect(offset - s.previousPair.offset, "the offset moved").not.toBe(0);
    expect(Math.abs(offset - s.previousPair.offset), "over the 25M guard: the run took --force").toBeGreaterThan(25_000_000);
    expect(s.force).toBe(true);
    expect(READ.run).toContain("--force");
    // The pages listed carry the step; the rest net under a million.
    const off = s.pagesOffByMoreThanHalfAMillion as Record<string, number>;
    const listed = Object.values(off).reduce((a, v) => a + v, 0);
    expect(Math.abs(s.rawAboveDailies - listed)).toBeLessThan(1_000_000);
    // The step is kworb's: its 28 and 29 Dec pages, short of their dailies, carry most of it.
    expect(-(off["2026-12-28"] + off["2026-12-29"])).toBeGreaterThan((offset - s.previousPair.offset) / 2);
    expect(s.kworbPages, "12/12 to 12/29, less the two days kworb built no page for").toBe(18 - s.daysWithoutAPage.length);
    expect(s.daysWithoutAPage).toEqual(["2026-12-23", "2026-12-24"]);
  });

  it("the step's kworb dailies are the shipped ledger's: the 12 Dec anchor plus them is Burna Boy's ledger through his 29 Dec page", () => {
    const b = BEFORE["streams-2026-burna"];
    const ledger = b.checkpoint.value + Object.values(b.readings).reduce((s, v) => s + v, 0);
    // The ledger carries 23 and 24 Dec as two equal halves of the 25 Dec
    // page's movement above its daily (kworb built no page for either day).
    const fill = READ.offsetStep.pagesOffByMoreThanHalfAMillion["2026-12-25"];
    expect(b.readings["2026-12-23"] + b.readings["2026-12-24"]).toBe(fill);
    expect(ledger - ANCHOR_1212("streams-2026-burna").value).toBe(READ.offsetStep.kworbDailies + fill);
    // ChartMasters' lead over the ledger: kworb's dailies running under
    // ChartMasters', on top of the two filled days.
    expect(cmTotal("burna-boy") - close("burna-boy") - ledger).toBe(READ.offsetStep.chartmastersGain - READ.offsetStep.kworbDailies - fill);
  });

  it("the 18 Oct fan tracker's post was a cross-check only: no ledger carries it", () => {
    for (const m of group) {
      const slug = SLUG[m.id];
      for (const v of Object.values(m.readings ?? {})) expect(v, m.id).not.toBe(READ_1018.crossCheck.figures[slug]);
      expect(m.anchor.source, m.id).not.toMatch(/WITTIEWIZ/);
    }
    expect(READ_1018.crossCheck.$comment).toContain("Not used as data");
  });
});

describe("the read itself", () => {
  it("is the Playcounts Tool's series: each page's September 2026 point equals the Tool's 30 Sep total to the unit", () => {
    for (const slug of Object.values(SLUG)) {
      expect(SERIES.artists[slug].monthEnd["September 2026"], slug).toBe(TOOL_0930.artists[slug].days["September 30, 2026"]);
    }
  });

  it("takes every 28 Dec total from the Playcounts Tool's Total row, through a printed day, all five on one read", () => {
    expect(READ.toolRead.through).toBe(CM_DAY);
    expect(READ.toolRead.validAsOf).toBe("20261228");
    expect(READ.toolRead.readOn).toBe(READ.readOn);
    for (const slug of Object.values(SLUG)) {
      expect(READ.toolRead.totals[slug], slug).toBe(cmTotal(slug));
      expect(READ.artists[slug].source, slug).toContain(`valid_as_of=${READ.toolRead.validAsOf}`);
      expect(READ.artists[slug].source, slug).toContain(`Streams updated through ${CM_DAY}`);
      // Nothing inferred: no public-page point to date.
      expect(READ.artists[slug].publicPage, slug).toBeUndefined();
      // 18 days past the 12 Dec read's total, never behind it.
      expect(cmTotal(slug) - READ_1212.artists[slug].days[CM_DAY_1212], slug).toBeGreaterThan(18 * 2_000_000);
    }
    // Where the Total row's other columns were read (Burna Boy's and Wizkid's
    // tabs, read again while still open), the label names the artist and the
    // columns agree with each other: seven days are about seven of the day.
    const fullRows = Object.keys(READ.toolRead.daily).sort();
    expect(fullRows).toEqual(["burna-boy", "wizkid"]);
    for (const slug of fullRows) {
      expect(READ.toolRead.labels[slug], slug).toBe(`Audio streams for ${READ.artists[slug].name}`);
      expect(READ.toolRead.last7Days[slug], slug).toBeGreaterThan(6 * READ.toolRead.daily[slug]);
      expect(READ.toolRead.last7Days[slug], slug).toBeLessThan(8 * READ.toolRead.daily[slug]);
    }
    expect(READ.dating).toBeUndefined();
    expect(READ.$comment).toContain("DIRECT TOOL READS WITH A PRINTED THROUGH-DATE");
    // The Tool's Latest pages (through 29 Dec), read first, are a day past the
    // dated ones and not used as data: each is above its dated total, and where
    // the day's daily was read the gap is about one day of it.
    const x = READ.latestReads;
    expect(x.through).toBe("December 29, 2026");
    expect(x.$comment).toContain("Not used as data");
    for (const slug of Object.values(SLUG).filter((s) => s in x.totals)) expect(x.totals[slug], slug).toBeGreaterThan(cmTotal(slug));
    for (const slug of fullRows) {
      const gap = x.totals[slug] - cmTotal(slug);
      expect(gap, slug).toBeGreaterThan(0.8 * READ.toolRead.daily[slug]);
      expect(gap, slug).toBeLessThan(1.25 * READ.toolRead.daily[slug]);
    }
  });

  it("the 18 Oct read took every 16 Oct total from the page's newest point, all five on one fetch, dated by inference and not on the Tool", () => {
    const fetched: number[] = [];
    for (const slug of Object.values(SLUG)) {
      const page = READ_1018.artists[slug].publicPage;
      expect(page.newestPoint, slug).toBe(READ_1018.artists[slug].days[CM_DAY_1018]);
      expect(page.newestPointDated, slug).toBe("2026-10-16 (inferred)");
      expect(page.url, slug).toBe(`https://chartmasters.org/artist/${slug}/`);
      fetched.push(Date.parse(page.fetchedUtc));
      // Past the 14 Oct read's newest point, never behind it.
      expect(page.newestPoint, slug).toBeGreaterThan(READ_1014.artists[slug].publicPage.newestPoint);
    }
    expect(fetched.every(Number.isFinite)).toBe(true);
    expect(Math.max(...fetched) - Math.min(...fetched), "one fetch for all five, inside a minute").toBeLessThan(60_000);
    expect(READ_1018.toolConfirmation).toBeUndefined();
    expect(READ_1018.$comment).toContain("NO PLAYCOUNTS TOOL CONFIRMATION");
  });

  it("the 18 Oct read dated to 16 Oct: kworb's dailies through 16 Oct land within 0.15 of a day of it, a day either side misses by most of a day", () => {
    // ChartMasters' days 13–16 Oct, carried by kworb's pages stamped 14–17 Oct.
    const days = ["2026-10-13", "2026-10-14", "2026-10-15", "2026-10-16"];
    for (const slug of Object.values(SLUG)) {
      const d = READ_1018.dating[slug].dailies;
      expect(Object.keys(d), slug).toEqual(days);
      const growth = READ_1018.artists[slug].days[CM_DAY_1018] - READ_1014.artists[slug].days[CM_DAY_1014];
      const through = (n: number) => growth - days.slice(0, n).reduce((s, k) => s + d[k], 0);
      const day16 = d["2026-10-16"];
      expect(through(4), slug).toBe(READ_1018.dating[slug].residualThrough16Oct);
      expect(Math.abs(through(4)), `${slug}: through 16 Oct`).toBeLessThan(0.15 * day16);
      expect(through(3), `${slug}: through 15 Oct leaves most of a day`).toBeGreaterThan(0.7 * day16);
      // No kworb page carried 17 Oct at that read: one more ordinary day.
      expect(through(4) - day16, `${slug}: through 17 Oct overshoots most of a day`).toBeLessThan(-0.7 * day16);
    }
  });

  it("the 14 Oct read took every 12 Oct total from the page's newest point, on one fetch", () => {
    const fetched = new Set<string>();
    for (const slug of Object.values(SLUG)) {
      const page = READ_1014.artists[slug].publicPage;
      expect(page.newestPoint, slug).toBe(READ_1014.artists[slug].days[CM_DAY_1014]);
      expect(page.newestPointDated, slug).toBe("2026-10-12 (inferred)");
      fetched.add(page.fetchedUtc);
      expect(page.newestPoint, slug).toBeGreaterThan(READ_1008.artists[slug].publicPage.newestPoint);
    }
    expect(fetched.size).toBe(1);
  });

  it("the 8 Oct read took each 5 Oct total from the page's newest point — except Wizkid's, whose page had moved on a day", () => {
    for (const slug of Object.values(SLUG)) {
      const newest = SERIES.artists[slug].monthEnd["October 2026"];
      expect(READ_1008.artists[slug].publicPage.newestPoint, slug).toBe(newest);
      const total1005 = READ_1008.artists[slug].days["October 5, 2026"];
      if (slug === "wizkid") {
        // 11,889,076,613 on the page (6 Oct) against the 5 Oct graphic's
        // 11,882,989,347: one day of his streams, confirmed on the Tool.
        expect(newest - total1005).toBe(6_087_266);
      } else {
        expect(total1005, slug).toBe(newest);
      }
    }
  });

  it("closes are ChartMasters' own December 2025 points; Burna Boy's less the February 2026 reallocation", () => {
    for (const slug of ["wizkid", "tems", "asake", "tyla"]) {
      expect(close(slug), slug).toBe(SERIES.artists[slug].monthEnd["December 2025"]);
    }
    expect(SERIES.artists["burna-boy"].monthEnd["December 2025"] - 309_438_350).toBe(close("burna-boy"));
    // Negative control: the 22 Sep derived closes the 8 Oct read replaced.
    expect(close("asake")).not.toBe(2_904_229_392);
    expect(close("tyla")).not.toBe(3_617_292_368);
    // And Burna Boy's raw point is not his close: it would publish the
    // counter's change as 2026 streams, 309,438,350 short (1,644,482,152 on
    // the 8 Oct read's 5 Oct total).
    const burna = group.find((m) => m.id === "streams-2026-burna")!;
    const rawPoint = cmTotal("burna-boy") - SERIES.artists["burna-boy"].monthEnd["December 2025"];
    expect(rawPoint).toBe(burna.anchor.value - 309_438_350);
    expect(READ_1008.artists["burna-boy"].days["October 5, 2026"] - SERIES.artists["burna-boy"].monthEnd["December 2025"]).toBe(1_644_482_152);
    expect(burna.anchor.value).not.toBe(rawPoint);
  });

  it("the 2025 record the board prints is ChartMasters' own year for Burna Boy", () => {
    const s = SERIES.artists["burna-boy"].monthEnd;
    const year2025 = s["December 2025"] - s["December 2024"];
    expect(year2025).toBe(1_986_007_572);
    expect(`${(year2025 / 1e9).toFixed(3)}B`).toBe(streamsRecord2025!.value);
  });
});

describe("the two-billion lines stand on the board's own row", () => {
  const box = statBoxes.find((b) => b.id === "most-streamed-african-artist")!;
  const row2026 = box.rows!.find((r) => r.label === "2026")!;
  const twoBillion = updates.find((u) => u.date === "2026-10-14" && /Two billion Spotify streams in 2026/.test(u.text));
  const first = allFirsts.find((f) => f.title === "First African artist to pass 2 billion Spotify streams in a calendar year");

  it("the feed's 14 Oct line and the /records/firsts entry are on file", () => {
    expect(twoBillion).toBeTruthy();
    expect(first).toBeTruthy();
    expect(twoBillion!.text).toContain("1,986,007,572");
  });

  it("the anchored figure is past two billion and past the 2025 record, and the board prints Burna Boy past both", () => {
    const burna = group.find((m) => m.id === "streams-2026-burna")!;
    expect(burna.anchor.value).toBeGreaterThan(2e9);
    expect(burna.anchor.value).toBeGreaterThan(streamsOf(streamsRecord2025!.value));
    expect(burna.anchor.value).toBeGreaterThan(1_986_007_572);
    expect(pastMark(row2026.entries, 2e9)).toContain("Burna Boy");
    expect(streamsRecord2025!.passedBy).toContain("Burna Boy");
    expect(row2026.note).toContain("Burna Boy");
    expect(row2026.note).toMatch(/passed two billion|past two billion/);
  });

  it("Wizkid's anchored 2026 is past 2025's record too, and the record line names him beside Burna Boy", () => {
    // A mark the 18 Oct read crossed: 1,992,754,642 printed 1.993B, strictly past
    // the 1.986B row. No /updates entry: the feed carries Burna Boy stories only.
    const record = streamsOf(streamsRecord2025!.value);
    const wizkid = group.find((m) => m.id === "streams-2026-wizkid")!;
    expect(wizkid.anchor.value).toBeGreaterThan(record);
    expect(pastMark(row2026.entries, record)).toEqual(expect.arrayContaining(["Burna Boy", "Wizkid"]));
    expect(streamsRecord2025!.passedBy).toEqual(expect.arrayContaining(["Burna Boy", "Wizkid"]));
    expect(row2026.note).toContain("Wizkid");
    // Negative control: his 14 Oct anchor (1.968B) was not past it.
    expect(ANCHOR_1014("streams-2026-wizkid").value).toBeLessThan(record);
  });

  it("the 30 Dec read crosses two marks the board calls: Asake past two billion, Tyla past a billion and a half", () => {
    // No /updates line for either: the feed carries Burna Boy stories only,
    // and Burna Boy's 2.540B crosses nothing new. The board's note follows the
    // rows (runningYearMarks, billionsSentence), so it says both itself.
    const record = streamsOf(streamsRecord2025!.value);
    const rows = (pick: (id: string) => number): RankRow["entries"] =>
      group.map((m) => ({ name: READ.artists[SLUG[m.id]].name, value: `${(pick(m.id) / 1e9).toFixed(3)}B` }));
    const before = rows((id) => BEFORE[id].checkpoint.value);
    const anchored = rows((id) => group.find((m) => m.id === id)!.anchor.value);
    // 2025's record: the same four past it on the 22 Dec board and on this read.
    expect(pastMark(anchored, record).sort()).toEqual(pastMark(before, record).sort());
    // Two billion: Asake's 2.035B joins Burna Boy, Wizkid and Tems (her 1.993B on the 22 Dec board was under it).
    expect(pastMark(before, 2e9).sort()).toEqual(["Burna Boy", "Tems", "Wizkid"]);
    expect(pastMark(anchored, 2e9).sort()).toEqual(["Asake", "Burna Boy", "Tems", "Wizkid"]);
    expect(pastMark(row2026.entries, 2e9).sort()).toEqual(["Asake", "Burna Boy", "Tems", "Wizkid"]);
    // The billion and billion-and-a-half counts the note prints, as billionsSentence counts them:
    // all five past a billion on both, and Tyla's 1.513B makes five past a billion and a half (her 1.497B made four).
    const count = (entries: RankRow["entries"], mark: number) => entries.filter((e) => streamsOf(e.value) >= mark).length;
    expect(count(anchored, 1e9)).toBe(count(before, 1e9));
    expect(count(before, 1.5e9)).toBe(4);
    expect(count(anchored, 1.5e9)).toBe(5);
    expect(count(row2026.entries, 1.5e9)).toBe(5);
  });

  it("negative control: the 12 Oct board's 1.996B, as shipped, was past the record and not past two billion", () => {
    const shipped: RankRow["entries"] = [{ name: "Burna Boy", value: "1.996B" }, { name: "Wizkid", value: "1.961B" }];
    expect(pastMark(shipped, 2e9)).toEqual([]);
    expect(pastMark(shipped, streamsOf(streamsRecord2025!.value))).toEqual(["Burna Boy"]);
  });
});

describe("the record lines follow the rows, and never call a crossing early", () => {
  const box = statBoxes.find((b) => b.id === "most-streamed-african-artist")!;
  const row2026 = box.rows!.find((r) => r.label === "2026")!;
  const row2025 = box.rows!.find((r) => r.label === "2025")!;
  const record = streamsOf(row2025.entries[0].value);

  /** The two rows with the 2026 leader set to `burna`. */
  const rowsWith = (burna: string, wizkid = "1.926B"): RankRow[] => [
    { label: "2026", inProgress: true, entries: [{ name: "Burna Boy", value: burna }, { name: "Wizkid", value: wizkid }, { name: "Tems", value: "1.916B" }] },
    { label: "2025", entries: row2025.entries },
  ];

  it("the shipped notes say what the shipped rows say", () => {
    const past = pastMark(row2026.entries, record);
    const two = pastMark(row2026.entries, 2e9);
    expect(streamsRecord2025!.passedBy).toEqual(past);
    if (!past.length && !two.length) {
      // Word for word the sentence the 2025 row carried before it was derived.
      expect(row2025.note).toBe("Burna Boy's 1.986 billion streams set a record for the biggest streaming year ever by an African artist on Spotify.");
      expect(row2026.note).not.toMatch(/two billion|biggest streaming year/);
    } else {
      expect(row2025.note).toContain(`passed in 2026 by`);
      for (const n of past) expect(row2026.note).toContain(n);
    }
    expect(row2026.note).not.toMatch(/\{\{|\}\}/);
    expect(row2025.note).not.toMatch(/\{\{|\}\}/);
  });

  it("equal printed figures are not a pass: 1.986B against 1.986B keeps the record standing", () => {
    const rec = streamsRecordOf(rowsWith("1.986B"))!;
    expect(rec.passedBy).toEqual([]);
    expect(recordNote2025(rec)).toContain("biggest streaming year ever");
    expect(runningYearMarks(rowsWith("1.986B")[0].entries, rec, "2026")).toBe("");
  });

  it("negative control: /records/visualized's old `<` rule gave the record away on those equal strings", () => {
    const later = [streamsOf("1.986B")];
    const oldStands = Math.max(0, ...later) < streamsOf("1.986B");
    expect(oldStands).toBe(false); // called broken while it may still stand
    expect(streamsRecordOf(rowsWith("1.986B"))!.passedBy.length === 0).toBe(true);
  });

  it("one printed thousandth past is a pass, and both lines say so", () => {
    const rows = rowsWith("1.987B");
    const rec = streamsRecordOf(rows)!;
    expect(rec.passedBy).toEqual(["Burna Boy"]);
    expect(recordNote2025(rec)).toBe(
      "Burna Boy's 1.986 billion streams set the record for the biggest streaming year by an African artist on Spotify — passed in 2026 by Burna Boy, with the year still running.",
    );
    expect(runningYearMarks(rows[0].entries, rec, "2026")).toBe(
      "Burna Boy has already passed 2025's 1.986 billion, the biggest streaming year by an African artist on Spotify before 2026. ",
    );
  });

  it("two billion is called only strictly past the printed 2.000B", () => {
    const at = rowsWith("2.000B");
    const rec = streamsRecordOf(at)!;
    expect(runningYearMarks(at[0].entries, rec, "2026")).not.toContain("two billion");
    const past = rowsWith("2.001B");
    expect(runningYearMarks(past[0].entries, streamsRecordOf(past)!, "2026")).toBe(
      "Burna Boy has already passed two billion, and with it 2025's 1.986 billion, the biggest streaming year by an African artist on Spotify before 2026. ",
    );
  });

  it("names everyone past each mark", () => {
    const rows = rowsWith("2.010B", "1.990B");
    expect(runningYearMarks(rows[0].entries, streamsRecordOf(rows)!, "2026")).toBe(
      "Burna Boy and Wizkid have already passed 2025's 1.986 billion, the biggest streaming year by an African artist on Spotify before 2026. Burna Boy is past two billion. ",
    );
  });
});
