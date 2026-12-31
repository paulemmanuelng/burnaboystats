import { describe, it, expect } from "vitest";
import { tours, type Tour } from "../app/data/tours";
import { revenueShows, revenueStands } from "../app/data/tourRevenue";

/**
 * A tour's gross is its reported box office (owner, 31 Dec 2026: "for the tour
 * gross only box office counts of course"): TouringData's own tour total, which
 * republishes Billboard Boxscore and Pollstar, or the sum of the tour's
 * reported shows. Never an estimate, an earnings claim or a press sum.
 *
 * So every tour gross in tours.ts is held here to what the board's rows for
 * that tour add up to: its single nights (revenueShows) plus its multi-night
 * runs (revenueStands). tours.ts may not value-import tourRevenue (its header
 * says why), so the tie lives in this test.
 *
 * The Love, Damini Tour read "$11.8M" from 21 Jun to 31 Dec 2026 (1795df22):
 * BusinessDay's sum (16 Feb 2024, citing ChartsAfrica on X) of eight concerts
 * over two years, not this tour's box office. Its seven reported shows add up
 * to $8,107,361, TouringData's own total.
 */

const HIS = "Burna Boy";

/** "$8.11M" → 8,110,000. */
const dollars = (g: string) => Math.round(Number.parseFloat(g.replace(/[^0-9.]/g, "")) * 1e6);
const count = (s: string) => Number(s.replace(/,/g, ""));
const usd = (n: number) => `$${n.toLocaleString("en-US")}`;

/**
 * How far a tour's line may sit from its rows: 0.5%. A "$N.NNM" gross is the
 * total rounded to $10,000, so it can be up to $5,000 off its rows (0.06% of an
 * $8M tour). And TouringData's own tour total can differ a little from its own
 * per-show rows: for I Told Them… it totals $30,463,574 from 302,801 tickets,
 * while its 22 rows add to $30,452,307 from 303,432 (0.04% and 0.21%; tours.ts
 * says why). The widest gap today is that 0.21% of tickets. A press sum or an
 * estimate is far outside it: $11.8M is 45.5% over the Love, Damini rows.
 */
const TOLERANCE = 0.005;

/** What the board's rows for a tour add up to. */
function reported(tourName: string) {
  const nights = revenueShows.filter((r) => r.artist === HIS && r.tour === tourName);
  const runs = revenueStands.filter((r) => r.artist === HIS && r.tour === tourName);
  return {
    gross: [...nights, ...runs].reduce((n, r) => n + r.revenue, 0),
    tickets: nights.reduce((n, r) => n + count(r.tickets ?? "0"), 0) + runs.reduce((n, r) => n + count(r.tickets), 0),
    shows: nights.length + runs.reduce((n, r) => n + r.shows, 0),
  };
}

const off = (label: number, rows: number) => Math.abs(label - rows) / rows;

/** Where a tour's gross, tickets or show count part from its rows; [] where they agree. */
function partsFromRows(t: Pick<Tour, "name" | "gross" | "tickets" | "shows">): string[] {
  if (!t.gross) return [];
  const rows = reported(t.name);
  if (rows.shows === 0) return [`${t.name}: gross ${t.gross} with no reported show on the board`];
  const out: string[] = [];
  if (!(off(dollars(t.gross), rows.gross) <= TOLERANCE)) out.push(`${t.name}: gross ${t.gross}, its rows add to ${usd(rows.gross)}`);
  if (t.tickets && !(off(count(t.tickets), rows.tickets) <= TOLERANCE)) out.push(`${t.name}: tickets ${t.tickets}, its rows add to ${rows.tickets.toLocaleString("en-US")}`);
  if (t.shows !== rows.shows) out.push(`${t.name}: ${t.shows ?? "no"} shows stated, its rows are ${rows.shows}`);
  return out;
}

describe("a tour's gross is its reported box office: the sum of its board rows", () => {
  it("every tour with a gross agrees with its rows: gross and tickets within 0.5%, the show count exactly", () => {
    expect(tours.flatMap(partsFromRows)).toEqual([]);
    // Not vacuous: the four tours with a gross today are all checked.
    expect(tours.filter((t) => t.gross).map((t) => t.name)).toEqual(["No Sign of Weakness Tour", "I Told Them… Tour", "Love, Damini Tour", "Space Drift World Tour"]);
    expect(tours.filter((t) => t.gross).map((t) => reported(t.name))).toEqual([
      { gross: 9_086_866, tickets: 101_301, shows: 17 },
      { gross: 30_452_307, tickets: 303_432, shows: 22 },
      { gross: 8_107_361, tickets: 95_476, shows: 7 },
      { gross: 3_302_776, tickets: 36_255, shows: 3 },
    ]);
  });

  it("the tolerance bites: a gross 1% over its rows fails, for every tour", () => {
    for (const t of tours.filter((x) => x.gross)) {
      const drifted = `$${((reported(t.name).gross * 1.01) / 1e6).toFixed(2)}M`;
      expect(partsFromRows({ ...t, gross: drifted }), `${t.name} at ${drifted}`).toHaveLength(1);
    }
  });

  it("negative control: the Love, Damini gross the page shipped from 21 Jun to 31 Dec 2026 fails", () => {
    // app/data/tours.ts from 1795df22 to e49c589d, verbatim: gross: "$11.8M",
    // with no tickets or shows of its own.
    const SHIPPED = "$11.8M";
    const ld = tours.find((t) => t.name === "Love, Damini Tour")!;
    expect(partsFromRows({ name: ld.name, gross: SHIPPED })).toEqual([
      "Love, Damini Tour: gross $11.8M, its rows add to $8,107,361",
      "Love, Damini Tour: no shows stated, its rows are 7",
    ]);
    // With today's tickets and shows beside it, the gross alone still fails.
    expect(partsFromRows({ ...ld, gross: SHIPPED })).toEqual(["Love, Damini Tour: gross $11.8M, its rows add to $8,107,361"]);
    expect(off(dollars(SHIPPED), reported(ld.name).gross)).toBeGreaterThan(0.45);
  });
});

/**
 * TouringData's LOVE, DAMINI posts on X, read from the owner's screenshots
 * (boxoffice/paul-x-screens/love-damini-read.md, 3 Oct 2026; checked again
 * 31 Dec 2026): each post's shows, then TD's running total after it. Typed
 * from the posts, not read off the data, so the data is held to the body.
 */
type Posted = [venue: string, city: string, year: string, tickets: number, gross: number];
const TD_POSTS: { post: string; shows: Posted[]; total: { reported: string; gross: number; tickets: number } }[] = [
  { post: "3 Aug 2022", shows: [["State Farm Arena", "Atlanta", "2022", 12_753, 905_024]], total: { reported: "1/7", gross: 905_024, tickets: 12_753 } },
  { post: "12 Dec 2022", shows: [["Capital One Arena", "Washington, D.C.", "2022", 14_688, 1_434_525]], total: { reported: "2/20", gross: 2_339_549, tickets: 27_441 } },
  { post: "9 Jan 2023", shows: [["Addition Financial Arena", "Orlando", "2022", 7_137, 636_923]], total: { reported: "3/20", gross: 2_976_472, tickets: 34_578 } },
  { post: "24 Apr 2023", shows: [["Hallenstadion", "Zurich", "2022", 8_827, 822_939]], total: { reported: "4/23", gross: 3_799_411, tickets: 43_405 } },
  {
    post: "16 Jun 2023",
    shows: [
      ["Oakland Arena", "Oakland", "2023", 9_436, 885_278],
      ["American Airlines Center", "Dallas", "2023", 6_050, 559_332],
    ],
    total: { reported: "6/23", gross: 5_244_021, tickets: 58_891 },
  },
  // The #Update of 20 Dec 2023, TD's last: "$8,107,361 Revenue ($1,158,194
  // avg.) / 95,476 Tickets Sold (13,639 avg.) / $84.92 Average Price / 7/22
  // Reported Shows".
  { post: "20 Dec 2023", shows: [["La Défense Arena", "Paris", "2023", 36_585, 2_863_340]], total: { reported: "7/22", gross: 8_107_361, tickets: 95_476 } },
];

describe("Love, Damini: the board's rows and the tour's line are TouringData's", () => {
  const LD = "Love, Damini Tour";
  const rows = revenueShows.filter((r) => r.artist === HIS && r.tour === LD);

  it("the board's seven rows are the seven shows TD posted, row for row, each sourced to its post", () => {
    const byGross = (a: Posted, b: Posted) => b[4] - a[4];
    expect(rows.map((r): Posted => [r.venue, r.city, r.year, count(r.tickets!), r.revenue]).sort(byGross)).toEqual(TD_POSTS.flatMap((p) => p.shows).sort(byGross));
    for (const p of TD_POSTS)
      for (const [venue] of p.shows)
        expect(rows.find((r) => r.venue === venue)?.source, venue).toBe(`TouringData, X post of ${p.post} (LOVE, DAMINI), from the owner's screenshot`);
    expect(revenueStands.filter((r) => r.tour === LD)).toEqual([]);
  });

  it("every TD running total adds up from the shows posted so far", () => {
    let gross = 0;
    let tickets = 0;
    let shows = 0;
    for (const p of TD_POSTS) {
      for (const s of p.shows) {
        tickets += s[3];
        gross += s[4];
        shows += 1;
      }
      expect({ reported: `${shows}/${p.total.reported.split("/")[1]}`, gross, tickets }, p.post).toEqual(p.total);
    }
  });

  it("the tour's line is TD's 7/22 total, and its averages follow from it", () => {
    const t = tours.find((x) => x.name === LD)!;
    const last = TD_POSTS.at(-1)!.total;
    expect({ gross: t.gross, tickets: t.tickets, shows: t.shows }).toEqual({
      gross: `$${(last.gross / 1e6).toFixed(2)}M`,
      tickets: last.tickets.toLocaleString("en-US"),
      shows: Number(last.reported.split("/")[0]),
    });
    expect({ gross: t.gross, tickets: t.tickets, shows: t.shows }).toEqual({ gross: "$8.11M", tickets: "95,476", shows: 7 });
    expect(Math.round(last.gross / 7)).toBe(1_158_194);
    expect(Math.round(last.tickets / 7)).toBe(13_639);
    expect((last.gross / last.tickets).toFixed(2)).toBe("84.92");
    // The note states the same figures, and no other gross.
    expect(t.note).toContain("Box office was reported for 7 of its 22 shows");
    expect(t.note).toContain("$8.11M from 95,476 tickets");
    expect(t.note).not.toContain("$11.8M");
  });
});

describe("Space Drift: the tour's line is TouringData's 3/14 total", () => {
  // TouringData's SPACE DRIFT posts, read from the owner's screenshots
  // (burna-read.md, 3 Oct 2026): Madison Square Garden in the post of 25 May
  // 2022, The O2 Arena and 3Arena in the post of 27 May 2022, whose running
  // total reads 3/14: $3,302,776 from 36,255 tickets. Typed here from that
  // read, not from the rows, so the check is not the data against itself.
  const SD = "Space Drift World Tour";
  const TD_3_OF_14 = { gross: 3_302_776, tickets: 36_255, shows: 3 };

  it("the board's three rows are the three shows TD posted, each sourced to its post", () => {
    expect(revenueShows.filter((r) => r.artist === HIS && r.tour === SD).map((r) => [r.venue, r.revenue, r.tickets, r.source])).toEqual([
      ["Madison Square Garden", 1_576_641, "13,586", "TouringData, X post of 25 May 2022 (SPACE DRIFT), from the owner's screenshot"],
      ["The O2 Arena", 1_347_333, "15,165", "TouringData, X post of 27 May 2022 (SPACE DRIFT), from the owner's screenshot"],
      ["3Arena", 378_802, "7,504", "TouringData, X post of 27 May 2022 (SPACE DRIFT), from the owner's screenshot"],
    ]);
    expect(revenueStands.filter((r) => r.tour === SD)).toEqual([]);
  });

  it("the rows add up to that total, and the tour's line states it", () => {
    expect(reported(SD)).toEqual(TD_3_OF_14);
    const t = tours.find((x) => x.name === SD);
    expect({ gross: t?.gross, tickets: t?.tickets, shows: t?.shows }).toEqual({ gross: "$3.30M", tickets: "36,255", shows: 3 });
  });
});
