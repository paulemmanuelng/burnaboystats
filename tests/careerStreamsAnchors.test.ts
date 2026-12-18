import { describe, expect, it } from "vitest";
import { careerStreams } from "../app/data/careerStreams";
import { streamsAnchors } from "../app/data/careerStreamsAnchors";
import { careerFeed, streamsShown } from "../app/lib/boardFeeds/career";

// Paul, 18 Dec 2026: "fix all with chartmaster stream count". The figures are
// the real readings of that morning (ChartMasters through 16 Dec; kworb's page
// stamped 17 Dec where it was read).
const rema = { spotify: "46pWGuE3dSwY3bMMXGBvVS", updated: "2026-12-17", total: 7_036_608_567 };
const remaRow = { spotify: rema.spotify, total: 7_123_646_346, through: "2026-12-16", kworb: 7_036_608_567 };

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

  it("keeps kworb's total where ChartMasters wasn't read", () => {
    expect(streamsShown(rema, undefined, "Rema")).toEqual({
      total: 7_036_608_567,
      updated: "2026-12-17",
      source: { name: "Kworb", url: "https://kworb.net/spotify/artist/46pWGuE3dSwY3bMMXGBvVS_songs.html" },
    });
  });

  it("has a ChartMasters reading for every artist with Career Records, read on that artist's own page", () => {
    expect(Object.keys(streamsAnchors).sort()).toEqual(Object.keys(careerStreams).sort());
    for (const [slug, row] of Object.entries(streamsAnchors)) {
      expect(row!.spotify, slug).toBe(careerStreams[slug]!.spotify);
      expect(row!.through, slug).toMatch(/^\d{4}-\d{2}-\d{2}$/);
      if (row!.kworb !== undefined) expect(row!.kworb, slug).toBeLessThan(row!.total);
      // The feed never shows less than either count.
      const total = Number(careerFeed(slug)!.data.streaming!.total.replace(/,/g, ""));
      expect(total, slug).toBeGreaterThanOrEqual(Math.max(row!.total, careerStreams[slug]!.total));
    }
  });
});
