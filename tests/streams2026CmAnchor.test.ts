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
 * The 12 Dec 2026 re-anchor of the 2026 running-streams board, on ChartMasters'
 * Playcounts Tool read directly, all five on one read, with the career offset
 * (docs/sourcing/chartmasters/reads/2026-12-12.json).
 *
 * The board was held at its 27 Nov checkpoint: kworb never built Burna Boy's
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
const READ_FILE = "docs/sourcing/chartmasters/reads/2026-12-12.json";
const READ = json(READ_FILE);
const READ_1118 = json("docs/sourcing/chartmasters/reads/2026-11-18.json");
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
const CM_DAY = "December 10, 2026";
const KWORB_DAY = "2026-12-11"; // ChartMasters day N pairs with kworb's page stamped N+1
const CM_DAY_1118 = "November 16, 2026"; // the 18 Nov read's day
const CM_DAY_1018 = "October 16, 2026"; // the 18 Oct read's day
const CM_DAY_1014 = "October 12, 2026"; // the 14 Oct read's day
const READ_TAG = `read ${READ.readOn}`; // how each anchor's source names the read it came from
/** The one whose kworb page had not reached 11 Dec at the read. */
const FROZEN = ["streams-2026-tems"];

type Ledger = { id: string; anchor: { date: string; value: number; source: string }; checkpoint: { date: string; value: number }; readings: Record<string, number> };
const group: Ledger[] = CONFIG.metrics.filter((m: { group?: string }) => m.group === "streams-2026");
const cmTotal = (slug: string): number => READ.artists[slug].days[CM_DAY];
const close = (slug: string): number => CLOSES[slug].close;

/** The board as it stood before the re-anchor (8d3dccac, the bot's commit
 *  before the read): checkpoints on kworb's 27 Nov, where it had been held since
 *  the 28 Nov run, and the dailies banked since. Burna Boy's 1 Dec and Tems'
 *  28 and 29 Nov are holes: kworb never built those pages. */
const BEFORE: Record<string, { checkpoint: { date: string; value: number }; readings: Record<string, number> }> = {
  "streams-2026-burna": { checkpoint: { date: "2026-11-27", value: 2_306_582_592 }, readings: { "2026-11-28": 7_116_245, "2026-11-29": 7_215_440, "2026-11-30": 6_216_302, "2026-12-02": 6_577_323, "2026-12-03": 6_912_625, "2026-12-04": 7_156_416, "2026-12-05": 7_264_714, "2026-12-06": 7_132_576, "2026-12-07": 6_241_971, "2026-12-08": 6_551_997, "2026-12-09": 6_490_967, "2026-12-10": 6_547_352, "2026-12-11": 6_636_292 } },
  "streams-2026-wizkid": { checkpoint: { date: "2026-11-27", value: 2_233_690_651 }, readings: { "2026-11-28": 5_837_135, "2026-11-29": 5_743_065, "2026-11-30": 5_292_239, "2026-12-01": 5_482_454, "2026-12-02": 4_950_233, "2026-12-03": 5_897_170, "2026-12-04": 6_192_456, "2026-12-05": 6_256_745, "2026-12-06": 6_065_086, "2026-12-07": 5_580_818, "2026-12-08": 5_967_757, "2026-12-09": 6_227_413, "2026-12-10": 6_181_102, "2026-12-11": 6_340_883 } },
  "streams-2026-tems": { checkpoint: { date: "2026-11-27", value: 2_176_258_046 }, readings: { "2026-11-30": 4_289_014, "2026-12-01": 4_571_483, "2026-12-02": 4_582_211, "2026-12-03": 5_250_454, "2026-12-04": 5_259_147, "2026-12-05": 5_101_163, "2026-12-06": 5_139_703, "2026-12-07": 4_735_688, "2026-12-08": 4_720_665, "2026-12-09": 5_426_164, "2026-12-10": 5_433_072 } },
  "streams-2026-asake": { checkpoint: { date: "2026-11-27", value: 1_852_744_369 }, readings: { "2026-11-28": 5_331_349, "2026-11-29": 5_429_376, "2026-11-30": 4_782_430, "2026-12-01": 5_000_103, "2026-12-02": 4_992_092, "2026-12-03": 5_570_591, "2026-12-04": 6_021_933, "2026-12-05": 5_860_716, "2026-12-06": 5_722_157, "2026-12-07": 5_149_062, "2026-12-08": 5_444_149, "2026-12-09": 5_556_387, "2026-12-10": 5_587_105, "2026-12-11": 5_590_749 } },
  "streams-2026-tyla": { checkpoint: { date: "2026-11-27", value: 1_430_616_836 }, readings: { "2026-11-28": 2_841_584, "2026-11-29": 2_738_559, "2026-11-30": 2_414_219, "2026-12-01": 2_681_722, "2026-12-02": 2_633_705, "2026-12-03": 2_829_460, "2026-12-04": 2_946_711, "2026-12-05": 2_936_923, "2026-12-06": 2_781_893, "2026-12-07": 2_422_365, "2026-12-08": 2_658_265, "2026-12-09": 2_670_430, "2026-12-10": 2_718_992, "2026-12-11": 2_799_929 } },
};
/** The 18 Nov anchors this read replaced: the same relation on the 18 Nov read
 *  (ChartMasters through 16 Nov minus the close), dated by kworb's 17 Nov pages. */
const ANCHOR_1118 = (id: string) => ({ date: "2026-11-17", value: READ_1118.artists[SLUG[id]].days[CM_DAY_1118] - close(SLUG[id]) });
/** The 14 Oct anchors (ChartMasters through 12 Oct minus the close), dated 13 Oct. */
const ANCHOR_1014 = (id: string) => ({ date: "2026-10-13", value: READ_1014.artists[SLUG[id]].days[CM_DAY_1014] - close(SLUG[id]) });

/** The read an anchor's source names: chartmasters-anchor.mjs ends it "read <readOn>". */
const readOf = (source: string): string | undefined => [...source.matchAll(/\bread (\d{4}-\d{2}-\d{2})/g)].at(-1)?.[1];
/** One read: every anchor on one date, every source naming the same read. */
const oneRead = (anchors: { date: string; source: string }[]): boolean =>
  new Set(anchors.map((a) => a.date)).size === 1 && new Set(anchors.map((a) => readOf(a.source))).size === 1;

describe("the 2026 rows are ChartMasters through 10 Dec minus each 2025 close", () => {
  it("every row's anchor is the read's total minus its close, dated by kworb's 11 Dec page", () => {
    expect(group.map((m) => m.id).sort()).toEqual(Object.keys(SLUG).sort());
    for (const m of group) {
      const slug = SLUG[m.id];
      expect(m.anchor.date, m.id).toBe(KWORB_DAY);
      expect(m.anchor.value, m.id).toBe(cmTotal(slug) - close(slug));
      // The source names where the total was read, the day the Tool printed,
      // and what the close is.
      expect(m.anchor.source, m.id).toContain("ChartMasters Playcounts Tool");
      expect(m.anchor.source, m.id).toContain("Streams updated through December 10, 2026");
      expect(m.anchor.source, m.id).toContain(`Audio streams for ${READ.artists[slug].name}`);
      expect(m.anchor.source, m.id).toContain(close(slug).toLocaleString("en-US"));
      expect(m.anchor.source, m.id).toContain(READ_TAG);
    }
  });

  it("all five or none: one date, one read, and the group publishes a common day from it", () => {
    // One read file, one day in it, five artists.
    expect(Object.keys(READ.artists).sort()).toEqual(Object.values(SLUG).sort());
    for (const slug of Object.values(SLUG)) expect(Object.keys(READ.artists[slug].days), slug).toEqual([CM_DAY]);
    expect(oneRead(group.map((m) => m.anchor))).toBe(true);
    for (const m of group) expect(readOf(m.anchor.source), m.id).toBe(READ.readOn);
    const aligned = alignLedgers(group);
    expect(aligned, "the five ledgers cannot reach a common day").not.toBeNull();
    expect(aligned.date >= KWORB_DAY).toBe(true);
  });

  it("why it was needed: the shipped board was stuck on 27 Nov, behind three pages kworb never built", () => {
    const before = (ledgers: typeof BEFORE) => alignLedgers(Object.keys(SLUG).map((id) => ({ id, ...ledgers[id] })));
    expect(before(BEFORE)?.date, "Tems had no daily for 28 Nov").toBe("2026-11-27");
    expect(Object.keys(BEFORE["streams-2026-burna"].readings)).not.toContain("2026-12-01");
    for (const d of ["2026-11-28", "2026-11-29"]) expect(Object.keys(BEFORE["streams-2026-tems"].readings)).not.toContain(d);
    // Negative control: those three days filled, the board would have reached
    // Tems' newest page, so the holes were the whole of the hold.
    const filled = structuredClone(BEFORE);
    filled["streams-2026-burna"].readings["2026-12-01"] = READ.toolRead.daily["burna-boy"];
    for (const d of ["2026-11-28", "2026-11-29"]) filled["streams-2026-tems"].readings[d] = READ.toolRead.daily.tems;
    expect(before(filled)?.date).toBe(READ.kworbStamps.tems.lastUpdated);
  });

  it("negative control: a plain run anchors four rows and publishes nothing, and a subset filled by hand is two reads", () => {
    // Without --kworb-frozen the script anchors only the rows whose kworb page
    // had reached 11 Dec and leaves Tems on the 18 Nov anchor and kworb's
    // dailies: no common day, so the board holds.
    const plain = group.map((m) =>
      FROZEN.includes(m.id)
        ? { id: m.id, anchor: { ...ANCHOR_1118(m.id), source: "… read 2026-11-18" }, ...BEFORE[m.id] }
        : { id: m.id, anchor: m.anchor, checkpoint: { date: m.anchor.date, value: m.anchor.value }, readings: {} },
    );
    expect(alignLedgers(plain)).toBeNull();
    // Filled by hand to 11 Dec (her holes and her missing day from the Tool's
    // 10 Dec daily), alignLedgers alone would publish it, which is why the
    // invariant is the anchors', not the alignment's.
    const day = (id: string): number => READ.toolRead.daily[SLUG[id]];
    const filled = plain.map((m) =>
      FROZEN.includes(m.id)
        ? { ...m, readings: { "2026-11-28": day(m.id), "2026-11-29": day(m.id), ...m.readings, [KWORB_DAY]: day(m.id) } }
        : m,
    );
    expect(alignLedgers(filled)?.date).toBe(KWORB_DAY);
    expect(oneRead(filled.map((m) => m.anchor))).toBe(false);
  });

  it("negative control: the 18 Nov anchors and the 27 Nov board are not the read", () => {
    for (const m of group) {
      expect(m.anchor.value, m.id).not.toBe(ANCHOR_1118(m.id).value);
      expect(m.anchor.date, m.id).not.toBe(ANCHOR_1118(m.id).date);
    }
    for (const [id, b] of Object.entries(BEFORE)) {
      const slug = SLUG[id];
      const now = cmTotal(slug) - close(slug);
      expect(b.checkpoint.value, id).not.toBe(now);
      // Fourteen of ChartMasters' days behind (27 Nov–10 Dec).
      expect(now - b.checkpoint.value, id).toBeGreaterThan(14 * 2_000_000);
      expect(now - b.checkpoint.value, id).toBeLessThan(14 * 12_000_000);
      expect((b.checkpoint.value / 1e9).toFixed(3), id).not.toBe((now / 1e9).toFixed(3));
    }
  });

  it("the pairs are kworb's pages as read: four on 11 Dec, Tems frozen and saying so", () => {
    const stamps = Object.fromEntries(Object.entries(SLUG).map(([id, slug]) => [id, READ.kworbStamps[slug].lastUpdated]));
    expect(stamps).toEqual({
      "streams-2026-burna": "2026-12-11",
      "streams-2026-wizkid": "2026-12-11",
      "streams-2026-tems": "2026-12-10",
      "streams-2026-asake": "2026-12-11",
      "streams-2026-tyla": "2026-12-11",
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

  it("the career offset's step adds up, each side from its own read file, and is inside the script's guard", () => {
    const s = READ.offsetStep;
    const p = READ_1118.careerPair;
    expect(s.previousPair).toMatchObject({ chartmasters: READ_1118.artists["burna-boy"].days[p.chartmasters], kworbPage: p.kworbPage, kworbRaw: p.kworbRaw });
    expect(s.previousPair.offset).toBe(s.previousPair.chartmasters - s.previousPair.kworbRaw);
    expect(s.chartmastersGain).toBe(cmTotal("burna-boy") - s.previousPair.chartmasters);
    expect(s.kworbRawGain).toBe(READ.careerPair.kworbRaw - s.previousPair.kworbRaw);
    expect(s.rawAboveDailies).toBe(s.kworbRawGain - s.kworbDailies);
    const offset = CONFIG.metrics.find((m: { id: string }) => m.id === "spotify-total-streams").offset;
    expect(offset).toBe(cmTotal("burna-boy") - READ.careerPair.kworbRaw);
    expect(offset - s.previousPair.offset).toBe(s.chartmastersGain - s.kworbRawGain);
    expect(offset - s.previousPair.offset, "the offset moved").not.toBe(0);
    expect(Math.abs(offset - s.previousPair.offset), "inside the 25M guard: the run needed no --force").toBeLessThan(25_000_000);
    // The pages listed carry the step; the rest net under a million.
    const listed = Object.values(s.pagesOffByMoreThanAMillion as Record<string, number>).reduce((a, v) => a + v, 0);
    expect(Math.abs(s.rawAboveDailies - listed)).toBeLessThan(1_000_000);
    expect(s.kworbPages, "11/18 to 12/11, less the two days kworb built no page for").toBe(24 - s.daysWithoutAPage.length);
    expect(s.daysWithoutAPage).toEqual(["2026-11-24", "2026-12-01"]);
  });

  it("the step's kworb dailies are the shipped ledger's: the 18 Nov anchor plus them is Burna Boy's ledger through his 11 Dec page", () => {
    const b = BEFORE["streams-2026-burna"];
    const ledger = b.checkpoint.value + Object.values(b.readings).reduce((s, v) => s + v, 0);
    // The bot filled 24 Nov from the 25 Nov page's movement (one day over its
    // daily), and left 1 Dec a hole: the 2 Dec page moved nearly two days more.
    const fill1124 = READ.offsetStep.pagesOffByMoreThanAMillion["2026-11-25"];
    expect(ledger - ANCHOR_1118("streams-2026-burna").value).toBe(READ.offsetStep.kworbDailies + fill1124);
    // ChartMasters' lead over the ledger: the 1 Dec hole and kworb's dailies
    // running under ChartMasters'.
    expect(cmTotal("burna-boy") - close("burna-boy") - ledger).toBe(READ.offsetStep.chartmastersGain - READ.offsetStep.kworbDailies - fill1124);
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

  it("takes every 10 Dec total from the Playcounts Tool's Total row, through a printed day, all five on one read", () => {
    expect(READ.toolRead.through).toBe(CM_DAY);
    expect(READ.toolRead.validAsOf).toBe("20261210");
    expect(READ.toolRead.readOn).toBe(READ.readOn);
    for (const slug of Object.values(SLUG)) {
      expect(READ.toolRead.totals[slug], slug).toBe(cmTotal(slug));
      expect(READ.toolRead.labels[slug], slug).toBe(`Audio streams for ${READ.artists[slug].name}`);
      expect(READ.artists[slug].source, slug).toContain("Streams updated through December 10, 2026");
      // Nothing inferred: no public-page point to date.
      expect(READ.artists[slug].publicPage, slug).toBeUndefined();
      // 24 days past the 18 Nov read's total, never behind it.
      expect(cmTotal(slug) - READ_1118.artists[slug].days[CM_DAY_1118], slug).toBeGreaterThan(24 * 2_000_000);
      // The row's columns agree with each other: seven days are about seven of the day.
      expect(READ.toolRead.last7Days[slug], slug).toBeGreaterThan(6 * READ.toolRead.daily[slug]);
      expect(READ.toolRead.last7Days[slug], slug).toBeLessThan(8 * READ.toolRead.daily[slug]);
    }
    expect(READ.dating).toBeUndefined();
    expect(READ.$comment).toContain("DIRECT TOOL READS WITH A PRINTED THROUGH-DATE");
    // The day before the Tool's latest: its Latest page (through 11 Dec) less
    // its own 11 Dec daily is the 10 Dec page's total, to the unit.
    const x = READ.latestCrossCheck;
    expect(x.through).toBe("December 11, 2026");
    expect(x.total - x.spotifyDaily).toBe(cmTotal("burna-boy"));
    expect(x.$comment).toContain("Not used as data");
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

  it("the 12 Dec read crosses no new mark: every mark the board calls has the same names on the 27 Nov board", () => {
    // So no /updates line: Burna Boy's 2.405B crosses nothing, and the feed
    // carries Burna Boy stories only. Asake's 1.931B and Tyla's 1.469B are not
    // marks this board calls.
    const record = streamsOf(streamsRecord2025!.value);
    const rows = (pick: (id: string) => number): RankRow["entries"] =>
      group.map((m) => ({ name: READ.artists[SLUG[m.id]].name, value: `${(pick(m.id) / 1e9).toFixed(3)}B` }));
    const before = rows((id) => BEFORE[id].checkpoint.value);
    const anchored = rows((id) => group.find((m) => m.id === id)!.anchor.value);
    for (const mark of [record, 2e9]) expect(pastMark(anchored, mark).sort(), String(mark)).toEqual(pastMark(before, mark).sort());
    expect(pastMark(anchored, 2e9).sort()).toEqual(["Burna Boy", "Tems", "Wizkid"]);
    // The billion and billion-and-a-half counts the note prints, as billionsSentence counts them.
    const count = (entries: RankRow["entries"], mark: number) => entries.filter((e) => streamsOf(e.value) >= mark).length;
    for (const mark of [1e9, 1.5e9]) expect(count(anchored, mark), String(mark)).toBe(count(before, mark));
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
