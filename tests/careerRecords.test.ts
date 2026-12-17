import { describe, it, expect } from "vitest";

import { GET as artistRoute } from "../app/api/v1/board/[artist]/route";
import { GET as careerRoute } from "../app/api/v1/board/[artist]/career/route";
import { careerCountry, careerFor, careers, type Career } from "../app/data/careers";
import { revenueShows, revenueStands } from "../app/data/tourRevenue";
import { afrobeatsArtists } from "../app/data/afrobeats";
import { ceremonies } from "../app/data/awards";
import { bigShowFigures, careerDate, careerPartsOf, careerTotals, runWhen } from "../app/lib/careerRecords";
import { careerFeed } from "../app/lib/boardFeeds/career";
import { boardArtists } from "../app/lib/boardFeeds/shared";
import { standDays } from "../app/lib/multiNightRuns";

/**
 * The career records (data/careers.ts) and their feed
 * (lib/boardFeeds/career.ts): what a row has to carry, what the figures add up
 * to, and the orders round 16 asks for. boardFeeds.test.tsx holds the body to
 * the schema the feeds serve.
 */

const all = Object.values(careers);
const req = (path: string) => new Request(`https://burnaboystats.com${path}`);
const params = (artist: string) => ({ params: Promise.resolve({ artist }) });
const shape = /^\d{4}(-(0[1-9]|1[0-2])(-(0[1-9]|[12]\d|3[01]))?)?$/;
const key = (d: string) => `${d}${"-00".repeat(3 - d.split("-").length)}`;

const everySource = (c: Career) => [...c.shows.flatMap((s) => s.sources), ...Object.values(c.awardSources), ...c.firsts.map((f) => f.source)];

describe("career records: the rows", () => {
  it("belong to an artist on the board, under the artist's own slug", () => {
    for (const [slug, c] of Object.entries(careers)) {
      expect(c.slug).toBe(slug);
      expect(boardArtists.map((a) => a.slug)).toContain(slug);
    }
    // An object's own names only: no artist is called this.
    expect(careerFor("constructor")).toBeUndefined();
  });

  it("every row names a source, by a name and an https address", () => {
    for (const c of all) {
      for (const s of c.shows) expect(s.sources.length, `${s.date} ${s.city}`).toBeGreaterThan(0);
      for (const a of c.awards) for (const r of a.results) expect(r.from.length, `${a.ceremony} ${r.year} ${r.category}`).toBeGreaterThan(0);
      for (const [name, url] of everySource(c)) {
        expect(name.trim(), url).not.toBe("");
        expect(new URL(url).protocol, url).toBe("https:");
      }
    }
  });

  it("the award rows' source keys all exist, and no source is left unused", () => {
    for (const c of all) {
      const used = new Set(c.awards.flatMap((a) => a.results.flatMap((r) => r.from)));
      expect([...used].filter((k) => !(k in c.awardSources))).toEqual([]);
      expect(Object.keys(c.awardSources).filter((k) => !used.has(k))).toEqual([]);
    }
  });

  it("no date is malformed, or later than the day the rows were read", () => {
    for (const c of all) {
      for (const d of [...c.shows.map((s) => s.date), ...c.firsts.map((f) => f.date), ...c.biggest.flatMap((b) => b.dates)]) {
        expect(d).toMatch(shape);
        expect(d <= c.readOn, d).toBe(true);
      }
      for (const r of c.awards.flatMap((a) => a.results)) expect(r.year, r.category).toBeLessThanOrEqual(Number(c.readOn.slice(0, 4)));
    }
  });

  it("lists each show, each result and each claim once", () => {
    for (const c of all) {
      const once = (xs: string[]) => expect(xs.filter((x, i) => xs.indexOf(x) !== i)).toEqual([]);
      once(c.shows.map((s) => `${s.date} ${s.city} ${s.venue ?? s.event}`));
      once(c.awards.flatMap((a) => a.results.map((r) => `${a.ceremony} ${r.year} ${r.category} ${r.work ?? ""}`)));
      once(c.awards.map((a) => a.ceremony));
      once(c.firsts.map((f) => f.claim));
    }
  });

  it("a festival has its name, a headline show its venue or its name, and only a tour date a tour", () => {
    for (const s of all.flatMap((c) => c.shows)) {
      if (s.kind === "festival") {
        expect(s.event, `${s.date} ${s.city}`).toBeTruthy();
        expect(s.tour, `${s.date} ${s.city}`).toBeUndefined();
      } else expect(s.venue ?? s.event, `${s.date} ${s.city}`).toBeTruthy();
    }
  });

  it("every country has a name, a flag and a continent, and an unknown one throws", () => {
    for (const s of all.flatMap((c) => c.shows)) {
      const c = careerCountry(s.c);
      expect(c.name, s.c).toBeTruthy();
      expect(c.flag, s.c).toBeTruthy();
      expect(c.continent, s.c).toBeTruthy();
    }
    expect(() => careerCountry("ZZ")).toThrow(/no country for ZZ/);
  });
});

describe("career records: the biggest shows", () => {
  it("are nights the shows list holds, at the same venue", () => {
    for (const c of all)
      for (const b of c.biggest)
        for (const d of b.dates)
          expect(
            c.shows.some((s) => s.kind === "headline" && s.date === d && s.venue === b.venue && s.city === b.city && s.c === b.c),
            `${b.venue} ${d}`,
          ).toBe(true);
  });

  // The box office board is the one home of these figures (tourRevenue.ts). A
  // show added there and forgotten here would leave this page "Not reported"
  // under a figure the board prints.
  it("carry every figure the box office board holds for the artist", () => {
    for (const c of all) {
      const { name } = boardArtists.find((a) => a.slug === c.slug)!;
      const found = c.biggest.map((b) => bigShowFigures(name, b)).filter((f) => f !== null);
      const rows = [...revenueShows, ...revenueStands].filter((r) => r.artist === name);
      expect(found.map((f) => f.revenue.value).sort()).toEqual(rows.map((r) => r.revenue).sort());
      expect(found.map((f) => f.tickets).sort()).toEqual(rows.map((r) => r.tickets).sort());
    }
  });

  it("Wizkid's two reported runs are the board's own words for them", () => {
    const wizkid = careers.wizkid;
    const run = revenueStands.find((s) => s.artist === "Wizkid")!;
    expect(standDays(run.dates)).toEqual([...wizkid.biggest[0].dates]);
    expect(runWhen(wizkid.biggest[0].dates)).toBe("28 and 29 Nov, 1 Dec 2021");
    expect(revenueShows.find((s) => s.artist === "Wizkid")!.tour).toBe(wizkid.shows.find((s) => s.venue === "Madison Square Garden")!.tour);
  });
});

describe("career records: dates and runs", () => {
  it("prints a date as exact as its source", () => {
    expect(careerDate("2023-07-29")).toEqual({ iso: "2023-07-29", short: "29 Jul 2023" });
    expect(careerDate("2021-12-01")).toEqual({ iso: "2021-12-01", short: "1 Dec 2021" });
    expect(careerDate("2019-12")).toEqual({ iso: "2019-12", short: "Dec 2019" });
    expect(careerDate("2016")).toEqual({ iso: "2016", short: "2016" });
    for (const bad of ["2016-13", "2016-00", "2016-1-2", "16", ""]) expect(() => careerDate(bad)).toThrow();
  });

  it("writes a run's nights in order, each month once and each year once", () => {
    expect(runWhen(["2022-11-16"])).toBe("16 Nov 2022");
    expect(runWhen(["2024-02-24", "2024-02-25"])).toBe("24 and 25 Feb 2024");
    expect(runWhen(["2024-02-23", "2024-02-24", "2024-02-25"])).toBe("23, 24 and 25 Feb 2024");
    expect(runWhen(["2021-12-31", "2022-01-01"])).toBe("31 Dec 2021, 1 Jan 2022");
    expect(() => runWhen(["2021-12", "2022-01"])).toThrow(/needs its days/);
  });
});

describe("career records: the feed", () => {
  const feed = careerFeed("wizkid")!.data;

  it("answers only for an artist with career records", () => {
    for (const a of afrobeatsArtists.filter((x) => !careerFor(x.slug))) expect(careerFeed(a.slug), a.slug).toBeNull();
    expect(careerFeed("nobody")).toBeNull();
  });

  it("each tile counts what its page lists", () => {
    const n = Object.fromEntries(feed.parts.map((p) => [p.key, p.count]));
    expect(n.tours).toBe(feed.tours!.tours.length);
    expect(n["biggest-shows"]).toBe(feed.biggest!.rows.length);
    expect(n.places).toBe(feed.places!.continents.flatMap((c) => c.countries).length);
    expect(n.festivals).toBe(new Set(feed.festivals!.rows.map((r) => r.under)).size);
    expect(n.awards).toBe(feed.awards!.ceremonies.flatMap((c) => c.results).length);
    expect(n.firsts).toBe(feed.firsts!.history.length + feed.firsts!.career.length);
  });

  it("the headline figures, the parts and the certifications page's card say one number each", async () => {
    const card = ((await (await artistRoute(req("/api/v1/board/wizkid"), params("wizkid"))).json()) as { data: { careerCard: unknown } }).data.careerCard;
    expect(card).toEqual({ href: feed.href, awardsWon: feed.figures.awardsWon, countries: feed.figures.countries, firsts: feed.figures.firsts });
    expect(feed.figures.awardsWon).toBe(feed.awards!.won);
    expect(feed.figures.awardsNominated).toBe(feed.awards!.nominated);
    expect(feed.awards!.ceremonies.reduce((s, c) => s + c.won, 0)).toBe(feed.awards!.won);
    expect(feed.awards!.ceremonies.reduce((s, c) => s + c.nominated, 0)).toBe(feed.awards!.nominated);
    expect(feed.figures.countries).toBe(feed.places!.count);
    expect(feed.figures.firsts).toBe(feed.firsts!.count);
  });

  it("no card for an artist without career records", async () => {
    const davido = (await (await artistRoute(req("/api/v1/board/davido"), params("davido"))).json()) as { data: { careerCard: unknown } };
    expect(davido.data.careerCard).toBeNull();
  });

  it("every show is on Places performed, and on Tours or Festivals", () => {
    const shows = feed.places!.continents.flatMap((c) => c.countries).reduce((s, c) => s + c.shows, 0);
    const listed = feed.tours!.tours.reduce((s, t) => s + t.rows.length, 0) + (feed.tours!.others?.rows.length ?? 0) + feed.festivals!.rows.length;
    expect(shows).toBe(feed.places!.shows);
    expect(listed).toBe(feed.places!.shows);
    for (const c of feed.places!.continents) expect(c.shows).toBe(c.countries.reduce((s, x) => s + x.shows, 0));
  });

  it("the orders round 16 asks for", () => {
    const desc = (xs: readonly number[]) => expect(xs).toEqual([...xs].sort((a, b) => b - a));
    const newest = (xs: readonly { date: { iso: string } }[]) => {
      const k = xs.map((x) => key(x.date.iso));
      expect(k).toEqual([...k].sort().reverse());
    };
    const played = (xs: readonly { date: { iso: string } }[]) => {
      const k = xs.map((x) => key(x.date.iso));
      expect(k).toEqual([...k].sort());
    };
    // Tours newest first, each tour's dates as they were played.
    const lasts = feed.tours!.tours.map((t) => key(t.rows.at(-1)!.date.iso));
    expect(lasts).toEqual([...lasts].sort().reverse());
    for (const t of feed.tours!.tours) played(t.rows);
    newest(feed.tours!.others!.rows);
    newest(feed.festivals!.rows);
    newest(feed.firsts!.history);
    newest(feed.firsts!.career);
    desc(feed.places!.continents.map((c) => c.shows));
    for (const c of feed.places!.continents) desc(c.countries.map((x) => x.shows));
    desc(feed.awards!.ceremonies.map((c) => c.results.length));
    for (const c of feed.awards!.ceremonies) desc(c.results.map((r) => r.year));
    // Reported box office first, most money first, "Not reported" after it.
    const money = feed.biggest!.rows.map((r) => (r.figures ? Number(r.figures.revenue.replace(/[$,]/g, "")) : -1));
    desc(money);
    expect(feed.biggest!.rows.map((r) => r.rank)).toEqual(feed.biggest!.rows.map((_, i) => String(i + 1).padStart(2, "0")));
    expect(feed.biggest!.rows[0].figures!.width).toBe(100);
  });

  it("Wizkid's figures, typed as they were read on 17 Dec 2026", () => {
    expect(feed.figures).toEqual({
      awardsWon: 97,
      awardsNominated: 193,
      countries: 21,
      firsts: 35,
      top: { tickets: "50,814", shows: 3, venue: "The O2 Arena", city: "London", year: 2021 },
    });
    expect(feed.parts.map((p) => [p.key, p.count])).toEqual([
      ["tours", 3],
      ["biggest-shows", 12],
      ["places", 21],
      ["festivals", 31],
      ["awards", 290],
      ["firsts", 35],
    ]);
    const milTour = feed.tours!.tours.find((t) => t.name === "Made in Lagos Tour")!;
    expect([milTour.from, milTour.to, milTour.shows, milTour.countries]).toEqual([2021, 2022, 15, 3]);
  });

  it("a part with no rows has no tile, no page and no body", () => {
    const none: Career = { slug: "wizkid", readOn: "2026-12-17", shows: [], biggest: [], awardSources: {}, awards: [], firsts: [] };
    expect(careerPartsOf(none)).toEqual([]);
    expect(careerTotals(none)).toEqual({ awardsWon: 0, awardsNominated: 0, countries: 0, firsts: 0 });
    const oneFestival: Career = { ...none, shows: [careers.wizkid.shows.find((s) => s.kind === "festival")!] };
    expect(careerPartsOf(oneFestival)).toEqual(["places", "festivals"]);
  });

  it("the route answers an artist without career records with the JSON 404", async () => {
    const res = await careerRoute(req("/api/v1/board/davido/career"), params("davido"));
    expect(res.status).toBe(404);
    expect(await res.json()).toEqual({ error: "not-found", endpoint: "/api/v1/board/davido/career" });
  });
});

// One result has one winner: where both files list a ceremony's category for
// the same year, they can't both call it won. Read from the two lists, so a
// name in one that the other spells differently is simply not compared.
describe("career records: against Burna Boy's own award list", () => {
  it("no result is won in both", () => {
    const key = (ceremony: string, year: number, category: string) => `${ceremony} ${year} ${category}`.toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
    const his = new Map(ceremonies.flatMap((c) => c.noms.map((n) => [key(c.name, n.year, n.category), n.won] as const)));
    const shared = careers.wizkid.awards.flatMap((a) => a.results.map((r) => ({ k: key(a.ceremony, r.year, r.category), won: r.won }))).filter((r) => his.has(r.k));
    // The check has something to check.
    expect(shared.length).toBeGreaterThan(10);
    expect(shared.filter((r) => r.won && his.get(r.k)).map((r) => r.k)).toEqual([]);
  });
});
