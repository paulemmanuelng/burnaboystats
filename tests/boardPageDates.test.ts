import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COMMAND, FILE, RECIPE_FILE, artistDays, changedPages, format, rebuild, savedFile, siteNow, toDo, today } from "../scripts/page-dates-lib.mjs";
import { afrobeatsArtists, chartPageStamp, pageStamp } from "../app/data/afrobeats";
import { careerFor } from "../app/data/careers";
import { careerStreams } from "../app/data/careerStreams";
import { PAGE_WORDS_ON } from "../app/data/pageWordsOn";
import { CERTS_STAMP, TARGETED_REGISTER_READS } from "../app/data/certifications";
import { liveChartsUpdated } from "../app/data/liveCharts";
import { LIVE_BOARDS } from "../app/data/liveBoards";
import { updates } from "../app/data/updates";
import { boardFeed, boardIndex } from "../app/lib/boardFeeds/board";
import { chartsFeed } from "../app/lib/boardFeeds/charts";
import { liveFeed } from "../app/lib/boardFeeds/live";
import { compareStamp, compareView } from "../app/lib/boardFeeds/compare";
import { boardArtistBySlug } from "../app/lib/boardFeeds/shared";
import { CAREER_PARTS } from "../app/lib/careerRecords";
import { certCountryCodes, countrySlug } from "../app/lib/certCountry";
import { comparableArtists } from "../app/lib/certUnits";
import { allPairs, pairSlug } from "../app/lib/comparePairs";
import { countryFigures } from "../app/lib/pageFigures";
import { lastModFor } from "../app/lib/routeStamps";

/**
 * A comparison and a country page are dated by the day their own figures last
 * changed (app/lib/pageDates.ts). app/data/boardPageDates.json keeps that day
 * beside a code made from the figures, and this file holds it to the site:
 * change an award and don't run the script, and the first test below fails with
 * what to run, what to move by hand and what to commit.
 *
 * The stats robot runs this suite four times a day before it publishes. Nothing
 * here may read a figure it writes (app/lib/pageFigures.ts), nor write to the
 * repository, nor take more than a few seconds.
 */

type Any = any;
const { text, file }: { text: string; file: Any } = savedFile();
const now: Any = await siteNow();
const ownDays: Any = await artistDays();
/** The site as it stands, as the file would hold it just after the script ran.
 *  The tests that change something start from this and not from the file, so an
 *  award whose dates are still to do fails the first test and no other. */
const settled: Any = rebuild({ recipe: now.recipe, comparisons: {}, countries: {}, artists: {} }, now, { day: "2026-12-12", ownDays });

const later = (...days: (string | undefined)[]) => days.filter(Boolean).sort().at(-1)!;
const swept = afrobeatsArtists.filter((a) => a.swept);
const index = boardIndex().data;
const indexDay = (path: string) => index.pages.find((p) => p.path === path)?.lastModified;
/** The row for a Career Records page: the hub's, or a part's if it has one. */
const careerWords = (words: Any, part: string | null): string | undefined => words[part ? `career/${part}` : "career"];
const key = (a: string, b: string) => [a, b].sort().join("-vs-");
const source = (path: string) => readFileSync(join(process.cwd(), path), "utf8").split("\n");

/** The site with one more award for one artist, while `check` runs. */
async function withAnotherAward<T>(slug: string, code: string, check: () => T | Promise<T>): Promise<T> {
  const releases = comparableArtists.find((a) => a.slug === slug)!.releases as Any[];
  releases.push({ ...releases[0], title: "A song only this test knows", isFeature: false, certs: [{ c: code, level: "Gold" }] });
  try {
    return await check();
  } finally {
    releases.pop();
  }
}

describe(`${FILE} matches the site`, () => {
  it("every comparison, country page and artist: if this fails, its message says what to run and what to commit", () => {
    const left = toDo(file, now, ownDays, today());
    if (left) throw new Error(`\n\n${left}\n`);
  });

  it("holds every page once, as the script writes them", () => {
    const n = comparableArtists.length;
    expect(Object.keys(file.comparisons)).toHaveLength((n * (n - 1)) / 2);
    expect(Object.keys(file.countries).sort()).toEqual(certCountryCodes().sort());
    expect(Object.keys(file.artists).sort()).toEqual(comparableArtists.map((a) => a.slug).sort());
    expect(format(file), `run: ${COMMAND}`).toBe(text);
  });

  it("the codes don't depend on how this computer sorts titles", async () => {
    // The checks and the robot run on another version of Node than a Mac may,
    // and two versions can order "Àdúgbò" and "Agolo" differently. With titles
    // and names sorted backwards the site must still give the same codes.
    // Country codes keep their order: every version puts "DE" before "IT", and
    // that order settles which of two level countries a comparison shows.
    const compare = String.prototype.localeCompare;
    const isCode = (s: string) => /^[A-Z]{2,3}$/.test(s);
    String.prototype.localeCompare = function (that: string) {
      const self = String(this);
      return (self < that ? 1 : self > that ? -1 : 0) * (isCode(self) && isCode(that) ? -1 : 1);
    };
    try {
      expect(await siteNow()).toEqual(now);
    } finally {
      String.prototype.localeCompare = compare;
    }
  });
});

describe("an award dates the pages that print it, and no others", () => {
  // Until 22 Dec 2026 it dated every country its artist is certified in.
  it.each([
    ["oxlade", "NG"],
    ["burna-boy", "US"],
  ])("%s, one more in %s", async (slug, code) => {
    const changed = await withAnotherAward(slug, code, async () => changedPages(settled, await siteNow()));
    expect(changed.artists).toEqual([slug]);
    expect(changed.countries).toEqual([code]);
    expect(changed.comparisons).toEqual(comparableArtists.filter((a) => a.slug !== slug).map((a) => key(a.slug, slug)).sort());
    // And the site is as it was.
    expect(await siteNow()).toEqual(now);
  });
});

describe("a chart row or an award win dates the comparisons whose answers count it, and nothing else (23 Dec 2026)", () => {
  const charts = (slug: string) => boardArtistBySlug(slug)!.charts as Any[];
  const wins = (slug: string) => careerFor(slug)!.awards[0].results as Any[];
  const hasAwards = (slug: string) => (careerFor(slug)?.awards ?? []).some((a) => a.results.length > 0);
  /** The artist's comparisons, less Burna Boy's, which ask nothing. */
  const asked = (slug: string, kept: (other: string) => boolean = () => true) =>
    comparableArtists.flatMap((a) => (![slug, "burna-boy"].includes(a.slug) && kept(a.slug) ? [key(a.slug, slug)] : [])).sort();
  /** Adds to a list, and says how to take it out again. */
  const add = (list: Any[], item: Any) => {
    list.push(item);
    return () => void list.pop();
  };
  const row = (peak: number) => ({ title: "A song only this test knows", kind: "Singles", cover: null, entries: [{ c: "NG", peak }] });

  it.each<[string, () => () => void, string[]]>([
    ["a chart row", () => add(charts("oxlade"), row(40)), asked("oxlade")],
    [
      "a row that goes to No. 1, with no row more",
      () => {
        const entry = charts("oxlade").flatMap((r) => r.entries).find((e) => e.peak !== 1);
        const was = entry.peak;
        entry.peak = 1;
        return () => void (entry.peak = was);
      },
      asked("oxlade"),
    ],
    ["an award win: only beside an artist who has award rows too", () => add(wins("asake"), { ...wins("asake")[0], won: true }), asked("asake", hasAwards)],
    ["a nomination, which no answer counts", () => add(wins("asake"), { ...wins("asake")[0], won: false }), []],
    ["a chart row of Burna Boy's, whose comparisons ask nothing", () => add(charts("burna-boy"), row(40)), []],
    [
      "every artist's streams, which the stats robot reads four times a day",
      () => {
        const all = Object.values(careerStreams) as Any[];
        const was = all.map((s) => ({ ...s }));
        for (const s of all) Object.assign(s, { total: s.total * 3, updated: "2099-01-02" });
        return () => all.forEach((s, i) => Object.assign(s, was[i]));
      },
      [],
    ],
  ])("%s", async (_, change, due) => {
    const undo = change();
    try {
      expect(changedPages(settled, await siteNow())).toEqual({ comparisons: due, countries: [], artists: [] });
    } finally {
      undo();
    }
  });
});

describe("the message the next person to change an award gets", () => {
  const DAY = "2099-01-02";
  const message = (slug: string, code: string) => withAnotherAward(slug, code, async () => toDo(settled, await siteNow(), ownDays, DAY));

  it("names the command, the file to commit, the pages, and the line of AFROBEATS_EDITED_ON to move", async () => {
    const said = await message("ckay", "FR");
    expect(said).toContain(`1. Run \`${COMMAND}\``);
    expect(said).toContain(`Commit ${FILE} in the same pull request`);
    expect(said).toContain(`The figures changed on ${comparableArtists.length - 1} comparisons, 1 country page and 1 artist's plaque list`);
    expect(said).toContain("Country pages: FR");
    expect(said).toContain("Artists: ckay");
    const [, line, was, becomes] = said.match(/app\/data\/afrobeats\.ts, line (\d+), in AFROBEATS_EDITED_ON: change `(.+?)` to `(.+?)`/)!;
    expect(source("app/data/afrobeats.ts")[Number(line) - 1].trim()).toBe(was);
    expect(was).toMatch(/^ckay: "\d{4}-\d{2}-\d{2}",/);
    expect(becomes).toBe(`ckay: "${DAY}",`);
  });

  it("for Burna Boy, whose plaques are certifications.ts's, names that file's line", async () => {
    const said = await message("burna-boy", "FR");
    const [, line, was] = said.match(/app\/data\/certifications\.ts, line (\d+): change `(.+?)` to "2099-01-02"/)!;
    expect(source("app/data/certifications.ts")[Number(line) - 1].trim()).toBe(was);
    expect(was).toMatch(/^export const CERTS_EDITED_ON = "\d{4}-\d{2}-\d{2}";/);
  });

  it("for an artist with no line there yet, says to add one", () => {
    const row = { on: "2026-12-12", figures: "1" };
    const said = toDo(
      { ...settled, artists: { ...settled.artists, "new-artist": row } },
      { ...now, artists: { ...now.artists, "new-artist": "2" } },
      { ...ownDays, "new-artist": "2026-12-12" },
      DAY,
    );
    const [, line] = said.match(/app\/data\/afrobeats\.ts: add `"new-artist": "2099-01-02",` to AFROBEATS_EDITED_ON, which closes on line (\d+)/)!;
    expect(source("app/data/afrobeats.ts")[Number(line) - 1]).toBe("};");
  });

  it("still asks for the artist's own day once the file is written, and for nothing once both are", async () => {
    await withAnotherAward("ckay", "FR", async () => {
      const site = await siteNow();
      const written = rebuild(settled, site, { day: DAY, ownDays });
      const said = toDo(written, site, ownDays, DAY);
      expect(said).toContain("in AFROBEATS_EDITED_ON: change");
      expect(said).not.toContain(COMMAND);
      expect(toDo(written, site, { ...ownDays, ckay: DAY }, DAY)).toBe("");
      // A read moves verifiedOn, which pageStamp takes too; a day too early is no day.
      expect(toDo(written, site, { ...ownDays, ckay: "2099-01-01" }, DAY)).not.toBe("");
    });
  });

  it("for a new recipe, asks for --recipe and says what to do if an award changed as well", () => {
    const said = toDo(settled, { ...now, recipe: "another", comparisons: { ...now.comparisons, "asake-vs-tyla": "moved" } }, ownDays, DAY);
    expect(said).toContain(`${RECIPE_FILE}, the recipe for the codes in ${FILE}, changed.`);
    expect(said).toContain(`1. Run \`${COMMAND} --recipe\``);
    expect(said).toContain(`If an award or another figure changed in the same branch, put ${RECIPE_FILE} back first`);
    // It must not blame the pages: every code moves with a recipe.
    expect(said).not.toContain("The figures changed on");
  });
});

describe("the script", () => {
  const DAY = "2026-12-30";
  const row = (on: string, figures: string) => ({ on, figures });
  const was = {
    recipe: "first",
    comparisons: { "a-vs-b": row("2026-12-12", "1"), "a-vs-c": row("2026-12-13", "2"), "a-vs-gone": row("2026-12-14", "3") },
    countries: { FR: row("2026-12-15", "4"), US: row("2026-12-16", "5") },
    artists: { a: row("2026-12-17", "6"), b: row("2026-12-18", "7") },
  };
  const ownDays = { a: "2026-12-17", b: "2026-12-18", c: "2026-12-19" };

  it("gives today to the pages whose figures changed and to new ones, and leaves the rest", () => {
    const site = {
      recipe: "first",
      comparisons: { "a-vs-b": "1 changed", "a-vs-c": "2", "b-vs-c": "new" },
      countries: { FR: "4", US: "5" },
      artists: { a: "6 changed", b: "7", c: "new" },
    };
    expect(rebuild(was, site, { day: DAY, ownDays })).toEqual({
      recipe: "first",
      comparisons: { "a-vs-b": row(DAY, "1 changed"), "a-vs-c": row("2026-12-13", "2"), "b-vs-c": row(DAY, "new") },
      countries: { FR: row("2026-12-15", "4"), US: row("2026-12-16", "5") },
      // An artist new to the file starts from the artist's own page's day: the
      // row is there to check that day, not to set it.
      artists: { a: row(DAY, "6 changed"), b: row("2026-12-18", "7"), c: row("2026-12-19", "new") },
    });
  });

  const recipeSite = {
    recipe: "second",
    comparisons: { "a-vs-b": "x1", "a-vs-c": "x2", "a-vs-gone": "x3" },
    countries: { FR: "x4", US: "x5" },
    artists: { a: "x6", b: "x7" },
  };

  it("--recipe writes every code again and moves no day", () => {
    const next = rebuild(was, recipeSite, { day: DAY, ownDays, recipe: true });
    expect(next.recipe).toBe("second");
    for (const kind of ["comparisons", "countries", "artists"] as const)
      for (const [page, r] of Object.entries(was[kind])) expect(next[kind][page], page).toEqual(row(r.on, (recipeSite[kind] as Any)[page]));
    expect(JSON.stringify(next)).not.toContain(DAY);
  });

  it("refuses each way what the other is for: neither can hide a change", () => {
    // Without --recipe, a new recipe would date every page today.
    expect(() => rebuild(was, recipeSite, { day: DAY, ownDays })).toThrow(`run ${COMMAND} --recipe, which moves no day`);
    // With it, a changed award would keep its pages' old day.
    expect(() => rebuild(was, { ...recipeSite, recipe: "first" }, { day: DAY, ownDays, recipe: true })).toThrow(`run ${COMMAND}, without --recipe`);
  });
});

describe("the pages carry the later of two days: their figures' and their kind's new words", () => {
  const feedDay = (path: string) => later(...updates.filter((u) => u.href === path || u.href.startsWith(`${path}/`)).map((u) => u.date));
  const sitemapDay = (path: string) => lastModFor(path)!.toISOString().slice(0, 10);

  it("every comparison: its sitemap row, its Dataset and its feed", () => {
    for (const [a, b] of allPairs()) {
      const path = `/compare/${pairSlug(a, b)}`;
      const due = later(file.comparisons[key(a.slug, b.slug)]?.on, PAGE_WORDS_ON.comparisons);
      expect(sitemapDay(path), path).toBe(later(due, feedDay(path)));
      expect(compareView({ a: a.slug, b: b.slug }).seo.dataset!.dateModified, path).toBe(due);
      expect(compareStamp({ a: a.slug, b: b.slug }), path).toBe(due);
      expect(compareStamp({ a: b.slug, b: a.slug, ng: "1" }), `${path}, the other way round`).toBe(due);
    }
  });

  it("every country page the same", () => {
    for (const code of certCountryCodes()) {
      const country = countrySlug(code);
      const due = later(file.countries[code]?.on, PAGE_WORDS_ON.countries);
      expect(sitemapDay(`/compare/in/${country}`), country).toBe(later(due, feedDay(`/compare/in/${country}`)));
      expect(compareView({ mode: "country", country }).seo.dataset!.dateModified, country).toBe(due);
      expect(compareStamp({ mode: "country", country }), country).toBe(due);
    }
  });

  it("the index of the country pages: the newest of their figures' days, or its own new words", () => {
    const due = later(...certCountryCodes().map((code) => file.countries[code]?.on), PAGE_WORDS_ON.countryIndex);
    expect(compareStamp({ mode: "country" })).toBe(due);
    expect(sitemapDay("/compare/in")).toBe(later(due, feedDay("/compare/in")));
  });

  it("an artist's page and their charts page: their chart rows' day, or their own new words", () => {
    expect(swept.length).toBeGreaterThan(15);
    for (const a of swept) {
      const [page, charts] = [`/afrobeats/${a.slug}`, `/afrobeats/${a.slug}/charts`];
      const due = later(chartPageStamp(a), PAGE_WORDS_ON.artists, feedDay(page));
      expect(sitemapDay(page), page).toBe(due);
      expect(indexDay(page), page).toBe(due);
      if (a.charts.length === 0) continue;
      const chartsDue = later(chartPageStamp(a), PAGE_WORDS_ON.charts, feedDay(charts));
      expect(sitemapDay(charts), charts).toBe(chartsDue);
      expect(indexDay(charts), charts).toBe(chartsDue);
      expect(chartsFeed(a.slug)!.data.lastModified, charts).toBe(chartsDue);
    }
  });

  it("a live page: its snapshot's day, or its new words", () => {
    expect(LIVE_BOARDS.length).toBeGreaterThan(15);
    for (const b of LIVE_BOARDS) {
      const path = `/afrobeats/${b.slug}/live`;
      const due = later(b.updated, PAGE_WORDS_ON.live, feedDay(path));
      expect(sitemapDay(path), path).toBe(due);
      expect(indexDay(path), path).toBe(due);
      expect(liveFeed(b.slug)!.data.lastModified, path).toBe(later(b.updated, PAGE_WORDS_ON.live));
      // The figures' day is the snapshot's, whatever the page says.
      expect(liveFeed(b.slug)!.dataAsOf, path).toBe(b.updated);
    }
  });

  it("the Board: the newest of its artists' and register reads' days, or its new words", () => {
    const due = later(...swept.map(pageStamp), CERTS_STAMP, ...TARGETED_REGISTER_READS.map((r) => r.on), PAGE_WORDS_ON.board, feedDay("/afrobeats"));
    expect(sitemapDay("/afrobeats")).toBe(due);
    expect(indexDay("/afrobeats")).toBe(due);
    expect(boardFeed().data.lastModified).toBe(due);
  });

  it("Burna Boy's three pages: this site's own page's day, or FaveIQ's new words, which move nothing here", () => {
    for (const [path, ownPage, words] of [
      ["/afrobeats/burna-boy", "/certifications", PAGE_WORDS_ON.artists],
      ["/afrobeats/burna-boy/charts", "/records/charts", PAGE_WORDS_ON.charts],
      ["/afrobeats/burna-boy/live", "/live-charts", PAGE_WORDS_ON.live],
    ])
      expect(indexDay(path), path).toBe(later(sitemapDay(ownPage), words));
    expect(chartsFeed("burna-boy")!.data.lastModified).toBe(indexDay("/afrobeats/burna-boy/charts"));
    expect(liveFeed("burna-boy")!.data.lastModified).toBe(later(liveChartsUpdated, PAGE_WORDS_ON.live));
    // tests/sitemapEvidence.test.ts holds the three pages here to their own days.
  });

  it("every Career Records page: the day the career was read, or its new words", () => {
    expect(index.careerPages.length).toBeGreaterThan(100);
    for (const p of index.careerPages) expect(p.lastModified, p.path).toBe(later(careerFor(p.slug)!.readOn, careerWords(PAGE_WORDS_ON, p.part)));
    // A row for a part that doesn't exist would date nothing.
    const parts = Object.keys(PAGE_WORDS_ON).filter((k) => k.startsWith("career/"));
    expect(parts.filter((k) => !(CAREER_PARTS as readonly string[]).includes(k.slice("career/".length)))).toEqual([]);
  });

  afterEach(() => {
    vi.doUnmock("../app/data/pageWordsOn");
    vi.resetModules();
  });

  it.each(Object.keys(PAGE_WORDS_ON))("new words for %s date every page of that kind, and no page of another", async (kind) => {
    vi.resetModules();
    const words = { ...PAGE_WORDS_ON, [kind]: "2099-01-02" };
    vi.doMock("../app/data/pageWordsOn", () => ({ PAGE_WORDS_ON: words }));
    const { artistDay, boardDay, careerDay, chartsDay, comparisonDay, countryDay, countryIndexDay, liveDay } = await import("../app/lib/pageDates");
    const codes = certCountryCodes();
    expect(allPairs().map(([a, b]) => comparisonDay(a.slug, b.slug))).toEqual(
      allPairs().map(([a, b]) => later(file.comparisons[key(a.slug, b.slug)]?.on, words.comparisons)),
    );
    expect(codes.map(countryDay)).toEqual(codes.map((c) => later(file.countries[c]?.on, words.countries)));
    expect(countryIndexDay()).toBe(later(...codes.map((c) => file.countries[c]?.on), words.countryIndex));
    expect(swept.map(artistDay)).toEqual(swept.map((a) => later(chartPageStamp(a), words.artists)));
    expect(swept.map(chartsDay)).toEqual(swept.map((a) => later(chartPageStamp(a), words.charts)));
    // A snapshot's day or its minute, before the words' day, on it and after it.
    for (const built of ["2026-11-30", "2026-11-30T23:12Z", words.live, `${words.live}T06:00Z`, "2100-01-01"]) expect(liveDay(built), built).toBe(later(built, words.live));
    for (const figures of ["2026-11-30", words.board, "2100-01-01"]) expect(boardDay(figures), figures).toBe(later(figures, words.board));
    const parts = [null, ...CAREER_PARTS];
    expect(parts.map((part) => careerDay("2026-12-17", part))).toEqual(parts.map((part) => later("2026-12-17", careerWords(words, part))));
  });

  it("every page and feed asks for its own kind's day: here each kind's words are newer than any figure", async () => {
    // The tests above read today's figures, and those are soon as new as the
    // words: a live snapshot's always are. A page that forgot its words would
    // then give the right day by luck.
    vi.resetModules();
    const words: Any = Object.fromEntries(Object.keys(PAGE_WORDS_ON).map((kind, i) => [kind, `2099-01-${10 + i}`]));
    vi.doMock("../app/data/pageWordsOn", () => ({ PAGE_WORDS_ON: words }));
    const board = await import("../app/lib/boardFeeds/board");
    const { artistFeed } = await import("../app/lib/boardFeeds/artist");
    const { chartsFeed } = await import("../app/lib/boardFeeds/charts");
    const { liveFeed } = await import("../app/lib/boardFeeds/live");
    const { lastModFor } = await import("../app/lib/routeStamps");

    const rowOf: Record<string, string> = {
      board: "board",
      artist: "artists",
      "artist-charts": "charts",
      "artist-live": "live",
      pair: "comparisons",
      country: "countries",
      "country-index": "countryIndex",
    };
    const { pages, careerPages } = board.boardIndex().data;
    for (const [kind, row] of Object.entries(rowOf))
      expect([...new Set(pages.filter((p) => p.kind === kind).map((p) => p.lastModified))], kind).toEqual([words[row]]);
    // A kind of page with no row takes nobody else's.
    for (const p of pages.filter((x) => !rowOf[x.kind])) expect(p.lastModified < "2099", p.path).toBe(true);
    for (const p of careerPages) expect(p.lastModified, p.path).toBe(later(careerFor(p.slug)!.readOn, careerWords(words, p.part)));

    expect(board.boardFeed().data.lastModified).toBe(words.board);
    for (const slug of ["burna-boy", "rema"]) {
      expect(artistFeed(slug)!.data.lastModified, slug).toBe(words.artists);
      expect(chartsFeed(slug)!.data.lastModified, slug).toBe(words.charts);
      expect(liveFeed(slug)!.data.lastModified, slug).toBe(words.live);
    }
    // Burna Boy's own pages on this site ask nothing, so FaveIQ's words never date them.
    for (const path of ["/certifications", "/records/charts", "/live-charts"]) expect(lastModFor(path)!.getUTCFullYear(), path).toBeLessThan(2099);
  });
});

/**
 * Every part of the answer those pages are drawn from, and whether the recipe
 * reads it. A new part has to join one list: a figure the page prints and the
 * recipe leaves out would change with no new date.
 */
describe("the recipe reads every figure the pages print", () => {
  // At its own address, where it asks and answers.
  const pairs: Any[] = allPairs().map(([a, b]) => compareView({ a: a.slug, b: b.slug }, { path: `/compare/${pairSlug(a, b)}`, pairTitle: `${a.name} vs ${b.name}` }));
  const countries: Any[] = certCountryCodes().map((code) => compareView({ mode: "country", country: countrySlug(code) }).country);
  const lines = pairs.flatMap((v) => v.rows.flatMap((r: Any) => [r.a, r.b].filter(Boolean)));
  const programs = countries.flatMap((c) => c.programs);

  const PARTS: [string, object[], { read: string[]; left: Record<string, string> }][] = [
    [
      "a comparison's answer",
      pairs,
      {
        read: ["state", "sides", "rows", "collapsed"],
        left: {
          "lead, summary, words, notes, share, seo, nigeria, features": "sums and sentences made from the figures read",
          faqs: "sentences made from the figures read, and from two things that date nothing: streams, which move every day, and the day of a read",
          "canonical, crumbs, modes, picker, showAllHref, showFewerHref, more, featured, faqLinks": "links and switches",
          method: "how it is counted, for the whole board",
          country: "a country page's part",
        },
      },
    ],
    [
      "one side of a comparison",
      pairs.flatMap((v) => [v.sides.a, v.sides.b]),
      { read: ["total", "pricedPlaques", "excludedPlaques", "countries", "nigeria"], left: { "name, artist": "who it is", plaquesHeld: "priced and unpriced added up" } },
    ],
    [
      "a row of a comparison",
      pairs.flatMap((v) => v.rows),
      { read: ["country", "program", "a", "b"], left: { "name, flag, body, contested, href, programShort": "the country's name, its body's and its link" } },
    ],
    ["one side of a row", lines, { read: ["units", "releases", "counted", "top", "caveat", "vintage", "assumed", "historic", "notCounted"], left: { reason: "why it is not priced, in words" } }],
    ["what is folded under a comparison", pairs.flatMap((v) => v.collapsed), { read: ["side", "countries", "units", "notCounted"], left: { artist: "who it is" } }],
    [
      "a country page",
      countries,
      {
        read: ["units", "counted", "notCounted", "plaques", "shared", "artists", "programs", "biggest", "moreAtCut", "words"],
        left: {
          "kind, code, slug, name, flag, body, inSentence, changeHref": "the country's names and link",
          "pricing, copy, share": "sentences and sums made from the figures read",
          roster: "how many artists the whole board has",
        },
      },
    ],
    ["a table of a country page", programs, { read: ["program", "counted", "units", "plaques", "single", "album", "lines"], left: { name: "its body's name", head: "a sentence made from the figures read" } }],
    [
      "an artist's line on a country page",
      programs.flatMap((p) => p.lines),
      { read: ["artist", "units", "counted", "notCounted", "plaques", "top"], left: { place: "the order of the units", ownProgram: "whether the line's table is a programme's" } },
    ],
    [
      "a record a country page lists",
      countries.flatMap((c) => c.biggest),
      { read: ["title", "format", "level", "units", "marker", "holders"], left: { "cover, letter": "its picture", label: "the award in words" } },
    ],
  ];

  it.each(PARTS)("%s", (name, seen, { read, left }) => {
    expect(seen.length).toBeGreaterThan(0);
    const known = new Set([...read, ...Object.keys(left).flatMap((k) => k.split(", "))]);
    const fresh = [...new Set(seen.flatMap((x) => Object.keys(x)))].filter((k) => !known.has(k));
    expect(
      fresh,
      `new in ${name}: if the page prints it and people keep it, add it to ${RECIPE_FILE}, list it here as read and run ${COMMAND} --recipe; ` +
        "if it is a link, a sentence, a count of the whole board or the stats robot's figure, list it here as left out",
    ).toEqual([]);
  });

  it("every record a country page lists or names, and no other", () => {
    for (const c of countries)
      expect(countryFigures(c.code).records.map((r) => r.award[0]).sort(), c.code).toEqual(
        [...c.biggest.map((r: Any) => r.title), ...(c.moreAtCut?.titles ?? [])].sort(),
      );
  });

  it.each([
    ["issuer", (_: Any, cert: Any) => Object.assign(cert, { body: "Another issuer", source: "label" })],
    ["guest credit", (release: Any) => Object.assign(release, { isFeature: !release.isFeature })],
  ] as const)("a new %s on a record a country page lists: the first of them and the last", (_, change) => {
    // The last is often level with records the page only names, and is read no
    // less for it. The change is made in the data, looked for on the page, and
    // has to be in the page's code wherever the page prints it.
    const printed = (code: string) => JSON.stringify((compareView({ mode: "country", country: countrySlug(code) }).country as Any).biggest);
    const code = (c: string) => JSON.stringify(countryFigures(c));
    const missed: string[] = [];
    let seen = 0;
    for (const c of countries) {
      const [page, figures] = [printed(c.code), code(c.code)];
      for (const row of new Set<Any>([c.biggest[0], c.biggest.at(-1)].filter(Boolean))) {
        const artist = comparableArtists.find((a) => a.name === row.holders[0].name)!;
        const release: Any = artist.releases.find((r) => r.title === row.title && r.certs.some((x) => x.c === c.code))!;
        const cert: Any = release.certs.find((x: Any) => x.c === c.code && x.level === row.level);
        const was = [{ ...release }, { ...cert }];
        change(release, cert);
        try {
          if (printed(c.code) === page) continue;
          seen += 1;
          if (code(c.code) === figures) missed.push(`${c.code}: ${row.title}`);
        } finally {
          for (const [now, then] of [[release, was[0]], [cert, was[1]]]) {
            for (const k of Object.keys(now)) if (!(k in then)) delete now[k];
            Object.assign(now, then);
          }
        }
      }
    }
    expect(missed, "the page prints it and the recipe leaves it out").toEqual([]);
    expect(seen).toBeGreaterThan(certCountryCodes().length / 2);
  });
});
