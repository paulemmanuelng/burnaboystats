import { describe, it, expect } from "vitest";
import {
  oneRecording500,
  recordingKey500,
  SAME_RECORDING_TOLERANCE_500,
  ranked500,
  roster500,
  snapshot500,
  type Counted500,
} from "../app/data/african500m";
import { gate500mReading, oneRecording500m, recordingKey500m, SAME_RECORDING_500M } from "../scripts/stats-lib.mjs";

// The real rows, from Amaarae's kworb page (21UPYSRWFKwtqvSAnFnSvS) in the
// stats bot's refresh of 19 Nov 2026 20:50 UTC (cc1f342f). That refresh listed
// her as an eighth artist with "two" songs past 500M: one remix of her
// "SAD GIRLZ LUV MONEY" that kworb lists under two Spotify track ids, with
// near-identical play counts. It went live on /records/africas-biggest and
// failed the seven-row guard in CI.
const SAD_FEAT: Counted500 = {
  id: "0ABKtkw5dRWJwHH5Q3dbws",
  title: "SAD GIRLZ LUV MONEY Remix (feat. Kali Uchis and Moliy)",
  streams: 629_968_438,
  kworbStar: false,
};
const SAD_DASH: Counted500 = {
  id: "4iGXJxCrsmyfHZlvvp4aUK",
  title: "SAD GIRLZ LUV MONEY - Remix",
  streams: 629_473_108,
  kworbStar: false,
};

describe("one recording counts once (19 Nov 2026: one remix under two track ids)", () => {
  it("the two titles share one recording key, and their counts sit within the tolerance", () => {
    expect(recordingKey500(SAD_FEAT.title)).toBe(recordingKey500(SAD_DASH.title));
    expect(SAD_FEAT.streams - SAD_DASH.streams).toBeLessThanOrEqual(SAD_FEAT.streams * SAME_RECORDING_TOLERANCE_500);
  });

  it("folds the pair into the higher row, the other kept as its copy, in either order", () => {
    for (const rows of [[SAD_FEAT, SAD_DASH], [SAD_DASH, SAD_FEAT]]) {
      const out = oneRecording500(rows);
      expect(out).toHaveLength(1);
      expect(out[0].id).toBe(SAD_FEAT.id);
      expect(out[0].streams).toBe(SAD_FEAT.streams);
      expect(out[0].copies).toEqual([{ id: SAD_DASH.id, title: SAD_DASH.title, streams: SAD_DASH.streams }]);
    }
  });

  it("different recordings still count separately", () => {
    // A "(with …)" billing is part of the version: Rema's original and the
    // Selena Gomez version are two recordings.
    const calm: Counted500 = { id: "calm-down-original-000", title: "Calm Down", streams: 900_000_000, kworbStar: true };
    const calmSG: Counted500 = { id: "calm-down-selena-00000", title: "Calm Down (with Selena Gomez)", streams: 2_000_000_000, kworbStar: true };
    expect(oneRecording500([calm, calmSG])).toHaveLength(2);
    // The same key with counts far apart is two recordings, not one.
    const far: Counted500 = { ...SAD_DASH, id: "far-apart-count-000000", streams: 520_000_000 };
    expect(oneRecording500([SAD_FEAT, far])).toHaveLength(2);
    // Two different songs never merge.
    const other: Counted500 = { id: "shake-it-to-the-max-00", title: "SHAKE IT TO THE MAX (FLY) - REMIX", streams: 523_545_007, kworbStar: false };
    expect(oneRecording500([SAD_FEAT, other])).toHaveLength(2);
  });

  // On the board's old rule, the snapshot of 19 Nov 2026 listed Amaarae as an
  // eighth artist on this one remix (her page began listing both ids that
  // day), and had counted Moliy at three songs, level with Burna Boy, since
  // her page began listing both in mid-October. Counted once, Amaarae has one
  // song past 500M and Moliy two (the remix and “SHAKE IT TO THE MAX (FLY) -
  // REMIX”). The board's data moves, so this checks the rule on every counted
  // row rather than pinning the names.
  it("the live data: no counted row, listed or not, counts one recording twice", () => {
    for (const r of ranked500) {
      for (const [i, a] of r.songs.entries()) {
        for (const b of r.songs.slice(i + 1)) {
          const sameKey = recordingKey500(a.title) === recordingKey500(b.title);
          const close = Math.abs(a.streams - b.streams) <= Math.max(a.streams, b.streams) * SAME_RECORDING_TOLERANCE_500;
          expect(sameKey && close, `${r.name}: “${a.title}” and “${b.title}”`).toBe(false);
        }
      }
    }
  });
});

// By 12 Dec 2026 kworb had dropped the lower copy, "SAD GIRLZ LUV MONEY -
// Remix", from Amaarae's page, and the refresh's gate read that as a lost song:
// the "Stats live" job failed every run from 12 Dec 09:38 UTC. The rows below
// are Amaarae's reading as the board kept it (her page of 3 Dec 2026), and the
// remix as her page of 10 Dec 2026 lists it (read 13 Dec 2026).
const KEPT_3_DEC = {
  updated: "2026-12-03",
  songs: [
    { id: "0ABKtkw5dRWJwHH5Q3dbws", title: "SAD GIRLZ LUV MONEY Remix (feat. Kali Uchis and Moliy)", streams: 633_464_574 },
    { id: "4iGXJxCrsmyfHZlvvp4aUK", title: "SAD GIRLZ LUV MONEY - Remix", streams: 633_238_425 },
  ],
};
const PAGE_10_DEC = {
  updated: "2026-12-10",
  songs: [{ id: "0ABKtkw5dRWJwHH5Q3dbws", title: "SAD GIRLZ LUV MONEY Remix (feat. Kali Uchis and Moliy)", streams: 635_017_727 }],
};

describe("12 Dec 2026: kworb drops the lower copy of a recording the board counts once", () => {
  it("the scripts key and fold titles as the board does, on every title its data carries", () => {
    expect(SAME_RECORDING_500M).toBe(SAME_RECORDING_TOLERANCE_500);
    const titles = new Set<string>([
      "Waka Waka (This Time for Africa) [The Official 2010 FIFA World Cup (TM) Song] (feat. Freshlyground)",
      "Calm Down (with Selena Gomez)",
      "love nwantiti (ah ah ah)",
      ...KEPT_3_DEC.songs.map((s) => s.title),
    ]);
    for (const page of Object.values(snapshot500.pages)) for (const s of page.songs) titles.add(s.title);
    for (const a of roster500.artists) for (const t of Object.keys(a.roles ?? {})) titles.add(t);
    for (const r of roster500.readings ?? []) titles.add(r.title);
    for (const t of titles) expect(recordingKey500m(t), t).toBe(recordingKey500(t));
    const ids = (rows: { id: string }[]) => rows.map((s) => s.id).sort();
    for (const [id, page] of Object.entries(snapshot500.pages)) {
      expect(ids(oneRecording500m(page.songs)), id).toEqual(ids(oneRecording500(page.songs)));
    }
    expect(ids(oneRecording500m([SAD_DASH, SAD_FEAT]))).toEqual([SAD_FEAT.id]);
  });

  it("passes the page that dropped the copy, so the refresh publishes again", () => {
    expect(gate500mReading(KEPT_3_DEC, PAGE_10_DEC)).toEqual({ ok: true });
  });

  it("still holds the reading when the counted row goes, when both go, or when the rows were two recordings", () => {
    const [feat, dash] = KEPT_3_DEC.songs;
    const lost = (title: string, streams: number) => `"${title}" (${streams.toLocaleString("en-US")}) is no longer on the page`;
    // The higher row is the one the board counts: losing it is a lost song.
    expect(gate500mReading(KEPT_3_DEC, { updated: "2026-12-10", songs: [{ ...dash }] }).reason).toBe(lost(feat.title, feat.streams));
    expect(gate500mReading(KEPT_3_DEC, { updated: "2026-12-10", songs: [] }).reason).toBe(lost(feat.title, feat.streams));
    // One key, but more than 1% apart: two recordings, and the lower one is lost.
    const apart = { updated: "2026-12-03", songs: [feat, { ...dash, streams: 620_000_000 }] };
    expect(gate500mReading(apart, PAGE_10_DEC).reason).toBe(lost(dash.title, 620_000_000));
    // Within 1% but two keys: a "(with …)" billing is part of the version.
    const calmKept = {
      updated: "2026-12-03",
      songs: [
        { id: "CalmDownSelenaGomez000", title: "Calm Down (with Selena Gomez)", streams: 2_000_000_000 },
        { id: "CalmDownOriginal000000", title: "Calm Down", streams: 1_990_000_000 },
      ],
    };
    const calmPage = { updated: "2026-12-10", songs: [{ id: "CalmDownSelenaGomez000", title: "Calm Down (with Selena Gomez)", streams: 2_001_000_000 }] };
    expect(gate500mReading(calmKept, calmPage).reason).toBe(lost("Calm Down", 1_990_000_000));
  });

  it("still checks the counted row itself: a fall holds the reading", () => {
    const [feat] = KEPT_3_DEC.songs;
    const fell = { updated: "2026-12-10", songs: [{ ...feat, streams: 633_000_000 }] };
    expect(gate500mReading(KEPT_3_DEC, fell).reason).toBe(`"${feat.title}" fell from 633,464,574 to 633,000,000`);
  });
});
