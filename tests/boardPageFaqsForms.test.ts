import { describe, it, expect } from "vitest";
import { AFROBEATS_LAST_CHART_SWEEP } from "../app/data/afrobeats";
import { liveBoardFromSnapshot, type LiveBoard } from "../app/data/liveBoards";
import { boardPageFaqs, chartsPageFaqs, liveCountryInSentence, livePageFaqs } from "../app/lib/boardFeeds/pageFaqs";
import { boardArtists, longDay, type BoardArtist } from "../app/lib/boardFeeds/shared";
import type { HubRow } from "../app/lib/hubTable";

/**
 * The questions on the Board, the charts pages and the live pages, in every
 * wording their builders have (lib/boardFeeds/pageFaqs): ties, one of a thing,
 * none of it, and more than fit. Most of these no artist needs today, and one
 * may tomorrow, so they are held on artists made up for it. The real pages,
 * with every figure counted again, are in tests/boardPageFaqs.test.ts.
 *
 * The made-up artist has the longest name on record and is from nowhere in
 * particular: no wording may expect a home country.
 */

const NAME = "ODUMODUBLVCK";

// ── The Board ───────────────────────────────────────────────────────────────

const [aRow] = boardArtists.map(
  (a): HubRow => ({ slug: a.slug, name: a.name, flag: "", href: "", hook: "", his: false, certs: 0, countries: 0, topCert: null, chartEntries: 0, no1s: 0, live: 0, mostInOneCountry: 0 }),
);
/** A Board of made-up artists, "Artist 1" on, with these figures. */
const boardOf = (rows: readonly Partial<HubRow>[]): HubRow[] => rows.map((r, i) => ({ ...aRow, slug: `artist-${i + 1}`, name: `Artist ${i + 1}`, ...r }));
const asked = (rows: HubRow[], withoutBillboard = rows) => {
  const faqs = boardPageFaqs({ all: rows, withoutBillboard });
  return (q: RegExp) => faqs.find((f) => q.test(f.q))!.a;
};
const upToCadence = (words: string) => words.split(" Each title counts once")[0].split(" Registers read ")[0].split(" A No. 1 counts")[0];
const certs = (...figures: number[]) => upToCadence(asked(boardOf(figures.map((n) => ({ certs: n, countries: 2 }))))(/most certified/).all);

describe("the Board's answers, in every form", () => {
  it.each([5, 12, 31])("counts its artists, however many they are: %i", (size) => {
    const words = asked(boardOf(Array.from({ length: size }, (_, i) => ({ certs: 100 - i, countries: 60 - i, no1s: 40 - i }))));
    for (const q of [/most certified/, /most countries/, /most No\. 1s/]) expect(words(q).all).toContain(` of the ${size} artists on `);
    expect(words(/most certified/).all).toContain(
      `Artist 1, with 100 certifications across 60 countries, of the ${size} artists on FaveIQ's Afrobeats Board. Next are Artist 2 (99), Artist 3 (98), Artist 4 (97) and Artist 5 (96). Each title counts once per country at its current level. Registers read `,
    );
  });

  it("names everyone level at the top, and nobody as first alone", () => {
    expect(certs(9, 9, 4)).toBe("Artist 1 and Artist 2, with 9 certifications each, of the 3 artists on FaveIQ's Afrobeats Board. Next is Artist 3 (4).");
    const rows = boardOf([{ certs: 9, countries: 7, no1s: 3 }, { certs: 8, countries: 7, no1s: 3 }, { certs: 7, countries: 7, no1s: 1 }]);
    expect(upToCadence(asked(rows)(/most countries/).all)).toBe("Artist 1, Artist 2 and Artist 3, each certified in 7 countries, of the 3 artists on the Afrobeats Board.");
    expect(upToCadence(asked(rows)(/most No\. 1s/).all)).toBe("Artist 1 and Artist 2, with 3 No. 1s each on official charts, of the 3 artists on the Afrobeats Board. Next is Artist 3 (1).");
  });

  it("never cuts a tie among those who come next: up to two more are named, and a longer one is left out whole", () => {
    expect(certs(20, 9, 8, 7, 6, 6, 6, 1)).toContain(" Next are Artist 2 (9), Artist 3 (8), Artist 4 (7), Artist 5 (6), Artist 6 (6) and Artist 7 (6).");
    expect(certs(20, 9, 8, 7, 6, 6, 6, 6, 1)).toContain(" Next are Artist 2 (9), Artist 3 (8) and Artist 4 (7).");
    expect(certs(20, 6, 6, 6, 6, 6, 6, 6)).toBe("Artist 1, with 20 certifications across 2 countries, of the 8 artists on FaveIQ's Afrobeats Board.");
  });

  it("leaves out who has none, and says one of a thing as one", () => {
    expect(certs(5, 0, 0)).toBe("Artist 1, with 5 certifications across 2 countries, of the 3 artists on FaveIQ's Afrobeats Board.");
    const one = asked(boardOf([{ certs: 1, countries: 1, no1s: 1 }, {}]));
    expect(upToCadence(one(/most certified/).all)).toBe("Artist 1, with 1 certification across 1 country, of the 2 artists on FaveIQ's Afrobeats Board.");
    expect(upToCadence(one(/most countries/).all)).toBe("Artist 1, certified in 1 country, of the 2 artists on the Afrobeats Board.");
    expect(upToCadence(one(/most No\. 1s/).all)).toBe("Artist 1, with 1 No. 1 on official charts, of the 2 artists on the Afrobeats Board.");
  });

  it("counts No. 1s again with Billboard off, and doesn't answer when nobody is left with one", () => {
    const rows = boardOf([{ certs: 3, countries: 2, no1s: 5 }, { certs: 2, countries: 1, no1s: 4 }]);
    const without = (...no1s: number[]) => asked(rows, rows.map((r, i) => ({ ...r, no1s: no1s[i] })))(/most No\. 1s/);
    expect(upToCadence(without(3, 4).withoutBillboard)).toBe("Artist 2, with 4 No. 1s on official charts, of the 2 artists on the Afrobeats Board. Next is Artist 1 (3).");
    expect(without(3, 4).all).toMatch(/^Artist 1, with 5 No\. 1s /);
    expect(without(0, 0).withoutBillboard).toBe("");
  });
});

// ── The charts pages ────────────────────────────────────────────────────────

type Rows = Readonly<Record<string, Readonly<Record<string, number>>>>;
/** A made-up artist with these chart rows: song (or "Album: …") by country. */
const artistWith = (rows: Rows, name = NAME): BoardArtist => ({
  ...boardArtists.find((a) => a.slug === "olamide")!,
  slug: "nobody",
  name,
  country: "Nowhere",
  releases: [],
  charts: Object.entries(rows).map(([title, peaks]) => ({
    title: title.replace(/^Album: /, ""),
    kind: title.startsWith("Album: ") ? "Albums" : "Singles",
    entries: Object.entries(peaks).map(([c, peak]) => ({ c, peak })),
  })),
});
const REREAD = ` The Afrobeats Board's charts were last re-read in its chart sweep of ${longDay(AFROBEATS_LAST_CHART_SWEEP)}.`;
const highest = (rows: Rows, name = NAME) => {
  const { all, withoutBillboard } = chartsPageFaqs(artistWith(rows, name)).find((f) => /highest chart position/.test(f.q))!.a;
  for (const words of [all, withoutBillboard]) expect(words === "" || words.endsWith(REREAD), words).toBe(true);
  return { all: all.replace(REREAD, ""), withoutBillboard: withoutBillboard.replace(REREAD, "") };
};

describe("the highest chart position, in every form", () => {
  it("one release, once, on one chart", () => {
    expect(chartsPageFaqs(artistWith({ Aloud: { GH: 12 } })).map((f) => f.q)).toEqual([`What is ${NAME}'s highest chart position?`]);
    const { all, withoutBillboard } = highest({ Aloud: { UK: 12 } });
    expect(all).toBe(`${NAME}'s highest official chart position is No. 12, reached once on a national chart, in the United Kingdom. The release that did it is “Aloud”.`);
    expect(withoutBillboard).toBe(all);
    // A name that ends in s.
    expect(highest({ Aloud: { UK: 12 } }, "Tems").all).toMatch(/^Tems' highest official chart position is No\. 12, /);
  });

  it("one country, both or all; several countries, the most first, then the two people ask about, then by name", () => {
    expect(highest({ A: { NG: 3 }, B: { NG: 3 } }).all).toBe(`${NAME}'s highest official chart position is No. 3, reached twice on national charts, both in Nigeria. 2 releases have done it: “A” and “B”.`);
    expect(highest({ A: { NG: 3 }, B: { NG: 3 }, C: { NG: 3 } }).all).toContain(" reached 3 times on national charts, all in Nigeria. 3 releases have done it: “A”, “B” and “C”.");
    expect(highest({ A: { FR: 1, ZA: 1, UK: 1, NL: 1 }, B: { NL: 1 }, C: { ZA: 2, NG: 2 } }).all).toContain(
      " reached 5 times on national charts: in the Netherlands (2), the United Kingdom, France and South Africa. ",
    );
  });

  it("names six countries, and counts the rest of a longer list", () => {
    expect(highest({ A: { NG: 1, FR: 1, UK: 1, ZA: 1, NL: 1, IE: 1 } }).all).toContain(" 6 times on national charts: in the United Kingdom, France, Ireland, the Netherlands, Nigeria and South Africa. ");
    expect(highest({ A: { NG: 1, FR: 1, UK: 1, ZA: 1, NL: 1, IE: 1, BE: 1 } }).all).toContain(" 7 times on national charts: in the United Kingdom, Belgium, France, Ireland, the Netherlands and 2 more countries. ");
  });

  it("counts Billboard's two world charts apart from the countries, and takes them down with the switch", () => {
    const both = highest({ A: { NG: 1, GLB: 1, GLBX: 1 } });
    expect(both.all).toContain(" reached once on a national chart, in Nigeria, and once on each of Billboard's global charts. ");
    expect(both.withoutBillboard).toContain(" reached once on a national chart, in Nigeria. ");
    expect(highest({ A: { NG: 1, GLB: 1 } }).all).toContain(", and once on Billboard's Global 200. ");
    expect(highest({ A: { NG: 1, GLBX: 1 } }).all).toContain(", and once on Billboard's Global 200 Excl. US. ");
    expect(highest({ A: { NG: 1, GLB: 1, GLBX: 1 }, B: { GLB: 1 } }).all).toContain(", and twice on Billboard's Global 200 and once on its Global 200 Excl. US. ");
    // Reached on no national chart at all.
    expect(highest({ A: { NG: 4, GLBX: 2 } }).all).toBe(
      `${NAME}'s highest official chart position is No. 2, reached once on Billboard's Global 200 Excl. US. The release that did it is “A”, which is also the one on the most official charts (2).`,
    );
    // A lower position leads once Billboard's rows are down.
    expect(highest({ A: { NG: 4, GLBX: 2 } }).withoutBillboard).toBe(`${NAME}'s highest official chart position is No. 4, reached once on a national chart, in Nigeria. The release that did it is “A”.`);
  });

  it("isn't answered with Billboard off when no other row is left", () => {
    expect(highest({ A: { US: 40, GLB: 90 } })).toEqual({
      all: `${NAME}'s highest official chart position is No. 40, reached once on a national chart, in the United States. The release that did it is “A”, which is also the one on the most official charts (2).`,
      withoutBillboard: "",
    });
    expect(chartsPageFaqs(artistWith({}))).toEqual([]);
  });

  it("names three releases of a longer list, those that reached it most often first", () => {
    expect(highest({ A: { NG: 1 }, B: { NG: 1 }, C: { NG: 1, GH: 1 }, D: { NG: 1 } }).all).toContain(" 4 releases have done it, among them “C”, “A” and “B”. ");
  });

  it("names the releases on the most charts while three or fewer are level, and none where nothing travelled", () => {
    const level = (n: number) => highest({ Top: { NG: 1 }, ...Object.fromEntries(Array.from({ length: n }, (_, i) => [`W${i + 1}`, { NG: 5, UK: 9 }])) }).all;
    expect(level(1)).toContain(" The release on the most official charts is “W1”, on 2.");
    expect(level(3)).toContain(" The releases on the most official charts are “W1”, “W2” and “W3”, on 2 each.");
    expect(level(4)).not.toContain("on the most official charts");
    expect(highest({ A: { NG: 1 }, B: { UK: 7 } }).all).not.toContain("on the most official charts");
    // The one release did both: said once.
    expect(highest({ A: { NG: 1, UK: 7 }, B: { UK: 7 } }).all).toContain(" The release that did it is “A”, which is also the one on the most official charts (2).");
    // It did, and another is level with it on charts: both sentences.
    expect(highest({ A: { NG: 1, UK: 7 }, B: { NG: 2, UK: 7 } }).all).toContain(" The release that did it is “A”. The releases on the most official charts are “A” and “B”, on 2 each.");
  });

  it("tells an album from the song that shares its title", () => {
    expect(highest({ Playboy: { NG: 1, UK: 9 }, "Album: Playboy": { NG: 1 }, Other: { NG: 1 } }).all).toContain(
      " 3 releases have done it: “Playboy” (the song), “Playboy” (the album) and “Other”. The release on the most official charts is “Playboy” (the song), on 2.",
    );
  });
});

const billboard = (rows: Rows) => chartsPageFaqs(artistWith(rows)).find((f) => /Billboard/.test(f.q));

describe("the Billboard chart history, in every form", () => {
  it("is asked only of an artist with a United States row, and never with Billboard off", () => {
    expect(billboard({ A: { NG: 1, GLB: 5, GLBX: 5 } })).toBeUndefined();
    const { q, a } = billboard({ A: { NG: 1, US: 71 } })!;
    expect(q).toBe(`What is ${NAME}'s Billboard chart history?`);
    expect(a).toEqual({ all: `${NAME} has had 1 song on the Billboard Hot 100, by the Afrobeats Board's count. The song is “A” (No. 71). That is the highest position it reached.`, withoutBillboard: "" });
  });

  it("keeps songs and albums apart, the highest first", () => {
    expect(billboard({ A: { US: 71 }, "Album: B": { US: 40 }, "Album: C": { US: 9 }, D: { US: 2 } })!.a.all).toBe(
      `${NAME} has had 2 songs on the Billboard Hot 100 and 2 albums on the Billboard 200, by the Afrobeats Board's count. The songs are “D” (No. 2) and “A” (No. 71). ` +
        `The albums are “C” (No. 9) and “B” (No. 40). Each number is the highest position reached.`,
    );
    expect(billboard({ "Album: B": { US: 40 } })!.a.all).toMatch(/ has had 1 album on the Billboard 200, by .* The album is “B” \(No\. 40\)\. That is the highest position it reached\.$/);
  });

  it("speaks of each number only where there is more than one", () => {
    const end = (rows: Rows) => billboard(rows)!.a.all.split(/(?<=[.)]\.|US\.) /).at(-1);
    expect(end({ A: { US: 71 } })).toBe("That is the highest position it reached.");
    expect(end({ A: { US: 71, GLB: 90 } })).toBe("Each number is the highest position reached.");
    expect(end({ A: { US: 71 }, B: { GLBX: 90 } })).toBe("Each number is the highest position reached.");
    expect(end({ A: { US: 71 }, "Album: B": { US: 40 } })).toBe("Each number is the highest position reached.");
  });

  it("names ten of a longer list and counts the rest, and never half of a tie", () => {
    const songs = (peaks: number[]) => billboard(Object.fromEntries(peaks.map((US, i) => [`S${i + 1}`, { US }])))!.a.all;
    const eleven = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11];
    expect(songs(eleven)).toContain("“S10” (No. 10) and 1 more. Each number");
    expect(songs([1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 10, 12, 13])).toContain("“S10” (No. 10), “S11” (No. 10) and 2 more. Each number");
    expect(songs(eleven.slice(0, 10))).toContain("“S9” (No. 9) and “S10” (No. 10). Each number");
  });

  it("gives the highest on the two world charts once where one title leads both, and names ties", () => {
    const world = (rows: Rows) => / On Billboard's .+?\.(?= Each number)/.exec(billboard({ Song: { US: 50 }, ...rows })!.a.all)?.[0];
    expect(world({})).toBeUndefined();
    expect(world({ A: { GLB: 6, GLBX: 6 }, B: { GLB: 9 } })).toBe(" On Billboard's global charts the highest is “A”: No. 6 on both the Global 200 and the Global 200 Excl. US.");
    expect(world({ A: { GLB: 3, GLBX: 1 } })).toBe(" On Billboard's global charts the highest is “A”: No. 3 on the Global 200 and No. 1 on the Global 200 Excl. US.");
    expect(world({ A: { GLB: 2 }, B: { GLBX: 8 } })).toBe(" On Billboard's Global 200 the highest is “A” (No. 2), and on its Global 200 Excl. US the highest is “B” (No. 8).");
    expect(world({ A: { GLB: 2 }, B: { GLB: 2 } })).toBe(" On Billboard's Global 200 the highest are “A” and “B” (No. 2).");
    expect(world({ A: { GLBX: 8 } })).toBe(" On Billboard's Global 200 Excl. US the highest is “A” (No. 8).");
  });
});

// ── The live pages ──────────────────────────────────────────────────────────

const DAY = "2026-11-30";
/** A snapshot of these placements: "song:Title" or "album:Title", each a list
 *  of [platform, country code, country, position]. */
type Placed = readonly [platform: string, code: string, name: string, position: number];
const snapshot = (rows: Readonly<Record<string, readonly Placed[]>>): LiveBoard =>
  liveBoardFromSnapshot(
    "nobody",
    Object.entries(rows).map(([key, placed]) => ({
      title: key.slice(key.indexOf(":") + 1),
      kind: key.startsWith("album:") ? ("album" as const) : ("song" as const),
      platforms: [...new Set(placed.map(([p]) => p))].map((platform) => {
        const entries = placed.filter(([p]) => p === platform).map(([, country, name, position]) => ({ country, name, position }));
        return { platform, numberOnes: entries.filter((e) => e.position === 1).length, entries };
      }),
    })),
    DAY,
    `${DAY}T06:00Z`,
  );
const liveFaqs = (rows: Readonly<Record<string, readonly Placed[]>>) => livePageFaqs({ slug: "nobody", name: NAME }, snapshot(rows));
const placements = (rows: Readonly<Record<string, readonly Placed[]>>) => liveFaqs(rows)[0].a;
const biggest = (rows: Readonly<Record<string, readonly Placed[]>>) => liveFaqs(rows).find((f) => /biggest song/.test(f.q))?.a;
const on = `on 30 November 2026`;

describe("the live placements, in every form", () => {
  it("nothing is asked of a snapshot with no placement", () => {
    expect(liveFaqs({})).toEqual([]);
  });

  it("one placement is told whole: the title, the position, the chart", () => {
    expect(liveFaqs({ "song:A": [["Apple Music", "GB", "United Kingdom", 44]] })).toEqual([
      {
        q: `How many live chart placements does ${NAME} have?`,
        a: `On 30 November 2026 ${NAME} had 1 placement on a platform chart: “A” was at No. 44 on Apple Music in the United Kingdom. That is the service's own country chart, not an official national chart.`,
      },
    ]);
    expect(placements({ "album:B": [["Spotify Albums", "GM", "Gambia", 3]] })).toContain(": “B” was at No. 3 on Spotify in the Gambia. ");
    expect(placements({ "song:A": [["Shazam", "WW", "Worldwide", 80]] })).toContain(": “A” was at No. 80 on Shazam worldwide. That is the service's own worldwide chart, not an official national chart.");
  });

  it("counts songs and albums, and says how many were at No. 1", () => {
    const at = (position: number): Placed => ["Apple Music", "GH", "Ghana", position];
    expect(placements({ "song:A": [at(1)], "album:B": [at(9)] })).toBe(
      `On 30 November 2026 ${NAME} had 2 placements on platform charts in 1 country, from 1 song and 1 album. One was at No. 1. Both were on Apple Music. These are the services' own country charts, not official national charts.`,
    );
    expect(placements({ "song:A": [at(1)], "song:C": [at(1)], "album:B": [at(9)] })).toContain(", from 2 songs and 1 album. 2 were at No. 1. All were on Apple Music. ");
    expect(placements({ "song:A": [at(1)], "song:C": [at(1)] })).toContain(", from 2 songs. Both were at No. 1. Both were on Apple Music. ");
    expect(placements({ "song:A": [at(5)], "song:C": [at(6)] })).toContain(", from 2 songs. Neither was at No. 1. Both were on Apple Music. ");
    expect(placements({ "song:A": [at(5)], "song:C": [at(6)], "album:B": [at(9)], "album:D": [at(10)] })).toContain(", from 4 songs and albums. None was at No. 1. ");
    expect(placements({ "album:B": [at(9), ["iTunes", "GH", "Ghana", 7]] })).toContain(", from 1 album. ");
  });

  it("a worldwide chart is in no country", () => {
    expect(placements({ "song:A": [["Shazam", "WW", "Worldwide", 80], ["Shazam", "FR", "France", 8]] })).toBe(
      `On 30 November 2026 ${NAME} had 2 placements on platform charts in 1 country and worldwide, from 1 song. Neither was at No. 1. Both were on Shazam. These are the services' own country and worldwide charts, not official national charts.`,
    );
    expect(placements({ "song:A": [["Shazam", "WW", "Worldwide", 80], ["YouTube", "WW", "Worldwide", 8]] })).toContain(
      " had 2 placements on platform charts worldwide, from 1 song. Neither was at No. 1. They were on Shazam (1) and YouTube (1). These are the services' own worldwide charts, ",
    );
  });

  it("names the services with the most: two, or all that are level with the second up to four, or the first alone", () => {
    const per = (counts: Readonly<Record<string, number>>) =>
      placements({ "song:A": Object.entries(counts).flatMap(([platform, n]) => Array.from({ length: n }, (_, i): Placed => [platform, `X${i}`, `Country ${i}`, 20 + i])) });
    expect(per({ Shazam: 2, "Apple Music": 5 })).toContain(" They were on Apple Music (5) and Shazam (2). ");
    expect(per({ Shazam: 2, "Apple Music": 5, Deezer: 1 })).toContain(" The most were on Apple Music (5) and Shazam (2). ");
    expect(per({ Shazam: 2, "Apple Music": 5, Deezer: 2, iTunes: 2 })).toContain(" The most were on Apple Music (5), Deezer (2), iTunes (2) and Shazam (2). ");
    expect(per({ Shazam: 2, "Apple Music": 5, Deezer: 2, iTunes: 2, YouTube: 2 })).toContain(" The most were on Apple Music (5). ");
  });

  it("Spotify's songs and its albums are one service", () => {
    // Apart, iTunes would be second here with 5; Spotify has 6.
    const words = placements({
      "song:A": [...Array.from({ length: 7 }, (_, i): Placed => ["Apple Music", `X${i}`, `Country ${i}`, 20]), ...Array.from({ length: 5 }, (_, i): Placed => ["iTunes", `X${i}`, `Country ${i}`, 20]), ...Array.from({ length: 3 }, (_, i): Placed => ["Spotify", `X${i}`, `Country ${i}`, 20])],
      "album:B": Array.from({ length: 3 }, (_, i): Placed => ["Spotify Albums", `X${i}`, `Country ${i}`, 20]),
    });
    expect(words).toContain(" The most were on Apple Music (7) and Spotify (6). ");
  });
});

describe("the biggest song on the live charts, in every form", () => {
  const am = (code: string, name: string, position: number): Placed => ["Apple Music", code, name, position];

  it("isn't asked of an album, of a song on one chart, or where more than three are level", () => {
    expect(biggest({ "album:B": [am("GH", "Ghana", 1), am("NG", "Nigeria", 1)] })).toBeUndefined();
    expect(biggest({ "song:A": [am("GH", "Ghana", 1)], "song:C": [am("NG", "Nigeria", 1)] })).toBeUndefined();
    const level = (n: number) => biggest(Object.fromEntries(Array.from({ length: n }, (_, i) => [`song:S${i + 1}`, [am("GH", "Ghana", 5 + i), am("NG", "Nigeria", 9)]])));
    expect(level(2)).toBe(`“S1” and “S2”, which were each on 2 platform charts ${on}, more than any other ${NAME} song.`);
    expect(level(3)).toBe(`“S1”, “S2” and “S3”, which were each on 2 platform charts ${on}, more than any other ${NAME} song.`);
    expect(level(4)).toBeUndefined();
  });

  it("says where its best position was: one chart, two, or how many of them", () => {
    const with2 = (...placed: Placed[]) => biggest({ "song:A": placed, "song:B": [am("GH", "Ghana", 40)] });
    expect(with2(am("UG", "Uganda", 2), am("KE", "Kenya", 9))).toBe(`“A”, which was on 2 platform charts ${on}, more than any other ${NAME} song. Its best position was No. 2, on Apple Music in Uganda.`);
    expect(with2(am("BJ", "Benin", 2), am("KE", "Kenya", 2))).toContain(" Its best position was No. 2, on Apple Music in Benin and Kenya.");
    expect(with2(am("GB", "United Kingdom", 2), ["YouTube", "UK", "United Kingdom", 2])).toContain(" Its best position was No. 2, on Apple Music and YouTube in the United Kingdom.");
    expect(with2(["Shazam", "WW", "Worldwide", 2], ["Spotify", "WW", "Worldwide", 2])).toContain(" Its best position was No. 2, on Shazam and Spotify worldwide.");
    expect(with2(am("GB", "United Kingdom", 2), ["YouTube", "KE", "Kenya", 2])).toContain(" Its best position was No. 2, on Apple Music in the United Kingdom and on YouTube in Kenya.");
    expect(with2(["Shazam", "WW", "Worldwide", 2], ["Shazam", "BS", "The Bahamas", 2])).toContain(" Its best position was No. 2, on Shazam worldwide and on Shazam in the Bahamas.");
    expect(with2(am("BJ", "Benin", 1), am("KE", "Kenya", 1), am("GH", "Ghana", 1), am("NG", "Nigeria", 7))).toContain("“A”, which was on 4 platform charts ");
    expect(with2(am("BJ", "Benin", 1), am("KE", "Kenya", 1), am("GH", "Ghana", 1), am("NG", "Nigeria", 7))).toContain(" Its best position was No. 1, on 3 of them.");
  });

  it("says so when there is no other song to be bigger than", () => {
    expect(biggest({ "song:A": [am("UG", "Uganda", 2), am("KE", "Kenya", 9)], "album:B": [am("GH", "Ghana", 1)] })).toMatch(
      new RegExp(`^“A”, which was on 2 platform charts ${on}, the only ${NAME} song on any\\. Its best position was `),
    );
  });

  it("two versions under one title are one song, as on the page", () => {
    const board = snapshot({ "song:A": [am("UG", "Uganda", 12)], "song:B": [am("GH", "Ghana", 3), am("NG", "Nigeria", 3)] });
    board.releases.push({ ...board.releases[0], platforms: [{ platform: "Shazam", numberOnes: 0, entries: [{ country: "KE", name: "Kenya", position: 5 }, { country: "TZ", name: "Tanzania", position: 8 }] }] });
    expect(livePageFaqs({ slug: "nobody", name: NAME }, board).at(-1)!.a).toBe(`“A”, which was on 3 platform charts ${on}, more than any other ${NAME} song. Its best position was No. 5, on Shazam in Kenya.`);
  });

  it("spells Burna Boy's titles as this site does, and everyone else's as the platforms do", () => {
    const rows = { "song:wgft": [am("UG", "Uganda", 2), am("KE", "Kenya", 9)] };
    expect(livePageFaqs({ slug: "burna-boy", name: "Burna Boy" }, snapshot(rows)).at(-1)!.a).toMatch(/^“WGFT”, /);
    expect(biggest(rows)).toMatch(/^“wgft”, /);
  });
});

it("a country's name in a sentence takes its article", () => {
  for (const [name, said] of [
    ["United Kingdom", "the United Kingdom"],
    ["Netherlands", "the Netherlands"],
    ["Gambia", "the Gambia"],
    ["The Bahamas", "the Bahamas"],
    ["Cayman Islands", "the Cayman Islands"],
    ["Dominican Republic", "the Dominican Republic"],
    ["Dem. Rep. of the Congo", "the Dem. Rep. of the Congo"],
    ["Dominica", "Dominica"],
    ["Ghana", "Ghana"],
    ["Côte d'Ivoire", "Côte d'Ivoire"],
  ])
    expect(liveCountryInSentence(name)).toBe(said);
});
