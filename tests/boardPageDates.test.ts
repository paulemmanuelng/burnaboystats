import { readFileSync } from "node:fs";
import { join } from "node:path";
import { afterEach, describe, expect, it, vi } from "vitest";
import { COMMAND, FILE, RECIPE_FILE, artistDays, changedPages, format, rebuild, savedFile, siteNow, toDo, today } from "../scripts/page-dates-lib.mjs";
import { PAGE_WORDS_ON } from "../app/data/pageWordsOn";
import { updates } from "../app/data/updates";
import { compareStamp, compareView } from "../app/lib/boardFeeds/compare";
import { certCountryCodes, countrySlug } from "../app/lib/certCountry";
import { comparableArtists } from "../app/lib/certUnits";
import { allPairs, pairSlug } from "../app/lib/comparePairs";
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
      // An artist new to the file starts from his own page's day: the row is
      // there to check that day, not to set it.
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

  it("every country page the same, and their index the newest of them", () => {
    const days = certCountryCodes().map((code) => {
      const country = countrySlug(code);
      const due = later(file.countries[code]?.on, PAGE_WORDS_ON.countries);
      expect(sitemapDay(`/compare/in/${country}`), country).toBe(later(due, feedDay(`/compare/in/${country}`)));
      expect(compareView({ mode: "country", country }).seo.dataset!.dateModified, country).toBe(due);
      expect(compareStamp({ mode: "country", country }), country).toBe(due);
      return due;
    });
    expect(compareStamp({ mode: "country" })).toBe(later(...days));
    expect(sitemapDay("/compare/in")).toBe(later(...days, feedDay("/compare/in")));
  });

  afterEach(() => {
    vi.doUnmock("../app/data/pageWordsOn");
    vi.resetModules();
  });

  it("new words date every page of their kind, and none of the other", async () => {
    vi.resetModules();
    vi.doMock("../app/data/pageWordsOn", () => ({ PAGE_WORDS_ON: { ...PAGE_WORDS_ON, comparisons: "2099-01-02" } }));
    const { comparisonDay, countryDay } = await import("../app/lib/pageDates");
    expect(new Set(allPairs().map(([a, b]) => comparisonDay(a.slug, b.slug)))).toEqual(new Set(["2099-01-02"]));
    expect(certCountryCodes().map(countryDay)).toEqual(certCountryCodes().map((c) => later(file.countries[c]?.on, PAGE_WORDS_ON.countries)));
  });
});

/**
 * Every part of the answer those pages are drawn from, and whether the recipe
 * reads it. A new part has to join one list: a figure the page prints and the
 * recipe leaves out would change with no new date.
 */
describe("the recipe reads every figure the pages print", () => {
  const pairs: Any[] = allPairs().map(([a, b]) => compareView({ a: a.slug, b: b.slug }));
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
          "canonical, crumbs, modes, picker, showAllHref, showFewerHref, more, featured": "links and switches",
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
      { read: ["title", "format", "level", "units", "holders"], left: { "cover, letter": "its picture", "label, marker": "the award in words" } },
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
});
