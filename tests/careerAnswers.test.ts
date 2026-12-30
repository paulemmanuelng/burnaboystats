import { describe, it, expect } from "vitest";
import { countryMeta, type AfroCert } from "../app/data/afrobeats";
import { careerCountry, careers, type Career, type CareerShow, type CareerSource } from "../app/data/careers";
import { careerStreams } from "../app/data/careerStreams";
import { careerFeed, type CareerBodies } from "../app/lib/boardFeeds/career";
import { artistFeed, certOut } from "../app/lib/boardFeeds/artist";
import { boardArtists, longDay, type BoardArtist } from "../app/lib/boardFeeds/shared";
import { careerFaqs, fullDate } from "../app/lib/boardFeeds/careerFaqs";
import { awardLabel, awardRank } from "../app/lib/awardName";
import { CAREER_PARTS, careerDate, ownShows } from "../app/lib/careerRecords";
import { inSentence } from "../app/lib/certCountry";
import { mostCertified } from "../app/lib/mostCertified";
import { cardinalWord, count, owner } from "../app/lib/plural";
import { withRows } from "./fixtures/careerRows";

/**
 * The questions on every artist's career pages (lib/boardFeeds/careerFaqs). An
 * assistant quotes one answer at a time, so each has to be true and complete
 * with nothing around it (22 Dec 2026).
 *
 * Each figure is worked out again here from the career file, the board's two
 * ledgers and the streams file, so nothing below holds a stream, and a day is
 * pinned wherever the answer moves with it. Where a rule needs particular rows
 * (three shows ahead, two albums level), the test brings its own: a show played
 * or a song certified next month moves the answers and never fails a test.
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
/** One title however a list spells it: “soso” and “Soso”, “Wait for U” and “Wait For U”. */
const bare = (title: string) => title.normalize("NFD").toLowerCase().replace(/[^\p{L}\p{N}]/gu, "");

const SOURCE: CareerSource = ["A source", "https://example.com/"];
/** The answers about somebody made up, from the lists a test gives. */
const madeUp = (lists: Partial<CareerBodies>, releases: BoardArtist["releases"] = []) => {
  const none = Object.fromEntries(CAREER_PARTS.map((part) => [part, null])) as CareerBodies;
  const file: Career = { slug: "nobody", readOn: TODAY, shows: [], biggest: [], awardSources: {}, awards: [], firsts: [] };
  const faqs = Object.values(careerFaqs({ name: "Nobody", fullName: "Nobody", releases, charts: [] }, file, { ...none, ...lists }, { today: TODAY, board: new Set() })).flat();
  return (q: RegExp) => faqs.find((f) => q.test(f.q))?.a;
};

describe("the career pages' answers stand alone", () => {
  it("covers the ten artists with a career file", () => {
    expect(all.length).toBeGreaterThanOrEqual(10);
    // The next file may be a shorter career: one album, no tour, no Grammy.
    for (const { c, name } of all) expect(faqsOf(c).length, name).toBeGreaterThan(10);
  });

  it.each(every)("%s: every answer names the artist, on any day, and never points at the page around it", (_, { c, name }) => {
    for (const day of DAYS) {
      const faqs = faqsOf(c, day);
      expect(new Set(faqs.map((f) => f.q)).size).toBe(faqs.length);
      for (const f of faqs) {
        expect(f.q, day).toContain(name);
        expect(f.a, `${day}: ${f.q}`).toContain(name);
        expect(f.a, f.q).toMatch(/\.$/);
        // A song's own title may say it (Tyla's “RIGHT NOW”): what stands in quotes is a name.
        expect(f.a.replace(/“[^”]*”/g, "“”"), f.q).not.toMatch(/\bthis (?:page|list|site|board)\b|\bon this\b|\bright now\b|\bstill to come\b/i);
        expect(f.a, f.q).not.toMatch(/undefined|null|NaN|\s{2}|,,|\(\)|\.\./);
        // No sentence stops on a word that needs the next one: a row cut short
        // (“mixing interviews with”) is a broken answer.
        expect(f.a, f.q).not.toMatch(/\b(?:with|and|of|the|a|an|to|in|on|for|by|from|as|at|or|its|his|her|their)[.;]/);
        // Burna Boy's “Born Winner” is a song: here too what stands in quotes is a name.
        expect(f.a.replace(/“[^”]*”/g, "“”"), f.q).not.toMatch(/\b(?:richer|winner|unofficial|fan-made)\b/i);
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
  /** The songs named as level with it, straight after a figure: "on 9 official
   *  charts (level with “A” and “B”)" → A and B; no bracket there, nobody. */
  const levelAfter = (words: string, figure: string) => {
    const [, rest] = words.split(figure);
    expect(rest, `${figure}: ${words}`).toBeDefined();
    const names = /^ \(level with (“[^”]+”(?:(?:, | and )“[^”]+”)*)\)/.exec(rest)?.[1] ?? "";
    return [...names.matchAll(/“([^”]+)”/g)].map(([, title]) => title);
  };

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

    // Certifications: the song certified in the most countries, never an album,
    // and the one the artist's own page names. Songs level with it are named,
    // never hidden: level on countries or, where no song has a second one, on
    // the award. With more than three level at the top, none is the biggest.
    const songs = mostCertified(a.releases.filter((r) => r.kind !== "Albums"), a.releases.length);
    const most = Math.max(...songs.map((r) => countriesOf(r.certs)));
    const highest = (r: (typeof songs)[number]) => [...r.certs].sort((x, y) => awardRank(y) - awardRank(x))[0];
    const [best, ...next] = songs.filter((r) => countriesOf(r.certs) === most);
    const level = next.filter((r) => most > 1 || awardRank(highest(r)) === awardRank(highest(best))).map((r) => r.title);
    const byCerts = led.get("certifications");
    if (byCerts) {
      expect(byCerts.title).toBe(best.title);
      expect(levelAfter(byCerts.words, most > 1 ? `certified in ${most} countries` : `${awardLabel(highest(best))} in ${inSentence(highest(best).c)}`)).toEqual(level);
      const page = artistFeed(a.slug)!.data.faqs.find((f) => /most certified song\?$/.test(f.q))?.a.all;
      if (page) expect(page).toContain(`“${best.title}”`);
    } else expect(level.length).toBeGreaterThan(2);

    // Streams: the first song of the Streaming page, on the day the songs were read.
    // With no song past 100 million there is no such page, and no such measure.
    const first = careerFeed(c.slug, TODAY)!.data.streaming?.groups[0].songs[0];
    const byStreams = led.get("Spotify streams");
    expect(Boolean(byStreams)).toBe(Boolean(first));
    if (first && byStreams) {
      expect(bare(byStreams.title)).toBe(bare(first.title));
      expect(byStreams.words).toContain(`streamed ${first.streams} times (read ${longDay(careerStreams[c.slug]!.updated)})`);
    }

    // Official charts: the longest list of them, and every song as long. Left
    // out only where more than three are, or where none of those leads by
    // anything else.
    const singles = a.charts.filter((r) => r.kind !== "Albums");
    const longest = Math.max(...singles.map((r) => r.entries.length));
    const top = singles.filter((r) => r.entries.length === longest).map((r) => bare(r.title));
    const byCharts = led.get("official charts");
    if (byCharts) {
      const others = levelAfter(byCharts.words, `on ${count(longest, "official chart", "official charts")}`);
      expect([byCharts.title, ...others].map(bare).sort()).toEqual([...top].sort());
    } else {
      expect(top.length).toBeGreaterThan(1);
      if (top.length <= 3) for (const other of [byCerts, byStreams]) if (other) expect(top).not.toContain(bare(other.title));
    }
  });

  it("is an artist's own song where that leads, which the shared-songs list never held", () => {
    const biggest = (c: Career) => bare(/ biggest song is “([^”]+)”/.exec(answer(c, /biggest song\?$/)!)![1]);
    const shared = (c: Career) => (c.songs ?? []).flatMap((x) => [x.title, ...(x.onBoard ?? [])]).map(bare);
    // Until 22 Dec 2026 the answer was the first shared song: “She Did It Again”
    // for Tyla, whose own “Water” leads by all three.
    expect(biggest(careers.tyla)).toBe("water");
    // And she isn't the only one whose biggest song is shared with nobody.
    expect(all.filter(({ c }) => !shared(c).includes(biggest(c))).length).toBeGreaterThan(1);
  });

  it("the day beside a song's streams is the songs' own, on both answers", () => {
    for (const { c } of all) {
      const said = answer(c, /most streamed song on Spotify\?$/);
      if (careerStreams[c.slug]!.songs.length === 0) expect(said, c.slug).toBeUndefined();
      else expect(said, c.slug).toContain(` streams (read ${longDay(careerStreams[c.slug]!.updated)}).`);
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

  it("two albums certified in as many countries: the heavier one is named, whichever is newer", () => {
    // Asake's two were level on 22 Dec 2026, and the answer had been the newer.
    const album = (title: string, date: string, certs: readonly AfroCert[]) => ({
      title,
      kind: "album" as const,
      date: careerDate(date),
      source: { name: SOURCE[0], url: SOURCE[1] },
      peaks: [],
      certs: certs.map((x) => ({ ...certOut(x, "NG"), country: countryMeta(x.c).name, flag: countryMeta(x.c).flag })),
    });
    const lighter = album("Lighter", "2024", [{ c: "UK", level: "Silver" }, { c: "NG", level: "Platinum" }]);
    const heavier = album("Heavier", "2022", [{ c: "UK", level: "Gold" }, { c: "NG", level: "Platinum" }]);
    const said = (...rows: ReturnType<typeof album>[]) => madeUp({ albums: { count: rows.length, eps: 0, rows } })(/most certified album\?$/);
    const words = "Nobody's most certified album is “Heavier” (2022), certified in 2 countries: the United Kingdom (Gold) and Nigeria (Platinum).";
    expect(said(lighter, heavier)).toBe(words);
    expect(said(heavier, lighter)).toBe(words);
    // A third country beats a heavier award.
    expect(said(heavier, album("Wider", "2020", [{ c: "UK", level: "Silver" }, { c: "NG", level: "Silver" }, { c: "FR", level: "Gold" }]))).toContain(" is “Wider” (2020), certified in 3 countries: ");
  });

  const FIRST_RELEASE = /\b(?:first|debut) (?:record|single|song|album|EP|release)\b/i;
  const SIGNING = /\bsign(?:s|ed) (?:to|with)\b/i;

  it.each(every)("%s: when the career started is the oldest first record or signing of the first year, in its row's own words", (_, { c, a, name }) => {
    const said = answer(c, /career start\?$/);
    const rows = careerFeed(c.slug, TODAY)!.data.timeline?.years.at(-1)?.rows ?? [];
    // Tyla's oldest row is a video taking off. No source for a start, no question.
    if (c.startUnsourced || rows.length === 0) return expect(said).toBeUndefined();
    const [, since, when, words] = /^(?:(.+) has been releasing music since|On the Afrobeats Board, .+ timeline starts in) ([^:]+): (.+)\.$/.exec(said!)!;
    const begun = rows.filter((r) => FIRST_RELEASE.test(r.claim) || SIGNING.test(r.claim));
    const oldest = (begun.length > 0 ? begun : rows).at(-1)!;
    expect(when).toBe(fullDate(oldest.date.iso));
    expect(bare(words)).toBe(bare(oldest.claim));
    // A signing isn't a release, so the sentence doesn't say it is one.
    expect(since).toBe(FIRST_RELEASE.test(oldest.claim) ? name : undefined);
    expect(said).not.toMatch(/\b\d+ years\b/);

    // A song or an album stands in quotation marks: every one the board has a
    // row for, and the three first songs it has none for.
    const titles = [...a.releases, ...a.charts, ...(c.songs ?? []), ...(c.albums ?? [])].map((r) => r.title).filter((x) => x.includes(" ") && x !== name);
    const outside = words.replace(/“[^”]*”/g, "“”");
    for (const title of ["Back When", "Mr Money", "Gucci Gang", ...titles]) expect(outside, title).not.toContain(title);
  });

  it("a career's start is dated by its year, and says a release only of a release", () => {
    /** One year's rows, newest first as the timeline has them. */
    const start = (rows: readonly (readonly [string, string])[], releases?: BoardArtist["releases"]) => {
      const year = Number(rows[0][0].slice(0, 4));
      const claims = rows.map(([date, claim]) => ({ date: careerDate(date), claim, source: { name: SOURCE[0], url: SOURCE[1] } }));
      return madeUp({ timeline: { count: rows.length, from: year, years: [{ year, rows: claims }] } }, releases)(/career start\?$/);
    };
    expect(start([["2001", "First record, with the church group"]])).toBe("Nobody has been releasing music since 2001: first record, with the church group.");
    // Not the newest row of the year, nor the oldest where that one is no start.
    expect(start([["2021-08", "First solo woman at No. 1"], ["2021-02", "Signs to a label"], ["2021-01", "Her debut EP topped a chart"], ["2021", "A video took off"]])).toBe(
      "Nobody has been releasing music since January 2021: her debut EP topped a chart.",
    );
    expect(start([["2018", "Signed to a label"]])).toBe("On the Afrobeats Board, Nobody's timeline starts in 2018: signed to a label.");
    // A song that opens the row keeps its capital and its quotation marks.
    expect(start([["2020", "“One Song” becomes a street hit"]])).toBe("On the Afrobeats Board, Nobody's timeline starts in 2020: “One Song” becomes a street hit.");
    expect(start([["2011", "“One Song”, the debut single"]])).toBe("Nobody has been releasing music since 2011: “One Song”, the debut single.");
    // A row that is a title and nothing else reads as one.
    expect(start([["2020-08", "One Song"]], [{ title: "One Song", kind: "Lead singles", certs: [{ c: "NG", level: "Gold" }] }])).toBe("On the Afrobeats Board, Nobody's timeline starts in August 2020: “One Song”.");
  });

  it.each(every)("%s: which African countries is asked from five on, and says at least", (_, { c }) => {
    const african = new Set(ownShows(c).filter((s) => careerCountry(s.c).continent === "Africa").map((s) => s.c)).size;
    const said = answer(c, /^Which African countries /);
    if (african < 5) expect(said).toBeUndefined();
    else expect(said).toContain(`has played in at least ${african} African countries: `);
  });
});

describe("the shows: played, called off and still ahead", () => {
  it.each(every)("%s: how many this year, asked from three on", (_, { c, name }) => {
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
  });

  // The rows here and in the next test are made up. They go through the feed,
  // which sorts the played ones from the rest.
  it("a new year has its question from the third show played in it, in January too", () => {
    // 2026 has it today, for Wizkid among others.
    expect(answer(careers.wizkid, /done in 2026\?$/)).toBeDefined();
    const festival = (date: string, event: string): CareerShow => ({ date, kind: "festival", event, city: "Lagos", c: "NG", sources: [SOURCE] });
    const headline = (date: string, venue: string, city: string, c: string): CareerShow => ({ date, kind: "headline", venue, city, c, sources: [SOURCE] });
    const january = [headline("2027-01-20", "Live Music Hall", "Cologne", "DE"), headline("2027-01-21", "Melkweg", "Amsterdam", "NL"), headline("2027-01-24", "La Cigale", "Paris", "FR")];
    const before = [festival("2026-12-24", "Flytime Fest"), headline("2026-10-02", "Eko Hotel", "Lagos", "NG")];
    const said = (played: readonly CareerShow[]) => withRows("ayra-starr", { readOn: "2027-01-25", shows: [...played, ...before] }, () => answer(careers["ayra-starr"], /^How many shows has .+ done in \d{4}\?$/, "2027-01-25"));
    expect(said([])).toBeUndefined();
    expect(said(january.slice(0, 2))).toBeUndefined();
    const words = "Ayra Starr has played at least 3 headline and festival shows in 2027, in 3 countries";
    const latest = "The latest was at La Cigale in Paris, France, on 24 January 2027. Only shows a report says were played are counted.";
    expect(said(january)).toBe(`${words}. ${latest}`);
    // A guest spot is beside the count, and one still ahead or called off is in neither.
    const others: CareerShow[] = [{ ...headline("2027-01-23", "Zenith", "Paris", "FR"), kind: "guest", event: "Somebody's night" }, { ...headline("2027-01-26", "Zenith", "Paris", "FR"), status: "upcoming" }, { ...headline("2027-01-22", "Zenith", "Paris", "FR"), status: "cancelled" }];
    expect(said([...january, ...others])).toBe(`${words}, plus 1 guest spot. ${latest}`);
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
      expect(said.split("; ").length, said).toBe(left.length > 2 ? 3 : 1);
    }
  });

  it("three shows ahead are kept apart by semicolons, and one or two read as they are", () => {
    const show = (date: string, kind: "festival" | "headline", name: string, city: string, c: string): CareerShow => ({ date, kind, ...(kind === "festival" ? { event: name } : { venue: name }), city, c, sources: [SOURCE] });
    const played = [show("2026-11-07", "festival", "A Festival", "Lagos", "NG"), show("2026-10-02", "headline", "Eko Hotel", "Lagos", "NG")];
    const ahead = [
      show("2026-12-24", "festival", "Flytime Fest", "Lagos", "NG"),
      show("2027-01-20", "headline", "Live Music Hall", "Cologne", "DE"),
      show("2027-01-21", "headline", "Melkweg", "Amsterdam", "NL"),
      show("2027-01-24", "headline", "La Cigale", "Paris", "FR"),
    ].map((s): CareerShow => ({ ...s, status: "upcoming" }));
    const next = (n: number, day = TODAY) => withRows("ayra-starr", { readOn: "2026-12-17", shows: [...ahead.slice(0, n), ...played] }, () => answer(careers["ayra-starr"], /next show\?$/, day));
    expect(next(1)).toBe("As of 17 December 2026, Ayra Starr's next show is Flytime Fest in Lagos, Nigeria, on 24 December 2026.");
    expect(next(2)).toBe("As of 17 December 2026, Ayra Starr's next shows are Flytime Fest in Lagos, Nigeria, on 24 December 2026 and at Live Music Hall in Cologne, Germany, on 20 January 2027.");
    // Each has two or three commas of its own. The first three are given, however many are listed.
    const three =
      "As of 17 December 2026, Ayra Starr's next shows are Flytime Fest in Lagos, Nigeria, on 24 December 2026; at Live Music Hall in Cologne, Germany, on 20 January 2027; and at Melkweg in Amsterdam, the Netherlands, on 21 January 2027.";
    expect(next(3)).toBe(three);
    expect(next(4)).toBe(three);
    // The day after the first of them, with no report of it in yet.
    expect(next(4, "2026-12-25")).toBe(
      "As of 25 December 2026, Ayra Starr's next shows are at Live Music Hall in Cologne, Germany, on 20 January 2027; at Melkweg in Amsterdam, the Netherlands, on 21 January 2027; and at La Cigale in Paris, France, on 24 January 2027.",
    );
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
    expect(withWhom).toContain(`The Afrobeats Board lists ${count(feed.collaborations!.count, "song", "songs")} ${name} shares with `);
    const partners = withWhom.split(", the most with ")[1];
    if (partners) fair(ranked(partners), stars, "partners");
    else expect(withWhom.endsWith(`, and no star is on more than ${cardinalWord(Math.max(...stars.values()))}.`), withWhom).toBe(true);

    const wins = new Map((feed.awards?.ceremonies ?? []).map((x) => [x.name, x.won] as const));
    const won = answer(c, /^How many awards has /);
    if (won) {
      expect(won).toContain(`As of ${longDay(c.readOn)}, ${name} has won ${feed.awards!.won} award`);
      const from = won.split("The most wins are from ")[1];
      if (from) fair(ranked(from), wins, "ceremonies");
      else expect(won).toContain(feed.awards!.won === 1 ? "The win is from " : `No ceremony has given ${name} more than ${cardinalWord(Math.max(...wins.values()))}: the wins are from `);
    }

    const inCountries = answer(c, /^How many countries has /)!;
    expect(inCountries).toContain(`The Afrobeats Board counts ${count(feed.places!.shows, "show", "shows")} a report says ${feed.places!.shows === 1 ? "was" : "were"} played`);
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

describe("the awards answer adds the honours to the wins (Paul, 30 Dec 2026: \"a total of his awards and honors\")", () => {
  it.each(every)("%s: the wins, then the honours of Brands and honours, and the two in all; the deals and the nominations in neither", (_, { c, name }) => {
    const won = c.awards.flatMap((x) => x.results).filter((r) => r.won).length;
    const honours = c.honours?.length ?? 0;
    const said = answer(c, /^How many awards has /);
    if (won === 0) {
      expect(said).toBeUndefined();
      return;
    }
    // The page's own lists: the Awards page's wins, and the honours under Brands and honours, apart from its deals.
    const feed = careerFeed(c.slug, TODAY)!.data;
    expect([feed.awards!.won, feed.brandsHonours?.honours.length ?? 0]).toEqual([won, honours]);
    const sentences = said!.split(/(?<=\.) (?=[A-Z])/);
    expect(sentences[0]).toMatch(new RegExp(`^As of [^,]+, ${name} has won ${count(won, "award", "awards")} and has `));
    expect(sentences[1]).toBe(`With ${honours > 0 ? `${count(honours, "honour", "honours")} as well` : "no honours listed"}, ${name} has ${count(won + honours, "award or honour", "awards and honours")} in all.`);
  });

  /** A made-up awards page: wins and nominations at one ceremony. */
  const awardsOf = (won: number, nominated: number) => ({
    count: won + nominated,
    won,
    nominated,
    ceremonies: [{ name: "Made-up Awards", won, nominated, results: Array.from({ length: won + nominated }, (_, i) => ({ year: 2020, category: `Category ${i + 1}`, won: i < won })) }],
  });
  const rows = (n: number, what: string) => Array.from({ length: n }, (_, i) => ({ date: careerDate("2020"), claim: `${what} ${i + 1}`, source: { name: SOURCE[0], url: SOURCE[1] } }));
  const brandsOf = (deals: number, honours: number) => ({ count: deals + honours, deals: rows(deals, "Deal"), honours: rows(honours, "Honour") });
  const said = (lists: Partial<CareerBodies>) => madeUp(lists)(/^How many awards has /)!.split(/(?<=\.) (?=[A-Z])/)[1];

  it("an artist with deals and no honour, or no Brands and honours at all, has the wins alone in all, and says there are no honours", () => {
    expect(said({ awards: awardsOf(3, 40), "brands-honours": brandsOf(9, 0) })).toBe("With no honours listed, Nobody has 3 awards and honours in all.");
    expect(said({ awards: awardsOf(3, 40) })).toBe("With no honours listed, Nobody has 3 awards and honours in all.");
  });

  it("one of each in the singular; the deals and the nominations count in none of it", () => {
    expect(said({ awards: awardsOf(1, 0) })).toBe("With no honours listed, Nobody has 1 award or honour in all.");
    expect(said({ awards: awardsOf(1, 12), "brands-honours": brandsOf(7, 1) })).toBe("With 1 honour as well, Nobody has 2 awards and honours in all.");
  });

  it("asks nothing of an artist with no win, whatever the honours", () => {
    expect(madeUp({ awards: awardsOf(0, 4), "brands-honours": brandsOf(0, 5) })(/^How many awards has /)).toBeUndefined();
  });
});
