import { describe, it, expect } from "vitest";
import type { AfroArtist, AfroCert } from "../app/data/afrobeats";
import type { LiveBoard } from "../app/data/liveBoards";
import type { CareerBodies } from "../app/lib/boardFeeds/career";
import { careerSnippets } from "../app/lib/boardFeeds/careerSnippets";
import { boardArtists } from "../app/lib/boardFeeds/shared";
import { artistDescription, boardDescription, chartsSnippet, liveSnippet, type Snippet } from "../app/lib/boardSnippets";
import { certCountryCodes, countryCopy, priceCountry } from "../app/lib/certCountry";
import { BROKEN, disagreeing, LEADS_ITSELF, NOT_OURS, NOUGHT, plain } from "./fixtures/searchWords";

/**
 * The wordings behind every title and description of the Board, run on figures
 * made up here: one of a thing, none of it, a great many, and a song title far
 * too long, for every artist's name. tests/boardWords.test.ts holds the real
 * pages; this holds the ones that aren't there yet, so an artist's first
 * festival or a snapshot that doubles overnight can't print a broken line.
 */

const TODAY = "2026-12-22";
const LONG = "A Song Title That Runs On and On and On Until Nothing Else Fits Beside It";

/** What every line has to be, whatever it counts. */
function sound({ title, description }: Snippet, name: string) {
  expect(title.length, title).toBeLessThanOrEqual(60);
  expect(description.length, description).toBeLessThanOrEqual(155);
  expect(description, title).toMatch(/^[A-Z0-9].*[^\s.]\.$/);
  for (const line of [title, description]) {
    expect(line).toContain(name);
    expect(line).not.toContain("“”");
    expect(plain(line)).not.toMatch(BROKEN);
    expect(plain(line)).not.toMatch(NOUGHT);
    expect(plain(line)).not.toMatch(LEADS_ITSELF);
    expect(plain(line)).not.toMatch(NOT_OURS);
    expect(disagreeing(line), line).toEqual([]);
  }
}
/** One wording for every artist on the Board, each held to `sound`, and the
 *  one for Tems, whose name ends in s, to read. */
function forEveryName(build: (a: (typeof boardArtists)[number]) => Snippet): Snippet {
  for (const a of boardArtists) sound(build(a), a.name);
  return build(boardArtists.find((a) => a.slug === "tems")!);
}

const range = (n: number) => Array.from({ length: n }, (_, i) => i);

describe("the certifications page", () => {
  const holding = (a: AfroArtist, certs: AfroCert[], charts: AfroArtist["charts"] = []): AfroArtist => ({ ...a, releases: [{ title: "Song", kind: "Lead singles", certs }], charts });
  const line = (certs: AfroCert[], charts?: AfroArtist["charts"]) =>
    forEveryName((a) => ({ title: a.name, description: artistDescription(holding(a, certs, charts)) })).description;

  it("one certification tops nothing: it is named, with nothing on a chart and with one entry", () => {
    expect(line([{ c: "UK", level: "Silver" }])).toBe("Nigerian artist Tems: 1 certification, Silver in the United Kingdom. Read at source.");
    expect(line([{ c: "US", level: "Diamond", platinums: 15 }], [{ title: "Song", kind: "Singles", entries: [{ c: "NG", peak: 1 }] }])).toBe(
      "Nigerian artist Tems: 1 certification, Diamond (15× Platinum) in the United States, plus 1 official chart entry and 1 No. 1. Read at source.",
    );
  });

  it("a country is named once where every plaque is from it, and a No. 1 count of nought is left out", () => {
    const certs: AfroCert[] = [{ c: "NG", level: "Platinum", x: 2 }, { c: "NG", level: "Gold" }];
    expect(line(certs, [{ title: "Song", kind: "Singles", entries: [{ c: "NG", peak: 4 }] }])).toBe(
      "Nigerian artist Tems: 2 certifications in Nigeria, topped by 2× Platinum, plus 1 official chart entry. Read at source.",
    );
    expect(line(certs, [{ title: "Song", kind: "Singles", entries: [{ c: "NG", peak: 1 }] }])).toContain("plus 1 official chart entry and 1 No. 1.");
  });

  it("the longest award gives up its bracket before the country gives up its name", () => {
    const said = line([{ c: "US", level: "Diamond", platinums: 15 }, { c: "NG", level: "Gold" }], [{ title: "Song", kind: "Singles", entries: range(180).map(() => ({ c: "UK", peak: 1 })) }]);
    expect(said).toBe("Nigerian artist Tems: 2 certifications in 2 countries, topped by Diamond in the US, plus 180 official chart entries and 180 No. 1s. Read at source.");
  });
});

describe("the charts page", () => {
  const charting = (a: AfroArtist, charts: AfroArtist["charts"]): AfroArtist => ({ ...a, charts });
  const words = (charts: AfroArtist["charts"], kept: AfroArtist["charts"] = charts) => forEveryName((a) => chartsSnippet(charting(a, charts), charting(a, kept)));

  it("one entry: one song, its country by name", () => {
    expect(words([{ title: "Song", kind: "Singles", entries: [{ c: "NG", peak: 1 }] }])).toEqual({
      title: "Tems Chart Positions & History — 1 No. 1, Every Peak",
      description: "Tems' official chart positions, every song: 1 entry in Nigeria and 1 No. 1.",
    });
    expect(words([{ title: "Album", kind: "Albums", entries: [{ c: "UK", peak: 12 }] }])).toEqual({
      title: "Tems Chart Positions & History — Every Official Peak",
      description: "Tems' official chart positions, every album: 1 entry in the United Kingdom.",
    });
  });

  it("a global chart is counted as an entry and never as a country", () => {
    const { description } = words([{ title: "Song", kind: "Singles", entries: [{ c: "GLB", peak: 9 }, { c: "UK", peak: 7 }, { c: "NG", peak: 1 }] }]);
    expect(description).toBe("Tems' official chart positions, every song: 3 entries, 2 countries and 1 No. 1. Best song in the UK: No. 7, “Song”.");
    expect(words([{ title: "Song", kind: "Singles", entries: [{ c: "GLB", peak: 9 }] }]).description).toBe("Tems' official chart positions, every song: 1 entry.");
  });

  it("with Billboard's rows down it doesn't say every, and with nothing left it counts nothing", () => {
    const all: AfroArtist["charts"] = [{ title: "Song", kind: "Singles", entries: [{ c: "US", peak: 1 }, { c: "UK", peak: 1 }] }];
    expect(words(all).description).toContain("Best on the Billboard Hot 100: No. 1, “Song”.");
    const without = words(all, [{ ...all[0], entries: [{ c: "UK", peak: 1 }] }]);
    expect(without).toEqual({
      title: "Tems Chart Positions & History — 1 No. 1",
      description: "Tems' official chart positions by song: 1 entry in the United Kingdom and 1 No. 1. Best song in the UK: No. 1, “Song”.",
    });
    expect(words(all, [])).toEqual({ title: "Tems Chart Positions & History", description: "Tems' official chart positions, by song and album." });
  });

  it("the best song in the UK is called a song: an album on the same page can stand higher", () => {
    const charts: AfroArtist["charts"] = [
      { title: "Album", kind: "Albums", entries: [{ c: "UK", peak: 7 }] },
      { title: "Song", kind: "Singles", entries: [{ c: "UK", peak: 45 }, { c: "US", peak: 71 }] },
    ];
    expect(words(charts).description).toBe("Tems' official chart positions, every song and album: 3 entries in 2 countries. Best song in the UK: No. 45, “Song”.");
  });

  it("a great many entries, and a best song too long to name", () => {
    const many = range(40).map((i) => ({ title: i === 0 ? LONG : `Song ${i}`, kind: i % 2 ? ("Albums" as const) : ("Singles" as const), entries: ["UK", "NG", "US", "FR"].map((c) => ({ c, peak: i === 0 ? 1 : 2 })) }));
    const { title, description } = words(many);
    expect(title).toBe("Tems Chart Positions & History — 4 No. 1s, Every Peak");
    expect(description).toBe("Tems' official chart positions, every song and album: 160 entries in 4 countries and 4 No. 1s.");
  });
});

describe("the live charts page", () => {
  type Row = LiveBoard["releases"][number];
  const board = (title: string, countries: string[], platforms: string[], best = 1): LiveBoard =>
    ({
      slug: "x",
      updated: "2026-12-01",
      releases: countries.length ? [{ title, platforms: platforms.map((platform) => ({ platform, entries: countries.map((country) => ({ country, position: best })) })) } as unknown as Row] : [],
      placements: countries.length * platforms.length,
      countries: new Set(countries.filter((c) => c !== "WW")).size,
      platformTotals: platforms.map((platform) => ({ platform, placements: countries.length, numberOnes: 0 })),
    }) as unknown as LiveBoard;
  /** The same day with one placement more, another release's. */
  const beside = (b: LiveBoard, title = "Another"): LiveBoard => ({
    ...b,
    placements: b.placements + 1,
    releases: [...b.releases, { title, platforms: [{ platform: "Shazam", entries: [{ country: "NG", position: 90 }] }] } as unknown as Row],
  });
  const words = (b: LiveBoard) => forEveryName((a) => liveSnippet(a.name, b));

  it("one placement, on one service, in one country", () => {
    expect(words(board("Song", ["NG"], ["Shazam"]))).toEqual({
      title: "Tems Live Charts — Shazam",
      description: "Tems had 1 placement on platform charts in 1 country on 1 December 2026, with “Song”: best No. 1, on 1 chart. Every position, by service and country.",
    });
  });

  it("a release leads only where there is another, and a title track's song and album are one name", () => {
    const two = board("Song", ["NG", "GH"], ["Shazam"]);
    expect(words(two).description).toBe("Tems had 2 placements on platform charts in 2 countries on 1 December 2026, with “Song”: best No. 1, on 2 charts. Every position, by service and country.");
    expect(words(beside(two)).description).toBe("Tems had 3 placements on platform charts in 2 countries on 1 December 2026, led by “Song”: best No. 1, on 2 charts. Every position, by service and country.");
    expect(words(beside(two, "Song")).description).toBe("Tems had 3 placements on platform charts in 2 countries on 1 December 2026, with “Song”: best No. 1, on 3 charts. Every position, by service and country.");
  });

  it("a worldwide chart is no country, and a service is named only where there is a placement on it", () => {
    expect(words(board("Song", ["WW"], ["Spotify"])).description).toContain("Tems had 1 placement on platform charts worldwide on 1 December 2026,");
    expect(words(board("Song", ["WW", "NG", "GH"], ["Spotify", "Apple Music"])).description).toContain("6 placements on platform charts in 2 countries and worldwide on ");
    const deezer = board("Song", ["NG"], ["Apple Music", "Deezer"]);
    deezer.platformTotals.push({ platform: "Spotify", placements: 0, numberOnes: 0 });
    expect(words(deezer).title).toBe("Tems Live Charts — Apple Music & Deezer");
    expect(words(board("Song", ["NG"], ["Shazam", "YouTube", "iTunes", "Spotify"])).title).toBe("Tems Live Charts — Spotify, iTunes, YouTube & More");
  });

  it("none on the day: it says so, and the page still says what it is", () => {
    expect(words(board("Song", [], []))).toEqual({
      title: "Tems Live Charts",
      description: "Tems had no placement on a platform chart on 1 December 2026. The page lists each one, by service and country, as it comes in.",
    });
  });

  it("thousands of placements, and a lead title too long to name", () => {
    const everywhere = range(230).map((i) => `C${i}`);
    expect(words(beside(board("Song", everywhere, range(9).map((i) => `Spotify ${i}`)))).description).toMatch(/^Tems had 2,071 placements on platform charts in 230 countries on 1 December 2026, led by “Song”: best No\. 1, on /);
    expect(words(board(LONG, everywhere, ["Spotify", "Apple Music"])).description).toBe("Tems had 460 placements on platform charts in 230 countries on 1 December 2026.");
  });
});

describe("the Board", () => {
  const rows = (count: number) => range(count).map((i) => ({ name: `A${i}`, certs: 100 - i, countries: 3 }));

  it("says what the Board holds beyond its ranking by certifications, and how many artists, naming no leader", () => {
    expect(boardDescription(rows(25))).toBe("The most certified Afrobeats artists, with charts, box office, tours, festivals, awards and firsts, plus Africa's all-time biggest. 25 artists, one rule.");
    expect(boardDescription(rows(1))).toBe("The most certified Afrobeats artists, with charts, box office, tours, festivals, awards and firsts, plus Africa's all-time biggest. 1 artist, one rule.");
    expect(boardDescription(rows(25))).not.toMatch(/A\d/);
  });

  it("fits in 155 however many artists it has, falling back to a shorter list", () => {
    for (const count of [1, 9, 25, 99, 100, 999, 1_000, 99_999]) {
      const d = boardDescription(rows(count));
      expect(d.length, d).toBeLessThanOrEqual(155);
      expect(d).toMatch(new RegExp(`^The most certified Afrobeats artists, with charts, box office, tours.* ${count.toLocaleString("en-US")} artists?, one rule\\.$`));
    }
    expect(boardDescription(rows(99_999))).toBe("The most certified Afrobeats artists, with charts, box office, tours, awards and firsts, plus Africa's all-time biggest. 99,999 artists, one rule.");
    expect(boardDescription(rows(boardArtists.length))).toContain(`${boardArtists.length} artists, one rule.`);
  });
});

describe("the career pages", () => {
  const date = (iso: string) => ({ iso, short: iso });
  const source = { name: "Source", url: "https://example.com" };
  const country = { name: "Nigeria", flag: "NG" };
  const moment = (claim: string, iso = "2019-05-01") => ({ date: date(iso), claim, source });
  const show = (iso: string, over: object = {}) => ({ date: date(iso), city: "Lagos", country, tag: null, ...over });
  const ahead = (iso: string, status = "upcoming") => ({ date: date(iso), country, status, source });
  const list = (rows: object[], unplayed: object[] = []) => ({ shows: rows.length, rows, unplayed });

  const none: CareerBodies = {
    tours: null, "biggest-shows": null, places: null, festivals: null, awards: null, firsts: null, albums: null,
    collaborations: null, streaming: null, timeline: null, "film-tv": null, "brands-honours": null,
  };
  type Part = keyof CareerBodies;
  /** The words for one part alone, its body made up here, for every name. */
  const words = <P extends Part>(part: P, body: object, albums: { title: string; date: string; form?: string }[] = []) =>
    forEveryName((a) => careerSnippets(a.name, { ...none, [part]: body } as CareerBodies, { albums: albums.map((x) => ({ kind: "album", source: ["Source", source.url], ...x })) as never }, TODAY)[part]!);
  const hub = (bodies: object) => forEveryName((a) => careerSnippets(a.name, { ...none, ...bodies } as CareerBodies, {}, TODAY).hub!);

  /** So many tours, and a show on none of them. */
  const toured = (count: number) => ({ count, tours: range(count).map(() => list([show("2024-01-01")])), others: list([show("2024-01-02")]), guests: null });
  const held = (n: number, won: number, albums: number) => ({
    tours: toured(n),
    awards: { won, nominated: won, ceremonies: [{ name: "Local Awards", won }] },
    places: { shows: n, count: n },
    albums: { count: albums, eps: 0, rows: [] },
    firsts: { count: n, history: [moment("Claim")], career: [] },
  });

  it("the hub: one of everything, and a great many", () => {
    expect(hub(held(1, 1, 1))).toEqual({
      title: "Tems Career Records — Tours, Awards, Albums & Firsts",
      description: "Tems' career on one page: 1 award win and 1 more nomination, 1 show in 1 country, 1 album, 1 first or record, each checked against a source.",
    });
    expect(hub(held(1_161, 1_170, 16)).description).toMatch(/, all sourced\.$/);
  });

  it("the hub's title names the parts the artist has, and tours only where there was one", () => {
    const title = (bodies: object) => hub({ ...held(3, 4, 5), ...bodies }).title;
    expect(title({})).toBe("Tems Career Records — Tours, Awards, Albums & Firsts");
    expect(title({ tours: toured(0) })).toBe("Tems Career Records — Shows, Awards, Albums & Firsts");
    expect(title({ albums: null })).toBe("Tems Career Records — Tours, Awards & Firsts");
    expect(title({ albums: { count: 0, eps: 2, rows: [] } })).toBe("Tems Career Records — Tours, Awards & Firsts");
    expect(title({ tours: null, awards: null })).toBe("Tems Career Records — Albums & Firsts");
    expect(title({ tours: null, awards: null, albums: null })).toBe("Tems Career Records — Firsts");
  });

  it("tours: none is not promised, the years run to the last date, and only a date two weeks off is still to come", () => {
    expect(words("tours", { count: 0, tours: [], others: list([show("2024-01-01")]), guests: null })).toEqual({
      title: "Tems Concert Dates — 2024, Show by Show",
      description: "Tems' concerts, date by date: 1 headline show.",
    });
    expect(words("tours", { count: 1, tours: [list([show("2024-01-01", { tag: "sold-out" })], [ahead("2027-02-01")])], others: list([show("2019-01-01")]), guests: list([show("2018-01-01")]) })).toEqual({
      title: "Tems Tour Dates & Concerts — 2018 to 2027, Show by Show",
      description: "Tems' tours and concerts, date by date: 1 tour, 1 other headline show and 1 guest spot, with 1 night sold out and a date still to come.",
    });
    const tail = (...unplayed: object[]) => words("tours", { count: 1, tours: [list([show("2024-01-01")], unplayed)], others: null, guests: null });
    expect(tail(ahead("2027-02-01"), ahead("2027-02-02")).description).toMatch(/: 1 tour, with the dates still to come\.$/);
    // Two weeks off, called off or moved: none of them is still to come, or in the years.
    expect(tail(ahead("2027-01-05")).description).toMatch(/: 1 tour\.$/);
    expect(tail(ahead("2028-02-01", "cancelled"), ahead("2029-02-01", "postponed"))).toEqual({ title: "Tems Tour Dates & Concerts — 2024, Show by Show", description: "Tems' tours and concerts, date by date: 1 tour." });
    const many = list(range(900).map(() => show("2011-01-01", { tag: "sold-out" })), [ahead("2027-02-01"), ahead("2027-02-02")]);
    words("tours", { count: 15, tours: [many], others: many, guests: many });
  });

  it("biggest shows and places", () => {
    const top = { tickets: "150,814", venue: "Tottenham Hotspur Stadium", city: "London", year: 2027, shows: 3 };
    expect(words("biggest-shows", { count: 2, top: null }).description).toBe("Tems' biggest shows, with the tickets and money taken where reported.");
    expect(words("biggest-shows", { count: 2, top })).toEqual({
      title: "Tems' Biggest Shows — Tickets & Box Office",
      description: "Tems' biggest shows, with the tickets and money taken where reported, led by 150,814 tickets at Tottenham Hotspur Stadium, London in 2027.",
    });
    // One row leads nothing.
    expect(words("biggest-shows", { count: 1, top })).toEqual({
      title: "Tems' Biggest Show — Tickets & Box Office",
      description: "Tems' biggest show, with the tickets and money taken where reported: 150,814 tickets at Tottenham Hotspur Stadium, London in 2027.",
    });
    words("biggest-shows", { count: 2, top: { ...top, venue: LONG } });
    expect(words("places", { count: 1, shows: 1 })).toEqual({
      title: "Where Tems Has Performed — 1+ Country",
      description: "The countries and cities Tems has played, with the number of shows in each: 1 show in 1 country, checked against a report.",
    });
    expect(words("places", { count: 134, shows: 1_161 }).description).toMatch(/: 1,161 shows in 134 countries, each checked against a report\.$/);
  });

  it("festivals: one, two and many, the best known first, and the headlined ones only where there are any", () => {
    const played = (...names: [name: string, tag?: string][]) => {
      const rows = names.map(([under, tag]) => show("2024-01-01", { under, tag: tag ?? null }));
      return words("festivals", { count: new Set(names.map(([n]) => n)).size, shows: rows.length, countries: 1, rows });
    };
    expect(played(["Wireless Festival"])).toEqual({ title: "Tems Festivals — At Least 1 Played, With Dates", description: "Tems has played at least 1 festival show in 1 country: Wireless Festival." });
    expect(played(["Wireless Festival", "headlined"])).toEqual({
      title: "Tems Festivals — At Least 1 Played, 1 Headlined, With Dates",
      description: "Tems has played at least 1 festival show in 1 country: Wireless Festival, the one headlined marked.",
    });
    expect(played(["Afro Nation"], ["Coachella"]).description).toBe("Tems has played at least 2 festival shows in 1 country: Coachella and Afro Nation, newest first.");
    // Wireless Festival played twice is one festival, and the most played of the rest.
    expect(played(["Afro Nation"], ["Wireless Festival"], ["Wireless Festival"], ["Glastonbury Festival", "headlined"]).description).toBe(
      "Tems has played at least 4 festival shows in 1 country, Glastonbury Festival and Wireless Festival among them, the one headlined marked, newest first.",
    );
    const many = range(200).map((i): [string, string] => [`${LONG} ${i} Festival`, "headlined"]);
    expect(played(...many).title).toBe("Tems Festivals — At Least 200 Played, 200 Headlined");
  });

  it("awards: none won, one won, all of them named, and a great many", () => {
    const won = (won: number, nominated: number, ...ceremonies: [name: string, won: number][]) => words("awards", { won, nominated, ceremonies: ceremonies.map(([name, w]) => ({ name, won: w })) });
    expect(won(0, 1, ["Grammy Awards", 0])).toEqual({
      title: "Tems Awards & Nominations — 1 Nomination So Far",
      description: "Tems has been nominated for 1 award across 1 ceremony and has yet to win one: every nomination, by ceremony and year.",
    });
    expect(won(1, 0, ["The Headies", 1])).toEqual({ title: "Tems Awards — 1 Win in Total", description: "Tems has won 1 award in total: 1 Headies award, across 1 ceremony." });
    expect(won(1, 0, ["Local Awards", 1]).description).toBe("Tems has won 1 award in total, across 1 ceremony, listed by ceremony and year.");
    expect(won(2, 1, ["Grammy Awards", 1], ["Local Awards", 1])).toEqual({
      title: "Tems Awards — 2 Wins in Total, 1 More Nomination",
      description: "Tems has won 2 awards in total, 1 Grammy among them, with 1 more nomination, across 2 ceremonies.",
    });
    expect(won(3, 5, ["Local Awards", 3]).description).toBe("Tems has won 3 awards in total, with 5 more nominations, across 1 ceremony, each listed by ceremony and year.");
    won(1_170, 2_335, ["Grammy Awards", 12], ["BET Awards", 14], ["MOBO Awards", 15], ["The Headies", 117], ["Local Awards", 1_012]);
  });

  it("awards with the honours of Brands and honours: the wins and the honours in all where the words fit, its deals left out; with no honour, as before (Paul, 30 Dec 2026)", () => {
    type Won = [name: string, won: number][];
    const awards = (won: number, nominated: number, ceremonies: Won) => ({ won, nominated, ceremonies: ceremonies.map(([name, w]) => ({ name, won: w })) });
    const brands = (deals: number, honours: number) => ({ count: deals + honours, deals: range(deals).map((i) => moment(`Deal ${i}`)), honours: range(honours).map((i) => moment(`Honour ${i}`)) });
    const withHonours = (won: number, nominated: number, [deals, honours]: [number, number], ...ceremonies: Won) =>
      forEveryName((a) => careerSnippets(a.name, { ...none, awards: awards(won, nominated, ceremonies), "brands-honours": brands(deals, honours) } as CareerBodies, {}, TODAY).awards!);
    const alone = (won: number, nominated: number, ...ceremonies: Won) => words("awards", awards(won, nominated, ceremonies));
    expect(withHonours(2, 1, [9, 3], ["Grammy Awards", 1], ["Local Awards", 1])).toEqual({
      title: alone(2, 1, ["Grammy Awards", 1], ["Local Awards", 1]).title,
      description: "Tems has won 2 awards, 1 Grammy among them, and has 3 honours: 5 awards and honours in all.",
    });
    expect(withHonours(2, 0, [0, 1], ["Grammy Awards", 1], ["BET Awards", 1]).description).toBe("Tems has won 1 Grammy and 1 BET Award, and has 1 honour: 3 awards and honours in all.");
    expect(withHonours(3, 5, [2, 4], ["Local Awards", 3]).description).toBe("Tems has won 3 awards in total, with 5 more nominations, across 1 ceremony, and has 4 honours: 7 awards and honours in all.");
    // Deals and no honour: as with no Brands and honours at all.
    expect(withHonours(3, 5, [6, 0], ["Local Awards", 3])).toEqual(alone(3, 5, ["Local Awards", 3]));
    // A great many: the fullest wording that fits, for every name.
    withHonours(1_170, 2_335, [900, 1_400], ["Grammy Awards", 12], ["BET Awards", 14], ["MOBO Awards", 15], ["The Headies", 117], ["Local Awards", 1_012]);
  });

  it("firsts: a single one is quoted, its year said once", () => {
    const one = (claim: string) => words("firsts", { count: 1, history: [], career: [moment(claim)] });
    expect(one("First sold-out arena")).toEqual({
      title: "Tems Firsts and Records — With Date & Source",
      description: "Tems' first or record so far: “First sold-out arena” (2019), with its date and its source.",
    });
    expect(one("First arena of 2019").description).toBe("Tems' first or record so far: “First arena of 2019”, with its date and its source.");
    expect(one(`${LONG} ${LONG}`).description).toBe("Tems' first or record so far, from 2019, with its date and its source.");
  });

  it("firsts: the history and the career firsts are each named only where the page has a row in the list", () => {
    const history = [moment("First African act to do this"), moment("Guinness World Record for most of it")];
    const career = [moment("First sold-out arena"), moment("First album in the chart")];
    const of = (history: object[], career: object[]) => words("firsts", { count: history.length + career.length, history, career });
    expect(of(history, [])).toEqual({
      title: "Tems Firsts and Records — First African",
      description: "The history Tems made: 2 firsts and records, 1 Guinness World Record among them, each with its date and its source.",
    });
    expect(of(history, career.slice(1)).description).toBe(
      "The history Tems made and the career firsts behind it: 3 firsts and records, 1 Guinness World Record among them, each with its date and its source.",
    );
    expect(of([], career)).toEqual({
      title: "Tems Firsts and Records — With Dates & Sources",
      description: "Tems' career firsts: 2 firsts and records, each with its date and its source.",
    });
    of(range(1_145).map(() => history[1]), []);
    of(range(1_145).map(() => history[1]), career);
  });

  it("albums: one, EPs alone, a compilation beside the studio ones, and tracklists only where a release has one", () => {
    // Chart peaks and plaques were promised here until 23 Dec 2026, when the
    // section became the covers and their songs (the owner's request of 22 Dec):
    // the peaks and plaques have pages of their own.
    const bare = { peaks: [], certs: [] };
    const full = { peaks: [{}], certs: [{}], tracklist: { songs: [{ title: "Song" }] } };
    expect(words("albums", { count: 1, eps: 0, rows: [bare] }, [{ title: "One", date: "2021" }])).toEqual({
      title: "Tems Albums in Order — 1 Album, Release Dates",
      description: "Tems' discography in order: the album “One” (2021), with release dates.",
    });
    expect(words("albums", { count: 0, eps: 2, rows: [bare] })).toEqual({ title: "Tems EPs in Order, Release Dates", description: "Tems' discography in order: 2 EPs, with release dates." });
    expect(words("albums", { count: 2, eps: 1, rows: [full] }, [{ title: "One", date: "2021" }, { title: "Two", date: "2024" }])).toEqual({
      title: "Tems Albums in Order — 2 Albums & 1 EP, Release Dates",
      description: "Tems' discography in order: 2 albums, from “One” (2021) to “Two” (2024), and 1 EP, with release dates and tracklists.",
    });
    // A compilation is one of the albums counted and never the first or the last named.
    const mixed = [{ title: "Hits", date: "2019", form: "compilation" }, { title: "One", date: "2021" }, { title: "Two", date: "2024" }];
    expect(words("albums", { count: 3, eps: 0, rows: [{ ...full, tracklist: undefined }] }, mixed).description).toBe(
      "Tems' discography in order: 3 albums, the studio ones from “One” (2021) to “Two” (2024), with release dates.",
    );
    expect(words("albums", { count: 12, eps: 10, rows: [full] }, [{ title: LONG, date: "2021" }, { title: LONG, date: "2024" }]).description).toBe(
      "Tems' discography in order: 12 albums and 10 EPs, with release dates and tracklists.",
    );
  });

  it("collaborations: one song, and names too long to give", () => {
    expect(words("collaborations", { count: 1, rows: [{ with: "Drake and Kyla" }] })).toEqual({
      title: "Tems Collaborations — Songs With Drake",
      description: "Tems' 1 song with other stars, Drake, with every official chart peak and plaque.",
    });
    // One name each: "and" and a comma would end it.
    const star = LONG.replaceAll(" and ", " ");
    expect(words("collaborations", { count: 185, rows: range(6).map((i) => ({ with: `${star} ${i}` })) })).toEqual({
      title: "Tems Collaborations — Songs With Other Stars",
      description: "Tems' 185 biggest songs with other stars, with every official chart peak and plaque.",
    });
  });

  it("streaming: one song leads nothing, and the total comes with the day it was read", () => {
    const streamed = (count: number, title: string, total: string, source = "ChartMasters") =>
      words("streaming", { count, total, readOn: { iso: "2026-12-17", short: "17 Dec 2026" }, source: { name: source }, groups: [{ songs: [{ title, streams: "101,000,000" }] }] });
    expect(streamed(1, "Song", "123,456,789")).toEqual({
      title: "Tems Spotify Streams — 1 Song Past 100 Million",
      description: "Tems has 1 song past 100 million Spotify streams, “Song”, and 123,456,789 streams across every credit, read 17 Dec 2026.",
    });
    // The first song's own count is read on a day of its own, so it isn't given.
    expect(streamed(5, "Song", "4,321,000,000").description).toBe("Tems has 5 songs past 100 million Spotify streams, led by “Song”, and 4,321,000,000 streams across every credit, read 17 Dec 2026.");
    expect(streamed(145, LONG, "123,456,789,012").description).toBe("Tems has 145 songs past 100 million Spotify streams, and 123,456,789,012 streams across every credit, read 17 Dec 2026.");
    // kworb lists fewer songs than an artist is credited on.
    expect(streamed(5, "Song", "4,321,000,000", "Kworb").description).toBe("Tems has 5 songs past 100 million Spotify streams, led by “Song”, and at least 4,321,000,000 streams in all, read 17 Dec 2026.");
  });

  it("the timeline, film and TV: one row, one year, and a title too long to name", () => {
    expect(words("timeline", { count: 1, from: 2024 })).toEqual({
      title: "Tems Career Timeline — 2024 to Now, Year by Year",
      description: "Tems' career history, year by year from 2024 to now: 1 moment, with its date and its source.",
    });
    const film = (...rows: [title: string, iso: string][]) => words("film-tv", { count: rows.length, rows: rows.map(([title, iso]) => ({ title, date: date(iso) })) });
    expect(film(["One", "2024"])).toEqual({ title: "Tems Movies & TV — 1 Title, With Date & Source", description: "Tems on film and TV: 1 title, “One” in 2024, with its date and its source." });
    expect(film(["Two", "2024-05"], ["One", "2024-01"]).description).toBe("Tems on film and TV: 2 titles, from “One” to “Two” in 2024, each with its date and its source.");
    expect(film(["Two", "2026"], ["One", "2021"]).description).toBe("Tems on film and TV: 2 titles, from “One” in 2021 to “Two” in 2026, each with its date and its source.");
    expect(film(["Two", "2026"], [LONG, "2021"]).description).toBe("Tems on film and TV: 2 titles, the latest “Two” in 2026, each with its date and its source.");
    expect(film([LONG + LONG, "2026"], [LONG, "2021"]).description).toBe("Tems on film and TV: 2 titles, each with its date and its source.");
    film(...range(400).map((i): [string, string] => [`${LONG} ${i}`, "2020"]));
  });

  it("deals and honours: either alone, one of each, and magazine covers only where there is one", () => {
    const COVER = "Cover of a magazine";
    const given = (d: number, h: number, last = "Honour") =>
      words("brands-honours", { count: d + h, deals: range(d).map(() => moment("Deal")), honours: range(h).map((i) => moment(i === h - 1 ? last : "Honour")) });
    expect(given(1, 0)).toEqual({ title: "Tems Endorsement Deal — With Date & Source", description: "The brand Tems has signed with: 1 deal, with its date and its source." });
    expect(given(0, 1)).toEqual({ title: "Tems Honours — With Date & Source", description: "The honours along Tems' way: 1 honour, with its date and its source." });
    expect(given(0, 1, COVER)).toEqual({ title: "Tems Honours & Magazine Covers — With Date & Source", description: "The honours along Tems' way: 1 honour or magazine cover, with its date and its source." });
    expect(given(1, 1, COVER)).toEqual({
      title: "Tems Endorsement Deal & Honours — With Dates & Sources",
      description: "The brand Tems has signed with and the honours along the way: 1 deal and 1 honour or magazine cover, newest first, each with its source.",
    });
    expect(given(4, 7).description).toBe("The brands Tems has signed with and the honours along the way: 4 deals and 7 honours, newest first, each with its source.");
    expect(given(4, 7, COVER).description).toContain(": 4 deals and 7 honours and magazine covers, ");
    given(116, 140, COVER);
    given(0, 140, COVER);
  });

  it("a part the artist has no rows for has no words", () => {
    const { hub: whole, ...parts } = careerSnippets("Tems", none, {}, TODAY);
    expect(whole).not.toBeNull();
    expect(Object.values(parts).every((p) => p === null)).toBe(true);
  });
});

describe("the country pages", () => {
  it("fit and read soundly with featured appearances and Nigeria's plaques on or off", () => {
    let empty = 0;
    for (const includeFeatures of [true, false])
      for (const includeNigeria of [true, false])
        for (const code of certCountryCodes()) {
          const board = priceCountry(code, { includeFeatures, includeNigeria });
          const copy = countryCopy(board);
          sound(copy, board.name);
          // With features off no figure is given without saying what it counts.
          if (!includeFeatures) expect(copy.title, board.name).not.toMatch(/\d/);
          if (!includeFeatures && board.plaques > 0) expect(copy.description, board.name).toMatch(/^On lead credits: /);
          empty += Number(board.plaques === 0);
        }
    // Finland's one certification is a featured appearance.
    expect(empty).toBeGreaterThan(0);
  });
});
