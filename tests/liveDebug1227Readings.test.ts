import { describe, it, expect } from "vitest";
import { readFileSync } from "node:fs";
import {
  statBoxes,
  rankOf,
  STREAMS_200M_READ_ON,
  LISTENERS_PEAKS_READ_ON,
  ALBUM_PEAKS_READ_ON,
  BURNA_YT_AUDIENCE_WORDS,
  BURNA_YT_AUDIENCE_SET_ON,
} from "../app/data/africasBiggest";
import { GET } from "../app/api/v1/africas-biggest/route";
import type { AfricasBiggestData } from "../app/lib/boardFeeds/africasBiggest";
import { spotifyFollowersRead, SPOTIFY_FOLLOWERS_READ_ON } from "../app/data/spotify";

// 27 Dec 2026: five Africa's Biggest boards re-read, each the way its last
// reading was made (docs/sourcing/BOARD-READINGS-2026-12-27.md). The daily
// artists chart's pins are in tests/spotifyTopArtistsDays.test.ts.
const DOC = readFileSync("docs/sourcing/BOARD-READINGS-2026-12-27.md", "utf8").replace(/\*\*/g, "").replace(/\s+/g, " ");
const fmt = (n: number) => n.toLocaleString("en-US");

describe("Africa's Biggest: the boards re-read on 27 Dec 2026", () => {
  it("dates each board to the day it was read", () => {
    expect([LISTENERS_PEAKS_READ_ON, STREAMS_200M_READ_ON, ALBUM_PEAKS_READ_ON, SPOTIFY_FOLLOWERS_READ_ON]).toEqual([
      "2026-12-27",
      "2026-12-27",
      "2026-12-27",
      "2026-12-27",
    ]);
  });

  it("listener peaks: the same four, to the digit", () => {
    for (const s of ["Burna Boy 60,131,126", "Tyla 46,584,665", "Tems 45,584,120", "Rema 40,010,586"]) expect(DOC, s).toContain(s);
  });

  it("200M songs: every count stood, Burna Boy is eleven deep past 300M, the quoted songs read 214M and 215M", () => {
    const b = statBoxes.find((x) => x.id === "most-200m-stream-songs")!;
    expect(b.entries!.map((e) => [e.name, e.value])).toEqual([["Burna Boy", "15"], ["Tems", "8"], ["Rema", "8"], ["Tyla", "6"], ["CKay & Seether", "4"]]);
    expect(b.entries!.map((_, i, es) => rankOf(es, i))).toEqual([1, 2, 2, 4, 5]);
    for (const s of [
      "| Burna Boy | 2026/12/26 | 15 | 15 | 11 | 9 |",
      "| Tems | 2026/12/26 | 8 | 8 | 6 | 6 |",
      "| Rema | 2026/12/26 | 8 | 8 | 3 | 3 |",
      "| Tyla | 2026/12/25 | 6 | 6 | 6 | 6 |",
      "| CKay | 2026/12/25 | 4 | 4 | 3 | 3 |",
      "| Seether | 2026/12/26 | 4 | 4 | 2 | 2 |",
      "213,523,940, so 214M",
      "214,644,677, so 215M",
    ])
      expect(DOC, s).toContain(s);
    expect(b.note).toContain("and is now eleven deep in it:");
    expect(b.note).toContain("and “City Boys” and “Gbona” have crossed since.");
    expect(b.note).toContain("The next-deepest are Tyla and Tems, with six each.");
    expect(b.source).toContain("“love nwantiti” (214M)");
    expect(b.source).toContain("“Careless Whisper” (215M)");
    expect(b.source).toContain("read 27 December 2026");
  });

  it("followers: every row is the 27 Dec doc's count, highest first", () => {
    expect(spotifyFollowersRead).toHaveLength(23);
    for (const r of spotifyFollowersRead) expect(DOC, r.name).toContain(`| ${r.name} | ${fmt(r.followers)} |`);
    const counts = spotifyFollowersRead.map((r) => r.followers);
    expect(counts).toEqual([...counts].sort((a, b) => b - a));
    const order = spotifyFollowersRead.map((r) => r.name);
    expect(order.indexOf("Seyi Vibez")).toBe(order.indexOf("Ruger") - 1);
  });

  it("negative control: the 20 Nov rows and the 20 Nov 200M line are not what the page holds", () => {
    const burna = spotifyFollowersRead.find((r) => r.name === "Burna Boy")!;
    expect(burna.followers).not.toBe(18_581_418);
    expect(DOC).toContain(`| Burna Boy | ${fmt(burna.followers)} | 18,581,418 |`);
    const b = statBoxes.find((x) => x.id === "most-200m-stream-songs")!;
    expect(b.note).not.toContain("nine deep in it");
    expect(b.source).not.toContain("(211M)");
  });
});

describe("the YouTube board on 27 Dec 2026: today's audiences, Burna Boy's reported peak in the note", () => {
  it("notes the 929M peak from the data, with the press that reported it", async () => {
    const body = (await GET().json()) as { data: AfricasBiggestData };
    const b = body.data.groups.flatMap((g) => g.boards).find((x) => x.id === "youtube-music-audience")!;
    expect(b.note).toBe(
      "Today’s figure, not a peak: the audience rises and falls with each release. " +
        "Burna Boy’s peak was 929 million, in August 2026, as HypeTribe and tooXclusive reported.",
    );
    expect(b.note).toContain(`peak was ${BURNA_YT_AUDIENCE_WORDS}, in`);
    expect(BURNA_YT_AUDIENCE_SET_ON.slice(0, 7)).toBe("2026-08");
    expect(b.rows[0]).toMatchObject({ name: "Burna Boy", value: "582M" });
    for (const s of [
      "https://hypetribeng.com/burna-boy-929-million-youtube-music-dai-dai-billion-streams/",
      "https://tooxclusive.com/news/burna-boy-900m-monthly-audience-youtube-music/",
    ])
      expect(DOC, s).toContain(s);
    // Negative control: no peak the press did not report, and no tracker as a source.
    for (const s of ["654", "602", "471", "Tyla", "MOLIY", "Rema", "chart-tracking"]) expect(b.note, s).not.toContain(s);
  });
});
