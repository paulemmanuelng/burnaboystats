import { describe, expect, it } from "vitest";
import { artistBySlug, chartCountryMeta, peakBody } from "../app/data/afrobeats";
import { bodyOfPeak, chipBody, isBillboardBody, isBillboardRow } from "../app/lib/boardFeeds/shared";

/**
 * A chart row can name its own list (23 Dec 2026).
 *
 * Every other row takes its chart's name from its country: Peru's is Billboard's
 * Hot 100. Peru and Colombia had an official list of their own before Billboard
 * had one there, and four rows of 2021 were read on those lists (owner's ruling:
 * they count). Printed under the country's name they would say Billboard ranked
 * records it never did, and they would go when the Billboard switch is off.
 */
const rows = ["ckay", "moliy", "amaarae"].flatMap((slug) => {
  const a = artistBySlug(slug)!;
  return a.charts.flatMap((r) => r.entries.filter((e) => e.body).map((e) => ({ a, title: r.title, e })));
});

describe("a chart row that names its own list", () => {
  it("is one of four, each in a country whose list on this site is Billboard's", () => {
    expect(rows.map(({ a, e }) => `${a.slug} ${e.c} ${e.peak} ${e.body}`)).toEqual([
      "ckay PE 13 UNIMPRO Total Streams Peru",
      "ckay CO 19 APDIF Colombia Stream Rankings",
      "moliy PE 51 UNIMPRO Total Streams Peru",
      "amaarae PE 51 UNIMPRO Total Streams Peru",
    ]);
    for (const { e } of rows) expect(isBillboardBody(chartCountryMeta(e.c).body), e.c).toBe(true);
  });

  it("prints its own list and never Billboard's, in the page and in the feed", () => {
    for (const { a, e } of rows) {
      expect(peakBody(e)).toBe(e.body);
      expect(bodyOfPeak(a, e)).toBe(e.body);
      expect(isBillboardRow(a, e)).toBe(false);
    }
  });

  it("names the list on its country's chip, where the artist has no other row there", () => {
    for (const { a, e } of rows) {
      const there = a.charts.flatMap((r) => r.entries.filter((x) => x.c === e.c));
      expect(there, `${a.slug} ${e.c}`).toHaveLength(1);
      expect(chipBody(a, e.c)).toBe(e.body);
    }
  });

  it("negative control: a row without one still reads as its country's chart", () => {
    const wizkid = artistBySlug("wizkid")!;
    const us = wizkid.charts.flatMap((r) => r.entries).find((e) => e.c === "US")!;
    expect(us.body).toBeUndefined();
    expect(peakBody(us)).toBe(chartCountryMeta("US").body);
    expect(isBillboardRow(wizkid, us)).toBe(true);
  });
});
