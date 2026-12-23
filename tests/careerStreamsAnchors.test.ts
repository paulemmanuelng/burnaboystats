import { describe, expect, it } from "vitest";
import { careerStreams } from "../app/data/careerStreams";
import { streamsAnchors } from "../app/data/careerStreamsAnchors";
import { careerFeed, streamsShown } from "../app/lib/boardFeeds/career";
import { pairedTotal, totalsByDay } from "../scripts/stats-lib.mjs";

// Paul, 18 Dec 2026: "fix all with chartmaster stream count". The figures are
// the real readings of that morning (ChartMasters through 16 Dec; kworb's page
// stamped 17 Dec where it was read).
const rema = { spotify: "46pWGuE3dSwY3bMMXGBvVS", updated: "2026-12-17", total: 7_036_608_567 };
const remaRow = { spotify: rema.spotify, total: 7_123_646_346, through: "2026-12-16", kworb: 7_036_608_567 };

// Paul, 23 Dec 2026, on the 14 whose ChartMasters pages weren't read yet: "just use kworb for now".
// A reading goes into careerStreamsAnchors.json, and its artist comes off this list. The last of
// them (Adekunle Gold, Amaarae, ODUMODUBLVCK, and Burna Boy, whose Career Records joined the board
// that day) were read the same evening, through 22 December.
// MOLIY stays on kworb: her ChartMasters page that evening gave 1,451,314,172 through 22 December,
// listing the Sad Girlz Luv Money remix once, at 637,921,435; kworb's page (stamped 15 December)
// lists it twice, under two track ids, at 636,107,104 and 635,891,568, so kworb's total is the
// higher one. A row that isn't paired with kworb's page of the next day only shows while it is
// above kworb's total.
// Oxlade stays on kworb: on 23 Dec 2026 his ChartMasters page, though stamped
// through 21 December like every other, showed no weekly figure and 0 daily
// streams on every song, and a total 310,521,854 below kworb's: its figures
// had not been refreshed, so they are not his total.
const ON_KWORB_FOR_NOW = [
  "moliy", "oxlade",
];

describe("career streams: ChartMasters' count", () => {
  it("shows ChartMasters' total on the paired day, with ChartMasters as the source", () => {
    expect(streamsShown(rema, remaRow, "Rema")).toEqual({
      total: 7_123_646_346,
      updated: "2026-12-17",
      source: { name: "ChartMasters", url: "https://chartmasters.org/spotify-streaming-numbers-tool/?artist_spotify_id=46pWGuE3dSwY3bMMXGBvVS&artist_name=Rema" },
    });
  });

  it("carries it forward with each later kworb reading", () => {
    const later = streamsShown({ ...rema, updated: "2026-12-20", total: 7_050_000_000 }, remaRow, "Rema");
    expect([later.total, later.updated]).toEqual([7_050_000_000 + 87_037_779, "2026-12-20"]);
  });

  it("shows ChartMasters' own total, dated like kworb's pages, before kworb reaches that day", () => {
    const wizkid = { spotify: "3tVQdUvClmAT7URs9V3rsp", total: 12_327_501_151, through: "2026-12-16", kworb: 11_715_226_546 };
    const shown = streamsShown({ spotify: wizkid.spotify, updated: "2026-12-16", total: 11_709_654_193 }, wizkid, "Wizkid");
    expect([shown.total, shown.updated, shown.source.name]).toEqual([12_327_501_151, "2026-12-17", "ChartMasters"]);
  });

  it("holds an unpaired total until kworb's own is higher, so the figure never falls", () => {
    const tyla = { spotify: "3SozjO3Lat463tQICI9LcE", total: 5_101_268_322, through: "2026-12-16" };
    const held = streamsShown({ spotify: tyla.spotify, updated: "2026-12-17", total: 5_095_000_000 }, tyla, "Tyla");
    expect([held.total, held.updated, held.source.name]).toEqual([5_101_268_322, "2026-12-17", "ChartMasters"]);
    const passed = streamsShown({ spotify: tyla.spotify, updated: "2026-12-19", total: 5_105_000_000 }, tyla, "Tyla");
    expect([passed.total, passed.updated, passed.source.name]).toEqual([5_105_000_000, "2026-12-19", "Kworb"]);
  });

  it("names the artist in ChartMasters' link", () => {
    const row = { spotify: "5yOvAmpIR7hVxiS6Ls5DPO", total: 3_969_662_469, through: "2026-12-16" };
    expect(streamsShown({ spotify: row.spotify, updated: "2026-12-15", total: 3_950_231_089 }, row, "Omah Lay").source.url).toBe(
      "https://chartmasters.org/spotify-streaming-numbers-tool/?artist_spotify_id=5yOvAmpIR7hVxiS6Ls5DPO&artist_name=Omah%20Lay",
    );
  });

  // The later kworb figures below are made up for the test.
  it("pairs itself from kworb's totals by page date, kept by the Stats live run", () => {
    const tems = { spotify: "687cZJR45JO7jhk1LHIbgq", total: 6_719_986_489, through: "2026-12-16" };
    const read = { spotify: tems.spotify, updated: "2026-12-18", total: 6_610_000_000, totals: { "2026-12-16": 6_601_482_171, "2026-12-17": 6_605_000_000, "2026-12-18": 6_610_000_000 } };
    expect(streamsShown(read, tems, "Tems").total).toBe(6_610_000_000 + 6_719_986_489 - 6_605_000_000);
    // A run that never saw the next day's page holds ChartMasters' own total.
    const skipped = { "2026-12-16": 6_601_482_171, "2026-12-18": 6_610_000_000 };
    expect(streamsShown({ ...read, totals: skipped }, tems, "Tems").total).toBe(6_719_986_489);
  });

  it("keeps kworb's last 14 page dates", () => {
    expect(totalsByDay(undefined, "2026-12-17", 5)).toEqual({ "2026-12-17": 5 });
    expect(totalsByDay({ "2026-12-16": 4 }, "2026-12-17", 5)).toEqual({ "2026-12-16": 4, "2026-12-17": 5 });
    const fortnight = Object.fromEntries(Array.from({ length: 14 }, (_, i) => [`2026-12-${String(i + 1).padStart(2, "0")}`, i]));
    const kept = totalsByDay(fortnight, "2026-12-15", 99);
    expect(Object.keys(kept)).toHaveLength(14);
    expect([kept["2026-12-01"], kept["2026-12-02"], kept["2026-12-15"]]).toEqual([undefined, 1, 99]);
  });

  it("keeps a pairing the Stats live run pinned, after its 14 kept dates move on", () => {
    const tems = { spotify: "687cZJR45JO7jhk1LHIbgq", total: 6_719_986_489, through: "2026-12-16" };
    const read = { spotify: tems.spotify, updated: "2027-01-05", total: 6_700_000_000, totals: { "2027-01-05": 6_700_000_000 }, paired: { day: "2026-12-17", total: 6_605_000_000 } };
    expect(streamsShown(read, tems, "Tems").total).toBe(6_700_000_000 + 6_719_986_489 - 6_605_000_000);
    // A pin for another reading's day pairs nothing: ChartMasters' own total holds while it is the higher.
    expect(streamsShown({ ...read, paired: { day: "2026-12-10", total: 6_500_000_000 } }, tems, "Tems").total).toBe(6_719_986_489);
  });

  it("pins kworb's total on the day after ChartMasters' last day once a run has read that page", () => {
    const row = { spotify: "687cZJR45JO7jhk1LHIbgq", total: 100, through: "2026-12-16" };
    expect(pairedTotal(row, { "2026-12-16": 80, "2026-12-17": 90 }, undefined)).toEqual({ day: "2026-12-17", total: 90 });
    // Kept once the kept dates move on; dropped when a newer reading has another day.
    expect(pairedTotal(row, { "2027-01-05": 99 }, { day: "2026-12-17", total: 90 })).toEqual({ day: "2026-12-17", total: 90 });
    expect(pairedTotal({ ...row, through: "2027-01-03" }, { "2027-01-05": 99 }, { day: "2026-12-17", total: 90 })).toBeUndefined();
    // Over a month's end; none where the row types kworb's total, or where ChartMasters wasn't read.
    expect(pairedTotal({ ...row, through: "2026-12-31" }, { "2027-01-01": 95 }, undefined)).toEqual({ day: "2027-01-01", total: 95 });
    expect(pairedTotal({ ...row, kworb: 90 }, { "2026-12-17": 90 }, undefined)).toBeUndefined();
    expect(pairedTotal(undefined, { "2026-12-17": 90 }, undefined)).toBeUndefined();
  });

  it("keeps kworb's total where ChartMasters wasn't read", () => {
    expect(streamsShown(rema, undefined, "Rema")).toEqual({
      total: 7_036_608_567,
      updated: "2026-12-17",
      source: { name: "Kworb", url: "https://kworb.net/spotify/artist/46pWGuE3dSwY3bMMXGBvVS_songs.html" },
    });
  });

  it("shows kworb's total for the artists ChartMasters wasn't read for, and says whose it is", () => {
    for (const slug of ON_KWORB_FOR_NOW) {
      const read = careerStreams[slug]!;
      const feed = careerFeed(slug)!.data;
      // No song past 100 million: no Streaming page.
      expect(feed.streaming === null, slug).toBe(read.songs.length === 0);
      if (!feed.streaming) continue;
      const { total, readOn, source } = feed.streaming;
      expect([total, readOn.iso, source.name], slug).toEqual([read.total.toLocaleString("en-US"), read.updated, "Kworb"]);
      const said = feed.faqs.streaming.find((x) => x.q.startsWith("How many Spotify streams"))!.a;
      expect(said, slug).toContain(` has at least ${total} Spotify streams, counting the songs Kworb lists for `);
    }
  });

  it("has a ChartMasters reading for every other artist with Career Records, read on that artist's own page", () => {
    expect([...Object.keys(streamsAnchors), ...ON_KWORB_FOR_NOW].sort()).toEqual(Object.keys(careerStreams).sort());
    for (const [slug, row] of Object.entries(streamsAnchors)) {
      expect(row!.spotify, slug).toBe(careerStreams[slug]!.spotify);
      expect(row!.through, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (row!.kworb !== undefined) expect(row!.kworb, slug).toBeLessThan(row!.total);
      // Each page shows what streamsShown gives for its row; its rules are tested above. No figure
      // from the data itself: the Stats live run moves it every day (and a song Spotify takes down
      // lowers kworb's total, so even "never below" isn't a rule the data can be held to).
      const shown = streamsShown(careerStreams[slug]!, row, "");
      const streaming = careerFeed(slug)!.data.streaming;
      // No song past 100 million: no Streaming page.
      if (!streaming) {
        expect(careerStreams[slug]!.songs, slug).toEqual([]);
        continue;
      }
      expect([Number(streaming.total.replace(/,/g, "")), streaming.readOn.iso], slug).toEqual([shown.total, shown.updated]);
    }
  });
});
