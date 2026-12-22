import { describe, it, expect } from "vitest";
import { careerCountry, careers, type Career } from "../app/data/careers";
import { careerStreams } from "../app/data/careerStreams";
import { careerFeed } from "../app/lib/boardFeeds/career";
import { artistFeed } from "../app/lib/boardFeeds/artist";
import { boardArtists, longDay } from "../app/lib/boardFeeds/shared";
import { fullDate } from "../app/lib/boardFeeds/careerFaqs";
import { ownShows } from "../app/lib/careerRecords";
import { mostCertified } from "../app/lib/mostCertified";
import { owner } from "../app/lib/plural";

/**
 * The questions on every artist's career pages (lib/boardFeeds/careerFaqs). An
 * assistant quotes one answer at a time, so each has to be true and complete
 * with nothing around it (22 Dec 2026).
 *
 * Each figure is worked out again here from the career file, the board's two
 * ledgers and the streams file, so nothing below holds a stream, and a day is
 * pinned wherever the answer moves with it.
 */

/** The day the feeds are built on in these tests, and days that change them:
 *  a listed show has passed, a year has turned, the summer after. */
const TODAY = "2026-12-22";
const DAYS = ["2026-12-17", "2026-12-19", TODAY, "2026-12-25", "2027-01-05", "2027-08-01"];

const all = Object.values(careers).map((c) => {
  const a = boardArtists.find((x) => x.slug === c.slug)!;
  return { c, a, name: a.name };
});
const every = all.map((x) => [x.name, x] as const);
const faqsOf = (c: Career, day = TODAY) => Object.values(careerFeed(c.slug, day)!.data.faqs).flat();
const answer = (c: Career, q: RegExp, day = TODAY) => faqsOf(c, day).find((f) => q.test(f.q))?.a;
const countriesOf = (certs: readonly { c: string }[]) => new Set(certs.map((x) => x.c)).size;
/** "the most with Wizkid (7) and Olamide (5)" → [["Wizkid", 7], ["Olamide", 5]] */
const ranked = (words: string) => [...words.matchAll(/(?:, | and |^)([^(),]+?) \((\d+)\)/g)].map(([, who, n]) => [who.trim(), Number(n)] as const);
const bare = (title: string) => title.toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

describe("the career pages' answers stand alone", () => {
  it("covers the ten artists with a career file", () => {
    expect(all.length).toBeGreaterThanOrEqual(10);
    for (const { c, name } of all) expect(faqsOf(c).length, name).toBeGreaterThan(20);
  });

  it.each(every)("%s: every answer names the artist, on any day, and never points at the page around it", (_, { c, name }) => {
    for (const day of DAYS) {
      const faqs = faqsOf(c, day);
      expect(new Set(faqs.map((f) => f.q)).size).toBe(faqs.length);
      for (const f of faqs) {
        expect(f.q, day).toContain(name);
        expect(f.a, `${day}: ${f.q}`).toContain(name);
        expect(f.a, f.q).toMatch(/\.$/);
        expect(f.a, f.q).not.toMatch(/\bthis (?:page|list|site|board)\b|\bon this\b|\bright now\b|\bstill to come\b/i);
        expect(f.a, f.q).not.toMatch(/undefined|null|NaN|\s{2}|,,|\(\)|\.\./);
        // No sentence stops on a word that needs the next one: a row cut short
        // (“mixing interviews with”) is a broken answer.
        expect(f.a, f.q).not.toMatch(/\b(?:with|and|of|the|a|an|to|in|on|for|by|from|as|at|or|its|his|her|their)[.;]/);
        expect(f.a, f.q).not.toMatch(/\b(?:richer|winner|unofficial|fan-made)\b/i);
        // Nothing FaveIQ shows names this site, and FaveIQ's own name is for the artist page.
        expect(`${f.q} ${f.a}`).not.toMatch(/burnaboystats|FaveIQ/i);
        // A name that ends in s takes the apostrophe alone: "Tems'".
        expect(`${f.q} ${f.a}`).not.toMatch(/Tems['’]s/);
      }
    }
  });
});

describe("the biggest song is worked out from three measures", () => {
  const FORM = /^(?:It depends on the measure\. )?By (.+)\.$/;

  it.each(every)("%s: the most countries, the most official charts and the most streams, each with its own song", (_, { c, a, name }) => {
    const said = answer(c, /^What is .+ biggest song\?$/)!;
    expect(said).toMatch(FORM);
    expect(said).toContain(`, ${owner(name)} biggest song is “`);

    // Which song each measure is said to lead by.
    const parts = said.replace("It depends on the measure. ", "").replace(/\.$/, "").split("; ");
    const led = new Map<string, { title: string; words: string }>();
    for (const p of parts) {
      const [, by, title] = new RegExp(`^[Bb]y (.+?)(?:, ${owner(name)} biggest song is| it is) “([^”]+)”`).exec(p)!;
      for (const measure of by.split(/, | and /)) led.set(measure, { title, words: p });
    }
    expect(said.startsWith("It depends on the measure. ")).toBe(new Set([...led.values()].map((x) => bare(x.title))).size > 1);

    // Certifications: the song certified in the most countries, the one the
    // artist's own page names, and never an album.
    const songs = a.releases.filter((r) => r.kind !== "Albums");
    const most = Math.max(...songs.map((r) => countriesOf(r.certs)));
    const byCerts = led.get("certifications");
    if (byCerts) {
      const r = songs.find((x) => x.title === byCerts.title)!;
      expect(countriesOf(r.certs)).toBe(most);
      expect(r.title).toBe(mostCertified(songs, 1)[0].title);
      if (most > 1) expect(byCerts.words).toContain(`certified in ${most} countries`);
      const page = artistFeed(a.slug)!.data.faqs.find((f) => /most certified song\?$/.test(f.q))?.a.all;
      if (page) expect(page).toContain(`“${r.title}”`);
    }

    // Official charts: the longest list of them.
    const singles = a.charts.filter((r) => r.kind !== "Albums");
    const longest = Math.max(...singles.map((r) => r.entries.length));
    const byCharts = led.get("official charts");
    if (byCharts) {
      expect(byCharts.words).toContain(`on ${longest} official chart`);
      const level = singles.filter((r) => r.entries.length === longest).map((r) => bare(r.title));
      expect(level).toContain(bare(byCharts.title));
      // Another song level with it is named, never hidden.
      expect(byCharts.words.includes("(level with “")).toBe(level.length > 1);
    } else expect(singles.filter((r) => r.entries.length === longest).length).toBeGreaterThan(1);

    // Streams: the first song of the Streaming page, on the day the songs were read.
    const first = careerFeed(c.slug, TODAY)!.data.streaming!.groups[0].songs[0];
    const byStreams = led.get("Spotify streams")!;
    expect(byStreams.title).toBe(first.title);
    expect(byStreams.words).toContain(`streamed ${first.streams} times (read ${longDay(careerStreams[c.slug]!.updated)})`);
  });

  it("is an artist's own song where that leads, which the shared-songs list never held", () => {
    const said = (slug: string) => answer(careers[slug], /biggest song\?$/)!;
    // Negative control: until 22 Dec 2026 the hub said “She Did It Again” and “Santa”.
    for (const [slug, name, title] of [["tyla", "Tyla", "Water"], ["ayra-starr", "Ayra Starr", "Rush"]]) {
      expect(said(slug)).toContain(`${name}'s biggest song is “${title}”`);
      expect((careers[slug].songs ?? []).map((x) => x.title), slug).not.toContain(title);
    }
    // “On God” was two songs' certifications under one row.
    expect(said("seyi-vibez")).not.toContain("On God");
  });

  it("the day beside a song's streams is the songs' own, on both answers", () => {
    for (const { c } of all) {
      const day = longDay(careerStreams[c.slug]!.updated);
      expect(answer(c, /most streamed song on Spotify\?$/), c.slug).toContain(` streams (read ${day}).`);
    }
  });
});

describe("albums, the career's start and the African countries", () => {
  it.each(every)("%s: the most certified album is the first of the most countries, in the board's own order", (_, { c, a }) => {
    const said = answer(c, /most certified album\?$/);
    // An album's certifications are those of every title the registers file it under: “Tyla” and its deluxe edition.
    const albums = (c.albums ?? [])
      .filter((x) => x.kind === "album")
      .map((x) => ({ title: x.title, certs: a.releases.filter((r) => r.kind === "Albums" && (x.onBoard ?? []).includes(r.title)).flatMap((r) => r.certs) }))
      .filter((x) => x.certs.length > 0);
    if (!said) return expect(albums).toEqual([]);
    const most = Math.max(...albums.map((x) => countriesOf(x.certs)));
    const [, title, n] = /is “([^”]+)” \(\d{4}\), certified in (\d+) countr/.exec(said)!;
    expect(Number(n)).toBe(most);
    const level = mostCertified(albums, albums.length).filter((x) => countriesOf(x.certs) === most);
    expect(title).toBe(level[0].title);
  });

  it("Asake's two albums are level on countries, so the heavier one is his", () => {
    const said = answer(careers.asake, /most certified album\?$/)!;
    expect(said).toContain("Asake's most certified album is “Mr. Money With The Vibe” (2022)");
    const asake = boardArtists.find((a) => a.slug === "asake")!;
    const level = asake.releases.filter((r) => r.kind === "Albums").map((r) => countriesOf(r.certs));
    expect(level.filter((n) => n === Math.max(...level)).length).toBeGreaterThan(1);
  });

  it("a career starts with the oldest first record or signing, dated by its year and never by a number of years", () => {
    const said = (slug: string) => answer(careers[slug], /career start\?$/);
    expect(said("wizkid")).toBe("Wizkid has been releasing music since 2001: first record, with the church group Glorious Five.");
    expect(said("davido")).toMatch(/^Davido has been releasing music since 2011: /);
    // Not “First solo woman at No. 1”, the newest row of her first year.
    expect(said("ayra-starr")).toMatch(/^Ayra Starr has been releasing music since January 2021: her debut EP /);
    // A signing isn't a release, so the sentence doesn't say it is one.
    expect(said("fireboy-dml")).toMatch(/^On the Afrobeats Board, Fireboy DML's timeline starts in \d{4}: signed to YBNL /);
    // Tyla's oldest row is a video taking off. No source for her start, no question.
    expect(careers.tyla.startUnsourced).toBe(true);
    expect(said("tyla")).toBeUndefined();
    for (const { c } of all) expect(answer(c, /career start\?$/) ?? "", c.slug).not.toMatch(/\b\d+ years\b/);
  });

  it.each(every)("%s: which African countries is asked from five on, and says at least", (_, { c }) => {
    const african = new Set(ownShows(c).filter((s) => careerCountry(s.c).continent === "Africa").map((s) => s.c)).size;
    const said = answer(c, /^Which African countries /);
    if (african < 5) expect(said).toBeUndefined();
    else expect(said).toContain(`has played in at least ${african} African countries: `);
  });
});

describe("the shows: played, called off and still ahead", () => {
  it.each(every)("%s: how many this year, from three on, and none in January", (_, { c, name }) => {
    for (const day of DAYS) {
      const year = day.slice(0, 4);
      const own = ownShows(c).filter((s) => s.date.startsWith(year));
      const said = answer(c, new RegExp(`^How many shows has .+ done in ${year}\\?$`), day);
      expect(Boolean(said), `${day}: ${own.length}`).toBe(own.length >= 3);
      expect(answer(c, /^How many shows has .+ done in \d{4}\?$/, day)).toBe(said);
      if (!said) continue;
      expect(said).toContain(`${name} has played at least ${own.length} headline and festival shows in ${year}, `);
      const countries = new Set(own.map((s) => s.c)).size;
      expect(said).toContain(countries === 1 ? ", all in " : `, in ${countries} countries`);
      // A guest spot is somebody else's night: beside the count, never in it.
      const spots = c.shows.filter((s) => s.kind === "guest" && !s.status && s.date.startsWith(year)).length;
      expect(said.includes(", plus ")).toBe(spots > 0);
      if (spots > 0) expect(said).toContain(`, plus ${spots} guest spot${spots === 1 ? "" : "s"}.`);
      const latest = own.map((s) => s.date).sort().at(-1)!;
      expect(said).toContain(` ${latest.length === 10 ? "on" : "in"} ${fullDate(latest)}. Only shows a report says were played are counted.`);
    }
    expect(answer(c, /done in 2027\?$/, "2027-01-05")).toBeUndefined();
  });

  it("some artists are asked it and some aren't", () => {
    const asked = all.filter(({ c }) => answer(c, /done in 2026\?$/)).map((x) => x.name);
    expect(asked).toContain("Wizkid");
    expect(asked.length).toBeLessThan(all.length);
  });

  it.each(every)("%s: called off counts every show the board lists, festivals too", (_, { c, name }) => {
    const [cancelled, postponed, absent] = (["cancelled", "postponed", "absent"] as const).map((status) => c.shows.filter((s) => s.status === status).length);
    const said = answer(c, /^Which .+ shows were cancelled or postponed\?$/);
    if (cancelled + postponed + absent === 0) return expect(said).toBeUndefined();
    expect(said).toContain(`Of the ${name} shows the Afrobeats Board lists, `);
    const n = (re: RegExp) => Number(re.exec(said!)?.[1] ?? 0);
    expect([n(/(\d+) dates? w(?:as|ere) cancelled/), n(/(\d+) w(?:as|ere) postponed/), n(/(\d+) went ahead without/)]).toEqual([cancelled, postponed, absent]);
    // One show is "it".
    expect(said).toContain(cancelled + postponed + absent === 1 ? "It is listed with its source, and isn't counted as played." : "Each is listed with its source, and none is counted as played.");
  });

  it.each(every)("%s: the next show carries the day it was true on, never the day the feed was built", (_, { c, name }) => {
    for (const day of DAYS) {
      const said = answer(c, /next show\?$/, day)!;
      const ahead = c.shows.filter((s) => s.status === "upcoming");
      // The day the rows were read or, once a listed show has passed, the day after it.
      const passed = ahead.map((s) => s.date).filter((d) => d < day).sort().at(-1);
      const after = passed && new Date(Date.parse(`${passed}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);
      const asOf = after && after > c.readOn ? after : c.readOn;
      expect(said.startsWith(`As of ${longDay(asOf)}, `), `${day}: ${said}`).toBe(true);
      const left = ahead.filter((s) => s.date >= day).sort((x, y) => x.date.localeCompare(y.date));
      if (left.length > 0) expect(said).toContain(`, ${owner(name)} next show${left.length === 1 ? " is" : "s are"} `);
      else expect(said).toContain(`, the Afrobeats Board lists no announced ${name} show. The most recent one it lists`);
      for (const s of left.slice(0, 3)) expect(said).toContain(fullDate(s.date));
    }
  });
});

describe("“the most” never cuts a tie short", () => {
  /** What an answer names, against the whole ranking: nobody left out is level
   *  with somebody named, and one of a thing is never "the most". */
  const fair = (named: readonly (readonly [string, number])[], counts: ReadonlyMap<string, number>, q: string) => {
    for (const [who, n] of named) {
      expect(counts.get(who), `${q}: ${who}`).toBe(n);
      expect(n, `${q}: ${who}`).toBeGreaterThan(1);
    }
    const least = Math.min(...named.map(([, n]) => n));
    const left = [...counts].filter(([who, n]) => n >= least && !named.some(([x]) => x === who));
    expect(left, q).toEqual([]);
  };

  it.each(every)("%s: with whom, from which ceremony and in which country", (_, { c, name }) => {
    const feed = careerFeed(c.slug, TODAY)!.data;

    const stars = new Map<string, number>();
    for (const r of feed.collaborations?.rows ?? []) for (const star of r.with.split(/, | and /)) stars.set(star, (stars.get(star) ?? 0) + 1);
    const withWhom = answer(c, /worked with most\?$/)!;
    expect(withWhom).toContain(`The Afrobeats Board lists ${feed.collaborations!.count} songs ${name} shares with `);
    const partners = withWhom.split(", the most with ")[1];
    if (partners) fair(ranked(partners), stars, "partners");
    else expect(withWhom).toMatch(new RegExp(`, and no star is on more than ${Math.max(...stars.values()) === 1 ? "one" : "\\w+"}\\.$`));

    const wins = new Map((feed.awards?.ceremonies ?? []).map((x) => [x.name, x.won] as const));
    const won = answer(c, /^How many awards has /);
    if (won) {
      expect(won).toContain(`As of ${longDay(c.readOn)}, ${name} has won ${feed.awards!.won} award`);
      const from = won.split("The most wins are from ")[1];
      if (from) fair(ranked(from), wins, "ceremonies");
      else expect(won).toMatch(/The win is from |No ceremony has given .+ more than one: the wins are from /);
    }

    const inCountries = answer(c, /^How many countries has /)!;
    expect(inCountries).toContain(`The Afrobeats Board counts ${feed.places!.shows} shows a report says were played`);
    const counts = new Map(feed.places!.continents.flatMap((x) => x.countries).map((x) => [x.name, x.shows] as const));
    const where = inCountries.split(", the most in ")[1]?.split(";")[0];
    if (where) fair(ranked(where).map(([who, n]) => [who.replace(/^the /, ""), n] as const), counts, "countries");

    // The songs two artists share are a floor: nobody can list the last one.
    for (const f of feed.faqs.collaborations.filter((x) => / have together\?$/.test(x.q))) {
      const star = new RegExp(`^What songs do ${name} and (.+) have together\\?$`).exec(f.q)![1];
      expect(f.a).toContain(`${name} and ${star} have at least ${stars.get(star)} songs together: `);
      expect(stars.get(star)).toBeGreaterThan(1);
    }
  });
});
