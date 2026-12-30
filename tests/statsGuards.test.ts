import { describe, it, expect } from "vitest";
// @ts-expect-error — plain .mjs helper, no types
import { withinSanity, evaluateMetric, alignLedgers, ledgerValue } from "../scripts/stats-lib.mjs";
import { readFileSync } from "node:fs";
import { join } from "node:path";

const CONFIG = JSON.parse(readFileSync(join(process.cwd(), "scripts", "watched-metrics.json"), "utf8"));
const today = new Date().toISOString().slice(0, 10);

describe("a running-year total is a ledger of dated dailies, never a run-date sum and never a cumulative", () => {
  // The 2026 stream totals were built by adding kworb's daily column to a
  // baseline once per calendar day OF THE BOT'S CLOCK. That gate could not
  // tell "the same page read twice" from "a new day": 27 Aug, 29 Aug and
  // 2 Sep 2026 were each added twice and three days were never added. And a
  // cumulative is no substitute — kworb absorbs catalogue it had not tracked
  // (Tems' total rose 138M in a fortnight her days summed to 74M). The design
  // is gone, not patched: each 2026 row is a checkpoint plus each later day's
  // streams under the date kworb's page is stamped with.
  const group = CONFIG.metrics.filter((m: { id: string }) => m.id.startsWith("streams-2026-"));

  it("no metric is of the retired accumulate kind, and the code has no such branch", () => {
    for (const m of CONFIG.metrics) expect(m.kind, m.id).not.toBe("accumulate");
    const lib = readFileSync(join(process.cwd(), "scripts", "stats-lib.mjs"), "utf8");
    expect(lib.includes('kind === "accumulate"'), "the accumulate branch is back").toBe(false);
    expect(lib.includes("lastAccumulatedAt"), "a once-per-day gate is back").toBe(false);
  });

  it("every 2026 row is one group of ledgers — all five, each from its own dated page", () => {
    expect(group.map((m: { id: string }) => m.id).sort()).toEqual([
      "streams-2026-asake", "streams-2026-burna", "streams-2026-tems", "streams-2026-tyla", "streams-2026-wizkid",
    ]);
    for (const m of group) {
      expect(m.group, m.id).toBe("streams-2026");
      expect(m.extractor, m.id).toBe("kworbArtistPage");
      expect(m.sourceUrl, `${m.id} must read the artist's own page, whose stamp dates the daily`).toMatch(
        /^https:\/\/kworb\.net\/spotify\/artist\/[A-Za-z0-9]+_songs\.html$/,
      );
      expect(m.kind, `${m.id}: a year-to-date total only moves up`).toBe("peak");
      expect(m.checkpoint?.date, m.id).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      expect(typeof m.checkpoint?.value, m.id).toBe("number");
      // A named source — @WITTIEWIZ's "so far" posts to 10 Sep, @BurnaBoyStats'
      // dated table of 17 Sep, and from that afternoon ChartMasters' Playcounts
      // Tool read directly (scripts/chartmasters-anchor.mjs), or from 8 Oct the
      // same series on ChartMasters' public artist page; the ledger's own
      // figures where the read covers fewer artists than the board carries.
      expect(m.anchor?.source, `${m.id}: the checkpoint chain starts at a named source or the ledger`).toMatch(
        /WITTIEWIZ|BurnaBoyStats|ChartMasters Playcounts Tool|ChartMasters' public artist page|this site's own ledger/,
      );
      expect(typeof m.dailyMax, `${m.id}: a daily is gated before it can enter the ledger`).toBe("number");
      expect(m.offset, `${m.id}: a ledger carries no offset — it is not a cumulative`).toBeUndefined();
      expect(m.live, m.id).toBe(true);
    }
  });

  it("the anchor is ChartMasters through 28 Dec 2026 minus each 2025 close, and the ledger only ever moves forward from it", () => {
    // Re-anchored 30 Dec 2026 (docs/sourcing/chartmasters/reads/2026-12-30.json),
    // all five on one read with the career offset, on ChartMasters' Playcounts
    // Tool read directly (Paul's own account; Paul opened every page at
    // valid_as_of=20261228, and every one printed "Streams updated through
    // December 28, 2026", so nothing is inferred). Why: the board had been held
    // at its 22 Dec checkpoint since 23 Dec (no daily for Wizkid's 23 and 24 Dec,
    // which kworb built no pages for, or for Tems' 27 Dec), and kworb's raw sum
    // for Burna Boy fell on its 28 Dec page. Each 28 Dec total minus its 2025
    // close, dated by kworb's 29 Dec pages (N+1), Tems with --kworb-frozen (her
    // page was on 28 Dec). Pinned by relation to the read and the closes, with
    // the 12 Dec anchors (the same relation on reads/2026-12-12.json) as the
    // negative control.
    //
    // Re-anchored 12 Dec 2026 (docs/sourcing/chartmasters/reads/2026-12-12.json),
    // all five on one read with the career offset, on ChartMasters' Playcounts
    // Tool read directly (Paul's own account; Paul opened all five pages, and
    // every one printed "Streams updated through December 10, 2026", so nothing
    // is inferred). Why: Paul asked on 12 Dec to update every number that needs
    // ChartMasters; the board had been held at its 27 Nov checkpoint since 28 Nov
    // (kworb never built Burna Boy's 1 Dec page or Tems' 28 and 29 Nov pages), and
    // kworb's 30 Nov page had moved its raw sum 18,765,164 more than its own daily.
    // Each 10 Dec total minus its 2025 close, dated by kworb's 11 Dec pages (N+1),
    // Tems with --kworb-frozen (her page was on 10 Dec). Pinned by relation to the
    // read and the closes, with the 18 Nov anchors (the same relation on
    // reads/2026-11-18.json) as the negative control.
    //
    // Re-anchored 18 Nov 2026 (docs/sourcing/chartmasters/reads/2026-11-18.json),
    // all five on one read with the career offset, on ChartMasters' Playcounts
    // Tool read directly (Paul's own account; every page printed "Streams
    // updated through November 16, 2026", so nothing is inferred). Why: the
    // bot's offset alarm said kworb's raw sum for Burna Boy fell on its 15 and
    // 16 Nov pages, and the board was held at its 13 Nov checkpoint (kworb
    // builds Tems' page every other day, and her 15 Nov page's total moved less
    // than its own daily from her 13 Nov page, so the fill refused 14 Nov). Each
    // 16 Nov total minus its 2025 close, dated by kworb's 17 Nov pages (N+1),
    // Wizkid, Tems and Tyla with --kworb-frozen (their pages were on 16, 15 and
    // 16 Nov). Pinned by relation to the read and the closes, with the 18 Oct
    // anchors (the same relation on reads/2026-10-18.json) as the negative
    // control.
    //
    // Re-anchored 18 Oct 2026 (docs/sourcing/chartmasters/reads/2026-10-18.json),
    // all five on one read with the career offset: the bot's offset alarm said
    // kworb's raw sum for Burna Boy fell on its 15 and 16 Oct pages, and the
    // board was held at its 14 Oct checkpoint (kworb skipped Tems' 15 Oct page,
    // the bot's runs had stopped committing, and Burna Boy's 16 Oct page was
    // never banked, a hole the fill refuses). ChartMasters' public artist pages,
    // fetched 18 Oct 05:52 UTC, newest point dated 16 Oct by inference: the
    // 14 Oct read plus kworb's dailies to 16 Oct lands within 0.15 of a day for
    // all five (Burna +341,102, Wizkid +828,508, Tems +308,468 with one ordinary
    // day for the 17 Oct page she lacks, Asake +117,319, Tyla +51,264). Minus
    // each 2025 close, dated by kworb's 17 Oct pages (N+1), Tems with
    // --kworb-frozen. No Playcounts Tool confirmation was taken. Pinned by
    // relation to the read and the closes, with the 14 Oct anchors (the same
    // relation on reads/2026-10-14.json) as the negative control.
    //
    // Re-anchored 14 Oct 2026 (docs/sourcing/chartmasters/reads/2026-10-14.json),
    // all five on one read, on Paul's "use chartmasters for all 5 now": kworb's
    // Tems page froze on its 12 Oct build while the other four moved to 13 Oct,
    // so the group (all five on their common day, or none) was held on 12 Oct.
    // ChartMasters' public artist pages, fetched 14 Oct 13:22 UTC, newest point
    // dated 12 Oct by inference (the page prints no day): the 5 Oct read plus
    // kworb's dailies to 12 Oct lands within 0.3 of a day for all five (Burna
    // +449,615, Wizkid +1,307,298, Tems +514,458 with one ordinary day for the
    // day her frozen page lacks, Asake +1,354,894, Tyla +49,799), and a day
    // either side misses by most of a day. Minus each 2025 close, dated by
    // kworb's 13 Oct pages (N+1), Tems with --kworb-frozen. No Playcounts Tool
    // confirmation was taken. Pinned by relation to the read and the closes, so
    // the five can only move together. The 8 Oct anchor it replaces (ChartMasters
    // through 5 Oct, dated 6 Oct): 1,953,920,502 / 1,926,017,319 / 1,915,793,850 /
    // 1,572,594,760 / 1,274,515,534, board 1,996,343,307 / 1,961,318,916 /
    // 1,947,409,574 / 1,605,224,127 / 1,293,642,422 through kworb's 12 Oct.
    //
    // Re-anchored 8 Oct 2026 (docs/sourcing/chartmasters/reads/2026-10-08.json)
    // on ChartMasters' PUBLIC artist pages — the exact month-end series in each
    // page's "Streams Over Time" chart, whose newest point is the total to date
    // (dated 5 Oct by inference: the page prints no day) — minus each 2025
    // close, dated by kworb's 6 Oct pages (N+1). kworb skipped its 5 Oct page
    // for Burna, Tems and Asake and their totals fell across the gap, so the
    // skipped-day fill refused and the board was held on kworb's 4 Oct; this
    // moves every checkpoint past the hole. Asake's and Tyla's closes are now
    // ChartMasters' own December 2025 points (2,904,149,809 / 3,616,238,389).
    // Wizkid's 5 Oct total is @theowensblock's 5 Oct graphic (a lead): his
    // page had moved on to 6 Oct. The 4 Oct anchor it replaces (ChartMasters
    // through 2 Oct, dated 3 Oct), and the board it held: 1,932,625,867 /
    // 1,908,427,016 / 1,899,624,709 / 1,555,198,391 / 1,264,342,179, board
    // 1,940,468,231 / 1,914,458,563 / 1,905,226,177 / 1,561,045,782 /
    // 1,267,523,885 through kworb's 4 Oct.
    //
    // Re-anchored AGAIN 4 Oct 2026 (docs/sourcing/chartmasters/reads/2026-10-04b.json):
    // ChartMasters through 2 Oct minus the same 2025 closes, dated by kworb's
    // 3 Oct page (N+1). kworb had skipped its 1 Oct page, so its 3 Oct build's
    // daily column carried two days for Burna, Tems and Asake, and the bot
    // added them on top of the first 4 Oct anchor, which already held 1 Oct —
    // the ledgers it replaces read 1,939,397,596 / 1,909,815,160 /
    // 1,905,096,086 / 1,559,867,461 / 1,264,331,348. Burna's 1,932,625,867,
    // Wizkid's 1,908,427,016 and Tems' 1,899,624,709 match @theowensblock's
    // 2 Oct table to the unit.
    //
    // Re-anchored 4 Oct 2026 on ChartMasters' Playcounts Tool (Paul's account,
    // docs/sourcing/chartmasters/reads/2026-10-04.json): totals through 1 Oct
    // minus the same 2025 closes, dated by the kworb-stamp convention (N+1 =
    // 2 Oct) — a plain run on the pair the 2 Oct --kworb-frozen anchor was
    // waiting for. Burna's 1,925,029,752, Wizkid's 1,902,152,248 and Tems'
    // 1,893,898,597 match @theowensblock's / @WizStatz's tables to the unit.
    // The 2 Oct anchor it replaces (ChartMasters through 30 Sep, dated 1 Oct):
    // 1,917,676,268 / 1,896,035,465 / 1,888,314,691 / 1,542,793,546 /
    // 1,257,747,511.
    //
    // Re-anchored 2 Oct 2026 on ChartMasters' Playcounts Tool (Paul's account,
    // docs/sourcing/chartmasters/reads/2026-10-02.json): totals through 30 Sep
    // minus the same 2025 closes, dated by the kworb-stamp convention (N+1 =
    // 1 Oct). Burna's 11,117,228,942 and the other four career totals match
    // @WITTIEWIZ's 2 Oct post to the unit. The 25 Sep anchor it replaces
    // (ChartMasters through 23 Sep, dated 24 Sep): 1,870,981,911 /
    // 1,856,260,714 / 1,851,038,320 / 1,504,923,545 / 1,235,340,009.
    //
    // Re-anchored 25 Sep 2026 on ChartMasters' Playcounts Tool (Paul's
    // account, docs/sourcing/chartmasters/reads/2026-09-25.json): totals
    // through 23 Sep minus the same 2025 closes, dated by kworb's 24 Sep page
    // (N+1), after kworb's raw sum fell 16,051,434 in that build. The 23 Sep
    // anchor it replaces (ChartMasters through 21 Sep, dated 22 Sep):
    // 1,856,098,736 / 1,844,027,673 / 1,840,024,687 / 1,493,780,651 /
    // 1,228,692,984.
    //
    // Re-anchored 23 Sep 2026 on ChartMasters' Playcounts Tool (Paul's
    // account, docs/sourcing/chartmasters/reads/2026-09-23.json) — a PLAIN
    // run, because kworb's Burna Boy page rebuilt that morning after five
    // days frozen on its 18 Sep build, so a true ChartMasters-21 ↔ kworb-22
    // pair exists again. The five are ChartMasters' 21 Sep totals minus the
    // 2025 closes in docs/sourcing/chartmasters/closes-2025.json, dated by
    // the kworb-stamp convention (N+1).
    //
    // The 22 Sep anchor it replaces was the --kworb-frozen one (ChartMasters
    // through 20 Sep: 1,849,085,248 / 1,838,539,551 / 1,834,679,231 /
    // 1,488,417,714 / 1,225,464,906); before that @BurnaBoyStats' 16 Sep
    // table, re-anchored 17 Sep (1,810,927,983 / 1,808,204,727 /
    // 1,807,644,361 / 1,460,097,619 / 1,208,808,241); the 10 Sep one is in
    // docs/sourcing/STREAMS-2026-ANCHOR.md.
    const read = JSON.parse(readFileSync(join(process.cwd(), "docs", "sourcing", "chartmasters", "reads", "2026-12-30.json"), "utf8"));
    const read1212 = JSON.parse(readFileSync(join(process.cwd(), "docs", "sourcing", "chartmasters", "reads", "2026-12-12.json"), "utf8"));
    const closes = JSON.parse(readFileSync(join(process.cwd(), "docs", "sourcing", "chartmasters", "closes-2025.json"), "utf8"));
    const slug: Record<string, string> = {
      "streams-2026-burna": "burna-boy",
      "streams-2026-wizkid": "wizkid",
      "streams-2026-tems": "tems",
      "streams-2026-asake": "asake",
      "streams-2026-tyla": "tyla",
    };
    // ChartMasters' day N pairs with kworb's page stamped N+1.
    const nextIso = (day: string) => {
      const d = new Date(`${day} 12:00 UTC`);
      d.setUTCDate(d.getUTCDate() + 1);
      return d.toISOString().slice(0, 10);
    };
    for (const m of group) {
      const days = Object.keys(read.artists[slug[m.id]].days);
      expect(days, `${m.id}: one day per artist on one read`).toEqual(["December 28, 2026"]);
      const total = read.artists[slug[m.id]].days[days[0]];
      expect(typeof total, m.id).toBe("number");
      // The Tool printed the day: the total is its Total row, through that day.
      expect(read.toolRead.through, m.id).toBe(days[0]);
      expect(read.toolRead.totals[slug[m.id]], m.id).toBe(total);
      expect(m.anchor, m.id).toMatchObject({ date: nextIso(days[0]), value: total - closes[slug[m.id]].close });
      expect(m.anchor.date, m.id).toBe("2026-12-29");
      expect(m.anchor.source, `${m.id}: anchored from the 30 Dec read`).toContain(`read ${read.readOn}`);
      // Negative control: the 12 Dec anchor, the same relation on its own read
      // (ChartMasters through 10 Dec minus the close, dated 11 Dec), is not this one.
      const replaced = read1212.artists[slug[m.id]].days["December 10, 2026"] - closes[slug[m.id]].close;
      expect(m.anchor.value, m.id).not.toBe(replaced);
      expect(m.anchor.date, m.id).not.toBe(nextIso("December 10, 2026"));
      expect(m.anchor.value - replaced, `${m.id}: 18 days of streams, not a restatement`).toBeGreaterThan(18 * 2_000_000);
      expect(m.anchor.value - replaced, m.id).toBeLessThan(18 * 9_000_000);
      expect(m.checkpoint.date >= m.anchor.date, `${m.id}: the checkpoint cannot precede the anchor`).toBe(true);
      expect(m.checkpoint.value >= m.anchor.value, m.id).toBe(true);
      for (const d of Object.keys(m.readings ?? {})) expect(d > m.checkpoint.date, `${m.id}: a daily on or before the checkpoint is already inside it`).toBe(true);
      expect(m.baseline, `${m.id}: the published figure is the checkpoint or a day beyond it`).toBeGreaterThanOrEqual(m.anchor.value);
      // The baseline IS the checkpoint's value: both are set together on
      // publish (rollLedger beside the baseline bump) and must be moved
      // together on a re-anchor. A baseline above its checkpoint would leave
      // the row at status "ok" while its peers advance.
      expect(m.baseline, `${m.id}: baseline and checkpoint moved apart`).toBe(m.checkpoint.value);
      expect(m.sanity.maxJump, `${m.id}: no relative jump guard on a ledger — dailyMax gates each day`).toBeUndefined();
    }
  });

  it("each row writes its value AND the group's common day, so the board says which day it is read through", () => {
    for (const m of group) {
      const anchors = m.siteTargets.map((t: { anchor: string }) => t.anchor);
      expect(anchors, m.id).toContain(`/* live:${m.id} */`);
      expect(anchors, m.id).toContain("/* live:streams-2026-asof */");
      const asOf = m.siteTargets.find((t: { field?: string }) => t.field === "asOf");
      expect(asOf.pattern).toBe("\\d{4}-\\d{2}-\\d{2}");
    }
  });

  it("the board is never ahead of the ledgers", () => {
    const board = readFileSync(join(process.cwd(), "app", "data", "africasBiggest.ts"), "utf8");
    const asOf = board.match(/\/\* live:streams-2026-asof \*\/ asOf: "(\d{4}-\d{2}-\d{2})"/)![1];
    const aligned = alignLedgers(group);
    expect(asOf >= "2026-09-09").toBe(true);
    if (aligned) expect(asOf <= aligned.date, "the board prints a day the group has not reached").toBe(true);
    // And each printed figure is the ledger's figure for the printed day.
    for (const m of group) {
      const printed = board.match(new RegExp(`/\\* live:${m.id} \\*/ \\{ name: "[^"]+", value: "([\\d.]+)B"`))![1];
      const v = ledgerValue(m.checkpoint, m.readings, asOf);
      expect(v, `${m.id}: the ledger does not cover the board's day ${asOf}`).not.toBeNull();
      expect(printed, m.id).toBe((v! / 1e9).toFixed(3));
    }
  });

  it("group publication is all-or-nothing in the bot", () => {
    const apply = readFileSync(join(process.cwd(), "scripts", "apply-stat-updates.mjs"), "utf8");
    expect(apply.includes("const trial = new Map(files)"), "a group's edits go through a trial copy").toBe(true);
    expect(/outcomes\.every\(\(o\) => o\.ok\)/.test(apply), "one member failing must hold the group").toBe(true);
    expect(/const hold = members\.find\(\(m\) => m\.hold\)/.test(apply), "a hold on any member must hold the group").toBe(true);
    expect(/maxJump: Infinity/.test(apply), "the relative jump guard must not apply to a ledger").toBe(true);
    // And main() does not run on import — the test suite imports this module.
    expect(/if \(invokedDirectly\) main\(\)/.test(apply), "main() must be guarded against import").toBe(true);
  });
});

describe("withinSanity", () => {
  it("treats maxDelta as absolute places, so a rank guard is reachable", () => {
    const rank = { maxDelta: 10, min: 1, max: 500 };
    expect(withinSanity(46, 50, rank)).toBe(true);   // 4 places
    expect(withinSanity(46, 60, rank)).toBe(false);  // 14 places
    expect(withinSanity(46, 197, rank)).toBe(false); // extractor garbage
  });

  it("accepts the boundary value of min — rank 1 is the best possible", () => {
    // `live <= min` rejected the single best result the metric can ever have.
    expect(withinSanity(5, 1, { maxDelta: 10, min: 1, max: 500 })).toBe(true);
  });

  it("still treats maxJump as a fraction for magnitude metrics", () => {
    expect(withinSanity(100, 105, { maxJump: 0.1 })).toBe(true);
    expect(withinSanity(100, 130, { maxJump: 0.1 })).toBe(false);
  });

  it("the real rank metric is guarded by an absolute bound, not a fraction", () => {
    const rank = CONFIG.metrics.find((m: { kind?: string }) => m.kind === "rank");
    expect(rank, "no rank metric found").toBeTruthy();
    expect(
      rank.sanity.maxDelta,
      "a rank needs an absolute bound; maxJump is a fraction of the baseline and is unreachable here",
    ).toBeGreaterThan(0);
    expect(rank.sanity.maxJump, "maxJump on a rank metric is meaningless").toBeUndefined();
  });
});

// kworb's Burna Boy YouTube page froze on 25 Aug 2026 — still HTTP 200, still a
// full page, still printing a live "views per day" column, but the per-video
// totals stopped advancing. Nothing about the response looked broken, and the
// four published view figures would have quietly rotted; by 28 Aug YouTube was
// between 105,907 and 308,667 views ahead on every one of them. A number the
// site publishes should be read from the thing it is about.
describe("published YouTube view figures are read from YouTube", () => {
  const writesYouTubeViews = (m: { siteTargets?: { pattern?: string }[] }) =>
    (m.siteTargets ?? []).some((t) => /ytViews/.test(t.pattern ?? ""));

  it("no figure the site publishes as YouTube views comes from an aggregator", () => {
    const offenders = CONFIG.metrics
      .filter(writesYouTubeViews)
      .filter((m: { sourceUrl?: string }) => !/(^|\.)youtube\.com\//.test(m.sourceUrl ?? ""))
      .map((m: { id: string; sourceUrl?: string }) => `${m.id} ← ${m.sourceUrl}`);
    expect(offenders, `read these from youtube.com itself: ${offenders.join(", ")}`).toEqual([]);
  });

  it("and each one names the video it counts, so the source is checkable", () => {
    const vague = CONFIG.metrics
      .filter(writesYouTubeViews)
      .filter((m: { sourceUrl?: string }) => !/[?&]v=[A-Za-z0-9_-]{11}/.test(m.sourceUrl ?? ""))
      .map((m: { id: string }) => m.id);
    expect(vague, "a watch URL must carry an 11-character video id").toEqual([]);
  });
});
