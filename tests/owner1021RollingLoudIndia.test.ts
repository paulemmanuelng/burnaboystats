import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import { festivals, otherShows, concerts, upcomingShows, TOURS_EDITED_ON, FESTIVALS_VERIFIED_ON } from "../app/data/tours";
import { performedCountries } from "../app/data/performedCountries";
import { tourMapTotals } from "../app/lib/tourMapData";
import { splitAnnounced, splitPlayed } from "../app/lib/announcedShows";
import { updates } from "../app/data/updates";
import { SHIPPED_ROLLING_LOUD_INDIA as ANNOUNCED, SHIPPED_RLI_FESTIVAL_NOTE } from "./fixtures/shippedOctoberShows";

/**
 * Rolling Loud India 2026 (owner, 21 Oct 2026: "burna headlining rolling loud
 * in india"). Read on permitted sources the same day: the festival's ticket
 * page on District (rollingloud.com/india redirects there), whose lineup
 * poster sets "SATURDAY, 12 DECEMBER" over BURNA BOY · METRO BOOMIN, first and
 * largest, and "SUNDAY, 13 DECEMBER" over KARAN AUJLA · SKEPTA; the venue was
 * "to be announced, Mumbai" (Loud Park, Kharghar, Navi Mumbai, from 4 Nov
 * 2026). Press of 19 Oct 2026, the day the lineup was announced (Hollywood
 * Reporter India, Time Out India, TicketNews), has him and Metro Boomin
 * closing the opening day, and his first show in India.
 *
 * Until it was played it was an announced show and nothing else: in no
 * festival list, no count, and India not on the performance map. It was
 * played on Saturday 12 Dec 2026 (the Free Press Journal's report from
 * Kharghar that night: his India debut) and on 13 Dec 2026 it was moved into
 * `festivals` by hand, as the deadline alarm asked. The row as it was
 * announced is tests/fixtures/shippedOctoberShows.ts SHIPPED_ROLLING_LOUD_INDIA.
 */

const PLAYED = festivals.filter((f) => f.name === "Rolling Loud India");
const RL = PLAYED[0];
/** The two /updates lines: the lineup as announced (19 Oct) and the night
 *  itself (12 Dec, logged 13 Dec), each found by its own day. */
const ENTRY = updates.find((u) => u.date === "2026-10-19" && u.text.includes("Rolling Loud India"))!;
const NIGHT = updates.find((u) => u.date === "2026-12-12" && u.text.includes("Rolling Loud India"))!;

/** The record lists a played night lands in; an announced one must not. */
const recordedAs = (name: string, lists = { festivals, otherShows, concerts }) =>
  Object.entries(lists)
    .filter(([, rows]) => rows.some((r) => r.name.includes(name)))
    .map(([list]) => list);

describe("Rolling Loud India as it was announced (the fixture holds the row as it shipped)", () => {
  it("was announced for Saturday 12 Dec 2026 in Mumbai, India, at the ground District named, with no capacity printed", () => {
    expect(ANNOUNCED).toMatchObject({ venue: "Rolling Loud India", city: "Mumbai", country: "India", when: "12 Dec 2026" });
    expect(ANNOUNCED.cap).toBeUndefined();
    expect(ANNOUNCED.note).toContain("It is at Loud Park in Kharghar, Navi Mumbai.");
    expect(ANNOUNCED.short).toBe("Top of the Saturday bill with Metro Boomin. His first show in India.");
    expect(ANNOUNCED.source).toBe("Lineup announced by Rolling Loud India, 19 October 2026");
  });

  it("a festival slot reports no gross of his: `noBoxOffice`, and it never had an on-sale link", () => {
    expect(ANNOUNCED.noBoxOffice).toBe(true);
    expect(ANNOUNCED.onSale).toBeUndefined();
  });
});

describe("Rolling Loud India, played: a festival he topped the bill of", () => {
  it("is in `festivals` once, dated the night, at the ground the festival named", () => {
    expect(PLAYED).toHaveLength(1);
    expect(RL).toMatchObject({ year: "2026", date: "2026-12-12", location: "Loud Park, Kharghar, Navi Mumbai, India" });
    expect(recordedAs("Rolling Loud")).toEqual(["festivals"]);
  });

  it("has left the announced list, so the deadline alarm is quiet", () => {
    expect(upcomingShows.map((u) => u.venue)).not.toContain("Rolling Loud India");
    expect(splitAnnounced(upcomingShows, "2026-12-13").played).toEqual([]);
  });

  it("negative control: the row as it was announced rings from 13 Dec 2026, with nothing to wait for", () => {
    expect(splitAnnounced([ANNOUNCED], "2026-12-12").played).toEqual([]);
    const played = splitAnnounced([ANNOUNCED, ...upcomingShows], "2026-12-13").played;
    expect(played).toEqual([ANNOUNCED]);
    expect(splitPlayed(played).noReport).toEqual([ANNOUNCED]);
  });

  it("the note reads the bill and claims nothing the night's report does not", () => {
    expect(RL.note).toMatch(/^Top of the opening day's bill \(Saturday 12 December 2026\), with Metro Boomin,/);
    expect(RL.note).toContain("his first show in India");
    // The Sunday as the festival's own page bills it, re-read 13 Dec 2026:
    // Gunna, where the 21 Oct poster named Skepta.
    expect(RL.note).toContain("Karan Aujla and Gunna heading the Sunday");
    expect(RL.note).not.toContain("Skepta");
    // A festival's gross, where one is reported at all, is the whole event's.
    expect(RL.note).not.toMatch(/\$|tickets|sold out|record/i);
  });

  it("the comment over the row names the pages it was read on, the night's report included", () => {
    const src = readFileSync("app/data/tours.ts", "utf8");
    const at = src.indexOf('name: "Rolling Loud India"');
    expect(at).toBeGreaterThan(0);
    expect(src.indexOf('name: "Rolling Loud India"', at + 1)).toBe(-1);
    const lineStart = src.lastIndexOf("\n", at);
    const block = src.slice(src.lastIndexOf("\n  { year:", lineStart - 1), lineStart);
    for (const read of [
      "district.in/events/rolling-loud-india-2026-buy-tickets",
      "rollingloud.com/india",
      "Loud Park, Kharghar, Navi Mumbai",
      "Free Press Journal",
      "freepressjournal.in/lifestyle/legends-",
      "Hollywood Reporter India",
      "Time Out India",
      "Day 02 lineup now opens KARAN AUJLA, GUNNA",
    ]) {
      expect(block, read).toContain(read);
    }
  });
});

describe("the Sunday, re-read", () => {
  it("negative control: the note as #569 shipped it names Skepta, so the guard above would have failed it", () => {
    expect(SHIPPED_RLI_FESTIVAL_NOTE).toContain("Karan Aujla and Skepta heading the Sunday");
    expect(SHIPPED_RLI_FESTIVAL_NOTE.replace("Skepta", "Gunna")).toBe(RL.note);
  });
});

describe("played, it counts", () => {
  it("one appearance more on the map: 60 on 13 Dec 2026, 162 since the research", () => {
    // 58 on main when the row was announced (21 Oct 2026). A literal, so a row
    // counted early or twice moves it: 59 from 4 Nov 2026 (the Apple Music
    // Hall night joined the concerts), 60 from 13 Dec 2026 (this night).
    // 160 since 23 Dec 2026: 100 more, the sets and concerts the Board's research
    // found (docs/sweeps/board-research-2026-12-23.md), and 2 for his guest
    // nights in Lagos on 19 and 22 December 2026.
    expect(tourMapTotals.appearances).toBe(58 + 2 + 100 + 2);
  });

  it("India is on the performance map, from this night alone, and the country count moves with the list", () => {
    expect(performedCountries.filter((c) => c.name === "India")).toEqual([
      { name: "India", code: 356, region: "Asia", flag: "🇮🇳", events: ["Rolling Loud India, Navi Mumbai (2026)"] },
    ]);
    expect(tourMapTotals.countries).toBe(performedCountries.length);
    // No other row on any list is in India.
    const inIndia = [...festivals, ...otherShows, ...concerts].filter((f) => /India\b/.test(f.location));
    expect(inIndia.map((f) => f.name)).toEqual(["Rolling Loud India"]);
  });

  it("both stamps moved to the day the row was filed", () => {
    expect(TOURS_EDITED_ON >= "2026-12-13", TOURS_EDITED_ON).toBe(true);
    expect(FESTIVALS_VERIFIED_ON >= "2026-12-13", FESTIVALS_VERIFIED_ON).toBe(true);
  });
});

describe("the /updates entries", () => {
  it("the announcement is one Burna Boy log line, dated the day the lineup was announced, and stays as written", () => {
    expect(ENTRY).toMatchObject({ date: "2026-10-19", category: "Tours", href: "/records/tours" });
    expect(ENTRY.text.length).toBeLessThanOrEqual(300);
    expect(ENTRY.text).toMatch(/^Burna Boy will headline Rolling Loud India in Mumbai on Saturday 12 December:/);
  });

  // 13 Dec 2026: the night gets a line of its own rather than an edit to the
  // announcement, which is a snapshot of 19 Oct and whose link is its feed id.
  it("the night has one line of its own, dated the night, linking the festivals list it was filed in", () => {
    expect(updates.filter((u) => u.text.includes("Rolling Loud India"))).toEqual([NIGHT, ENTRY]);
    expect(NIGHT).toMatchObject({ date: "2026-12-12", category: "Tours", big: true, href: "/records/tours/festivals" });
    expect(NIGHT.text.length).toBeLessThanOrEqual(300);
    expect(NIGHT.text).toMatch(/^His first show in India: Burna Boy headlined the opening night of Rolling Loud India/);
    // The set list and the tribute rest on one report of the night: they stay out.
    expect(NIGHT.text).not.toMatch(/Sidhu Moose Wala|Dai Dai|On The Low|Location/);
  });

  it("says nothing the home board's NEW detector would read as a chart No. 1 beside India", () => {
    for (const u of [ENTRY, NIGHT]) expect(u.text).not.toMatch(/\bNo\. 1s\b|\btops the\b|\btopped the\b|\benters at No\. 1\b/i);
  });
});
