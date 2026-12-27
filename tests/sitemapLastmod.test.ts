import { describe, it, expect } from "vitest";
import sitemap from "../app/sitemap";
import { updates } from "../app/data/updates";
import { AFROBEATS_EDITED_ON, afrobeatsArtists, sweptArtists } from "../app/data/afrobeats";
import { TOURS_EDITED_ON } from "../app/data/tours";
import { CERTS_EDITED_ON, CERTS_VERIFIED_ON } from "../app/data/certifications";
import { REVENUE_EDITED_ON } from "../app/lib/revenueSource";
import { BURNA_LAST_CHART_SWEEP, CHARTS_EDITED_ON } from "../app/data/charts";
import { AWARDS_EDITED_ON } from "../app/data/awards";
import { REJECTED_CLAIMS_EDITED_ON } from "../app/data/rejectedClaims";
import { CAREER_STREAMS_ANCHOR_READ_ON } from "../app/data/streamingTotals";
import { LISTENERS_READ_ON } from "../app/data/listeners";
import pageDates from "../app/data/boardPageDates.json";
import { PAGE_WORDS_ON } from "../app/data/pageWordsOn";
import { liveChartsUpdated } from "../app/data/liveCharts";
import { LIVE_BOARDS } from "../app/data/liveBoards";
import { siteUrl } from "../app/site";
import { movedTo } from "../app/lib/faveiqMove";
import { lastModFor } from "../app/lib/routeStamps";

/**
 * `lastmod` is the one signal a crawler uses to decide what to re-fetch, and
 * this sitemap derives it from the updates feed — a hand-written log of facts
 * about Burna Boy, which nobody adds to when the hourly live-charts sweep moves
 * a position.
 *
 * That produced an inversion. A route with NO feed entry falls back to the
 * site's newest date, so the live boards read as fresh by accident. But
 * /live-charts HAS feed entries, three of them, the newest dated 2026-07-30 —
 * so the derivation pinned the site's most frequently changed page to the day
 * of the last hand-written entry that happened to link there, and advertised it
 * as five weeks old while its own Dataset node said today and the board under
 * it had been rebuilt every hour in between. Having been written about made the
 * page look staler than never having been written about.
 *
 * The rule these pin: a page may not advertise a date older than the data it
 * renders. The stamp compared against is the same one the page publishes as
 * `dateModified`, so the sitemap and the page can never disagree.
 */

const rows = sitemap();
const dayOf = (url: string) => {
  const row = rows.find((r) => r.url === url);
  if (!row) throw new Error(`no sitemap entry for ${url}`);
  return (row.lastModified as Date).toISOString().slice(0, 10);
};

/** Every route whose content is written by the live-charts pipeline, and the
 *  stamp that pipeline wrote. Built from the same registry the routes are. */
const pipelineRoutes: { path: string; stamp: string }[] = [
  { path: "/live-charts", stamp: liveChartsUpdated },
  ...LIVE_BOARDS.map((b) => ({ path: `/afrobeats/${b.slug}/live`, stamp: b.updated })),
  // Visualized charts the live boards' placements per platform, so the sweep
  // writes part of it too; since 14 Oct 2026 its lastmod is the newest of the
  // datasets it charts, the live snapshot's day among them (Job 4, fix 82).
  { path: "/records/visualized", stamp: liveChartsUpdated },
];

/** Every day the comparisons and the country pages are dated by: the day each
 *  one's figures last changed, and the day all of a kind got new words. */
const pageDays: { key: string; date: string }[] = [
  ...[pageDates.comparisons, pageDates.countries, pageDates.artists].flatMap((rows) => Object.entries(rows).map(([key, row]) => ({ key, date: row.on }))),
  ...Object.entries(PAGE_WORDS_ON).map(([key, date]) => ({ key: `PAGE_WORDS_ON.${key}`, date })),
];

describe("sitemap lastmod", () => {
  it("covers every live route, so the loop below is not empty", () => {
    expect(pipelineRoutes.length).toBe(LIVE_BOARDS.length + 2);
    expect(pipelineRoutes.length).toBeGreaterThanOrEqual(16);
  });

  it("never advertises a live page as older than the data it renders", () => {
    const stale = pipelineRoutes
      // A live board that moved to FaveIQ on launch day (S2) has no sitemap row
      // here; its stamp (lastModFor) still dates FaveIQ's feed of it.
      .map((r) => ({ ...r, lastmod: movedTo(r.path) ? lastModFor(r.path)!.toISOString().slice(0, 10) : dayOf(`${siteUrl}${r.path}`) }))
      .filter((r) => r.lastmod < r.stamp)
      .map((r) => `${r.path}: sitemap says ${r.lastmod}, the page's own data says ${r.stamp}`);
    expect(
      stale,
      "the updates feed does not log the hourly sweep, so these routes have to report their own data file's stamp"
    ).toEqual([]);
  });

  it("still lets a newer feed entry win over the pipeline stamp", () => {
    // The pipeline stamp is a floor, not an override: if somebody logs a real
    // chart fact against /live-charts tomorrow, that date is the later one and
    // it is the one that should ship. Asserted as a relationship so it holds
    // whichever source happens to be ahead on the day this runs.
    const feed = updates
      .filter((u) => u.href === "/live-charts")
      .map((u) => u.date)
      .sort()
      .at(-1);
    const expected = [liveChartsUpdated, feed].filter(Boolean).sort().at(-1);
    // /live-charts moved to FaveIQ on 27 Dec 2026 and has no sitemap row here;
    // its stamp (lastModFor) still dates FaveIQ's feed of it.
    expect(lastModFor("/live-charts")!.toISOString().slice(0, 10)).toBe(expected);
  });

  it("does not backdate the rest of the sitemap to do it", () => {
    // The fix adds a floor to sixteen routes. Every other route's date still
    // comes from the feed, and none of them may be later than the newest fact
    // logged — a sitemap that reports tomorrow is the failure mode this file's
    // own header comment exists to prevent.
    // The board's register dates count as logged facts too. updates.ts is
    // Burna Boy's news only, so a board sweep is never written there; its date
    // lives on each artist as `verifiedOn`, and the board routes take their
    // lastmod from it. On 25 Sep 2026 Oxlade and Tiwa Savage were verified a
    // day after the feed's newest entry, which is a real date, not tomorrow.
    // So do the dated content stamps a route's data carries (an edit made
    // without a register read, the tour data's last edit, the registers' last
    // read; D-04/D-05, 5 Oct 2026) — each a real date a change was made.
    const newestFact = [
      ...updates.map((u) => u.date),
      ...sweptArtists.map((a) => a.verifiedOn),
      ...Object.values(AFROBEATS_EDITED_ON),
      TOURS_EDITED_ON,
      CERTS_VERIFIED_ON,
      CERTS_EDITED_ON,
      REVENUE_EDITED_ON,
      // The chart rows' last read and last edit (/records/charts' CHARTS_STAMP).
      // A one-row re-read on 10 Oct 2026 (Dai Dai, Germany: 18 -> 19 weeks) put
      // the read two days past the feed's newest entry — a real date, not
      // tomorrow, and the cap below still holds it to the calendar.
      BURNA_LAST_CHART_SWEEP,
      CHARTS_EDITED_ON,
      // The awards rows' and the rejected-claims lists' last edits, and the
      // streams anchor's read (/records/awards and /methodology, 10 Oct 2026).
      AWARDS_EDITED_ON,
      REJECTED_CLAIMS_EDITED_ON,
      CAREER_STREAMS_ANCHOR_READ_ON,
      // The listeners map's reading, which /music/listeners is dated by
      // (routeStamps.ts): a ChartMasters read, logged in reads.md. The 4 Nov
      // 2026 read shared its day with a feed entry; the 18 Nov one shared it
      // with nothing, and the route read as later than the newest fact. The
      // read cannot be in the future (tests/listeners.test.ts), and the cap
      // below holds the row to the calendar.
      LISTENERS_READ_ON,
      // The comparisons' own days (22 Dec 2026), capped at the calendar below.
      ...pageDays.map((d) => d.date),
    ]
      .sort()
      .at(-1)!;
    const pipeline = new Set(pipelineRoutes.map((r) => `${siteUrl}${r.path}`));
    const ahead = rows
      .filter((r) => !pipeline.has(r.url))
      // A row may now carry no lastmod at all: the site-wide fallback is gone,
      // so a route with no evidence says nothing rather than borrowing the
      // newest date in the feed. Nothing is never "ahead" of anything, and
      // tests/sitemapEvidence.test.ts is what holds the omissions themselves.
      .filter((r) => r.lastModified)
      .filter((r) => (r.lastModified as Date).toISOString().slice(0, 10) > newestFact)
      .map((r) => r.url);
    expect(ahead).toEqual([]);
  });

  // The test above takes its ceiling from the data, and since 25 Sep 2026 that
  // data includes every artist's `verifiedOn`. The board routes take their
  // lastmod from that same field, so for them it compares a date with itself: a
  // typo such as "2026-10-25" would raise the ceiling and pass. These two cap
  // both at the calendar, which the data cannot move.
  //
  // "Today" is London's date, where the sweeps are dated. London is never
  // behind UTC, so a date written just after midnight BST does not fail a CI
  // runner that is still on yesterday's UTC date.
  const today = new Intl.DateTimeFormat("en-CA", {
    timeZone: "Europe/London",
    year: "numeric",
    month: "2-digit",
    day: "2-digit",
  }).format(new Date());

  const laterThanToday = (dates: { key: string; date: string }[]) =>
    dates.filter((d) => d.date > today).map((d) => `${d.key}: ${d.date}, today is ${today}`);

  it("no artist is verified later than today", () => {
    expect(today).toMatch(/^\d{4}-\d{2}-\d{2}$/);
    expect(laterThanToday(afrobeatsArtists.map((a) => ({ key: a.slug, date: a.verifiedOn })))).toEqual([]);
  });

  it("no comparison's or country page's day is later than today", () => {
    expect(pageDays.length).toBeGreaterThan(200);
    expect(laterThanToday(pageDays)).toEqual([]);
  });

  it("no sitemap row is dated later than today", () => {
    const dated = rows
      .filter((r) => r.lastModified)
      .map((r) => ({ key: r.url, date: (r.lastModified as Date).toISOString().slice(0, 10) }));
    expect(dated.length).toBeGreaterThan(0);
    expect(laterThanToday(dated)).toEqual([]);
  });

  it("negative control: a month-out typo clears the data-derived ceiling but not the cap", () => {
    // The failure the review found (25 Sep 2026): one artist's verifiedOn typed
    // a month ahead. It becomes the newest fact, so the ceiling rises to meet it.
    const t = new Date(`${today}T12:00:00Z`);
    t.setUTCDate(t.getUTCDate() + 30);
    const typo = t.toISOString().slice(0, 10);
    const withTypo = [
      ...afrobeatsArtists.map((a) => ({ key: a.slug, date: a.verifiedOn })),
      { key: "oxlade", date: typo },
    ];
    const ceiling = [...updates.map((u) => u.date), ...withTypo.map((d) => d.date)].sort().at(-1)!;
    expect(typo > ceiling, "the old check cannot see it").toBe(false);
    expect(laterThanToday(withTypo), "the cap does").toEqual([`oxlade: ${typo}, today is ${today}`]);
  });
});
