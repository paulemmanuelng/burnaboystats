import { describe, it, expect } from "vitest";
import { artistFeed } from "../app/lib/boardFeeds/artist";
import { boardFeed } from "../app/lib/boardFeeds/board";
import { careerFeed } from "../app/lib/boardFeeds/career";
import { chartsFeed } from "../app/lib/boardFeeds/charts";
import { compareView } from "../app/lib/boardFeeds/compare";
import { liveFeed } from "../app/lib/boardFeeds/live";
import { boardArtists } from "../app/lib/boardFeeds/shared";
import { certCountryCodes, countrySlug } from "../app/lib/certCountry";
import { CAREER_PARTS, type CareerPart } from "../app/lib/careerRecords";
import { BROKEN, disagreeing, LEADS_ITSELF, NOT_OURS, NOUGHT, numbersIn, plain } from "./fixtures/searchWords";

/**
 * The title and the description of every page of the Board, for every artist
 * and every country, held to the page's own body: the length a search result
 * shows, a figure that is on the page, a promise the page keeps.
 *
 * Nothing here is a typed figure. A snapshot rebuilt overnight moves the
 * numbers on both sides, and a line that gets too long falls back to a shorter
 * wording (tests/boardSnippets.test.ts holds the wordings themselves). The
 * pages this site still draws are held to the same words by boardFeeds.test.tsx
 * and compareFeeds.test.tsx. The comparisons' own words are not here.
 */

type Twin = "all" | "withoutBillboard";
const TWINS: readonly Twin[] = ["all", "withoutBillboard"];
type Page = {
  kind: string;
  /** The page, for a failure's message. */
  page: string;
  title: string;
  description: string;
  /** What the page is about, as its title has to name it, and its description
   *  too unless `leads` says who that opens on. */
  subject: string;
  leads?: string;
  /** Every number the two lines may hold, read off the page's body. */
  numbers: (string | number)[];
};

const commas = (n: number) => n.toLocaleString("en-US");
const yearOf = (iso: string) => Number(iso.slice(0, 4));
/** The festivals a list of shows is from: one, whether or not a row gives its edition's year. */
const festivalsIn = (rows: { under?: string }[]) => new Set(rows.map((r) => r.under!.replace(/^\d{4} | \d{4}$/g, "")));
const TODAY = "2026-12-22";

const artists = boardArtists.map((a) => a.slug);
const charted = artists.filter((slug) => chartsFeed(slug) !== null);
const live = artists.filter((slug) => liveFeed(slug) !== null);
const countries = certCountryCodes().map(countrySlug);
const present = <T>(xs: (T | null | undefined)[]): T[] => xs.filter((x): x is T => x != null);

const artistPages = (twin: Twin): Page[] =>
  artists.map((slug) => {
    const d = artistFeed(slug)!.data;
    return {
      kind: "certifications",
      page: slug,
      ...d.seo[twin],
      subject: d.artist.name,
      numbers: [d.share.total, d.share.countries, d.chartsCard?.entries[twin] ?? 0, d.chartsCard?.no1s[twin] ?? 0, ...(d.share.topAward?.match(/\d+/g) ?? [])],
    };
  });

/** The countries on an artist's charts page: Billboard's global charts are none. */
const chartCountries = (d: NonNullable<ReturnType<typeof chartsFeed>>["data"], twin: Twin) => d.stats[twin].territories - d.stats[twin].globalLines;
const chartsPages = (twin: Twin): Page[] =>
  charted.map((slug) => {
    const d = chartsFeed(slug)!.data;
    const peaks = d.releases.flatMap((r) => r.entries).filter((e) => e.c === "US" || e.c === "UK").map((e) => e.peak);
    // "Hot 100"
    return { kind: "charts", page: slug, ...d.seo[twin], subject: d.artist.name, numbers: [d.stats[twin].entries, chartCountries(d, twin), d.stats[twin].no1s, ...peaks, 100] };
  });

const livePages: Page[] = live.map((slug) => {
  const d = liveFeed(slug)!.data;
  return {
    kind: "live charts",
    page: slug,
    ...d.seo,
    subject: d.artist.name,
    numbers: [d.totals.placements, d.totals.countries, Number(d.updated.iso.slice(8)), yearOf(d.updated.iso), ...(d.lead ? [d.lead.best, d.lead.charts] : [])],
  };
});

const careers = present(artists.map((slug) => careerFeed(slug, TODAY))).map((f) => f.data);
type Career = (typeof careers)[number];

/** What each career page's two lines may count, off that page's own body. */
const careerNumbers: Record<"hub" | CareerPart, (d: Career) => (string | number)[]> = {
  hub: (d) => [d.awards?.won ?? 0, d.awards?.nominated ?? 0, d.places?.shows ?? 0, d.places?.count ?? 0, d.albums?.count ?? 0, d.firsts?.count ?? 0],
  tours: ({ tours: t }) => {
    const lists = [...t!.tours, ...present([t!.others]), ...present([t!.guests])];
    const own = [...t!.tours, ...present([t!.others])].flatMap((l) => l.rows);
    const years = [...lists.flatMap((l) => l.rows), ...lists.flatMap((l) => l.unplayed ?? []).filter((r) => r.status === "upcoming")].map((r) => yearOf(r.date.iso));
    return [t!.count, t!.others?.shows ?? 0, t!.guests?.shows ?? 0, own.filter((r) => r.tag === "sold-out").length, Math.min(...years), Math.max(...years)];
  },
  // The O2 Arena has a number of its own.
  "biggest-shows": ({ biggest: b }) => (b!.top ? [b!.top.tickets, b!.top.year, ...(b!.top.venue.match(/\d+/g) ?? [])] : []),
  places: ({ places: p }) => [p!.shows, p!.count],
  // A festival with a year in its name (AFCON 2025 fan zone).
  festivals: ({ festivals: f }) => [
    ...f!.rows.flatMap((r) => (r.under ?? "").match(/\d+/g) ?? []),
    festivalsIn(f!.rows).size,
    f!.rows.length,
    new Set(f!.rows.map((r) => r.country.name)).size,
    festivalsIn(f!.rows.filter((r) => r.tag === "headlined")).size,
  ],
  // The honours of Brands and honours, and those with the wins: the awards and honours in all.
  awards: ({ awards: a, brandsHonours: b }) => [
    a!.ceremonies.reduce((n, c) => n + c.results.filter((r) => r.won).length, 0),
    a!.ceremonies.reduce((n, c) => n + c.results.filter((r) => !r.won).length, 0),
    a!.ceremonies.length,
    ...a!.ceremonies.filter((c) => ["Grammy Awards", "BET Awards", "MOBO Awards", "The Headies"].includes(c.name)).map((c) => c.won),
    ...(b && b.honours.length > 0 ? [b.honours.length, a!.ceremonies.reduce((n, c) => n + c.results.filter((r) => r.won).length, 0) + b.honours.length] : []),
  ],
  // A page with a single row gives its year.
  firsts: ({ firsts: f }) => {
    const rows = [...f!.history, ...f!.career];
    return [rows.length, rows.filter((r) => r.claim.startsWith("Guinness World Record for ")).length, ...(rows.length === 1 ? [yearOf(rows[0].date.iso)] : [])];
  },
  albums: ({ albums: a }) => [a!.rows.filter((r) => r.kind === "album").length, a!.rows.filter((r) => r.kind === "ep").length, ...a!.rows.map((r) => yearOf(r.date.iso))],
  // JAE5 has a number in the name.
  collaborations: ({ collaborations: c }) => [c!.rows.length, ...c!.rows.flatMap((r) => r.with.match(/\d+/g) ?? [])],
  // "past 100 million", and the total with its day. A song's own count is not one of them.
  streaming: ({ streaming: s }) => [s!.groups.flatMap((g) => g.songs).length, 100, s!.total, Number(s!.readOn.iso.slice(8)), yearOf(s!.readOn.iso)],
  timeline: ({ timeline: t }) => [t!.years.flatMap((y) => y.rows).length, Math.min(...t!.years.map((y) => y.year))],
  "film-tv": ({ filmTv: f }) => [new Set(f!.rows.map((r) => r.title)).size, yearOf(f!.rows[0].date.iso), yearOf(f!.rows.at(-1)!.date.iso)],
  "brands-honours": ({ brandsHonours: b }) => [b!.deals.length, b!.honours.length],
};
const careerPages: Page[] = careers.flatMap((d) =>
  (["hub", ...CAREER_PARTS] as const).flatMap((part) => {
    const s = d.seo[part];
    return s ? [{ kind: `career ${part}`, page: d.artist.slug, title: s.title, description: s.description, subject: d.artist.name, numbers: careerNumbers[part](d) }] : [];
  }),
);

const boardOf = (country: string) => {
  const v = compareView({ mode: "country", country }, { path: `/compare/in/${country}`, leaf: country });
  if (v.country?.kind !== "board") throw new Error(`${country} has no board`);
  return { seo: v.seo, board: v.country };
};
const boards = countries.map(boardOf);
/** The top of the country's own body's table, everyone level with it included. */
const leadersOf = ({ board }: (typeof boards)[number]) => {
  const lines = board.programs[0].lines;
  return lines.filter((l) => l.units > 0 && l.units === lines[0].units);
};
const countryPages: Page[] = boards.map((b) => {
  const own = b.board.programs[0];
  return {
    kind: "country",
    page: b.board.slug,
    title: b.seo.title,
    description: b.seo.description,
    subject: b.board.name,
    numbers: [own.lines.length, own.plaques, own.counted, own.units, own.lines[0].units, b.board.roster],
  };
});

const boardPage = (): Page => {
  const d = boardFeed().data;
  return { kind: "the Board", page: "board", title: d.seo.title, description: d.seo.description, subject: "Afrobeats", numbers: [d.rows.length, ...d.rows.map((r) => r.certs), ...d.rows.map((r) => r.countries)] };
};
const indexPage = (): Page => {
  const v = compareView({ mode: "country" }, { path: "/compare/in" });
  return { kind: "country index", page: "in", title: v.seo.title, description: v.seo.description, subject: "Afrobeats", numbers: [countries.length, artists.length] };
};

const one = [boardPage(), indexPage(), ...livePages, ...careerPages, ...countryPages];
const pagesOf = (twin: Twin): Page[] => [...one, ...artistPages(twin), ...chartsPages(twin)];
const everyLine = [...pagesOf("all"), ...artistPages("withoutBillboard"), ...chartsPages("withoutBillboard")];
const at = (p: Page) => `${p.kind} · ${p.page}: ${p.title} | ${p.description}`;

describe("every page of the Board, as a search result shows it", () => {
  it("there is a page of every kind to check", () => {
    expect(artists.length).toBeGreaterThanOrEqual(20);
    expect(countries.length).toBeGreaterThanOrEqual(30);
    expect(careers.length).toBeGreaterThanOrEqual(10);
    for (const part of ["hub", ...CAREER_PARTS]) expect(careerPages.filter((p) => p.kind === `career ${part}`).length, part).toBeGreaterThan(0);
  });

  it("a title fits in 60 characters and a description in 155", () => {
    const over = everyLine.filter((p) => p.title.length > 60 || p.description.length > 155);
    expect(over.map((p) => `${p.title.length}/${p.description.length} ${at(p)}`)).toEqual([]);
  });

  it.each(TWINS)("no two pages have the same title or the same description (%s)", (twin) => {
    const pages = pagesOf(twin);
    for (const field of ["title", "description"] as const) {
      const seen = new Map<string, string>();
      for (const p of pages) {
        expect(seen.get(p[field]), at(p)).toBeUndefined();
        seen.set(p[field], p.page);
      }
    }
  });

  it("both lines say who or where they are about, and the description a figure, in a finished sentence", () => {
    for (const p of everyLine) {
      expect(p.title, at(p)).toContain(p.subject);
      expect(p.description, at(p)).toContain(p.leads ?? p.subject);
      expect(p.description, at(p)).toMatch(/\d/);
      expect(p.description, at(p)).toMatch(/^[A-Z0-9].*[^\s.]\.$/);
      for (const line of [p.title, p.description]) {
        expect(line, at(p)).not.toContain("“”");
        expect(plain(line), at(p)).not.toMatch(BROKEN);
      }
    }
  });

  it("every number is one the page itself has", () => {
    for (const p of everyLine) {
      const has = new Set(p.numbers.flatMap((n) => (typeof n === "number" ? [String(n), commas(n)] : [n])));
      for (const n of numbersIn(`${p.title} ${p.description}`)) {
        // "best No. 1" and "17 No. 1s": the position, not a count.
        if (n === "1" && /No\. 1/.test(`${p.title} ${p.description}`)) continue;
        expect(has.has(n), `${n} is not on the page: ${at(p)}`).toBe(true);
      }
    }
  });

  it("every count agrees with its noun, and none is a nought", () => {
    for (const p of everyLine) {
      for (const line of [p.title, p.description]) {
        expect(disagreeing(line), at(p)).toEqual([]);
        expect(plain(line), at(p)).not.toMatch(NOUGHT);
        expect(plain(line), at(p)).not.toMatch(LEADS_ITSELF);
      }
    }
    // The rule catches what it is for, and lets the odd forms through.
    expect(["1 Wins in Total", "2 More Nomination", "3 festival show in 1 countries", "17 No. 1", "1 No. 1s", "1 EPs"].flatMap(disagreeing)).toHaveLength(7);
    expect(["1 Win in Total", "4 BET Awards", "1 Headies award", "17 Headies", "best No. 1, on 1 chart", "1 No. 1", "45 firsts and records", "Hot 100: No. 7", "7 honours"].flatMap(disagreeing)).toEqual([]);
    const shipped = "Seyi Vibez has 1 song past 100 million Spotify streams, led by “Gwagwalada” with 111,316,060, and 2,336,489,948 streams across every credit.";
    expect(plain(shipped)).toMatch(LEADS_ITSELF);
    expect(plain("Tyla has 9 songs past 100 million Spotify streams, led by “Water”")).not.toMatch(LEADS_ITSELF);
  });

  it("no word the site doesn't use, and nothing said of an award it can't say", () => {
    for (const p of everyLine) for (const line of [p.title, p.description]) expect(plain(line), at(p)).not.toMatch(NOT_OURS);
    for (const shipped of ["Tems's career on one page", "Rema has 1 placement on platform charts right now", "Rema Live Charts on BurnaBoyStats"]) expect(shipped).toMatch(NOT_OURS);
  });
});

describe("a title promises what its page has", () => {
  it.each(TWINS)("the charts pages: every peak, or not said (%s)", (twin) => {
    for (const slug of charted) {
      const d = chartsFeed(slug)!.data;
      const { title, description } = d.seo[twin];
      const { entries, no1s } = d.stats[twin];
      const rows = d.releases.flatMap((r) => r.entries).filter((e) => twin === "all" || !e.billboard);
      expect(rows, slug).toHaveLength(entries);
      for (const e of rows) expect(e.peak, `${slug} ${e.c}`).toBeGreaterThanOrEqual(1);

      const whole = entries === d.stats.all.entries;
      if (/Every/.test(title)) expect(whole, title).toBe(true);
      expect(/, every (?:song|album|song and album):/.test(description), `${slug}: ${description}`).toBe(whole);
      // Billboard's rows are named only where they are counted.
      if (rows.some((e) => e.billboard)) expect(whole).toBe(true);
      else expect(description, slug).not.toContain("Billboard");

      // No. 1s are counted in both lines, and a page without one says none.
      const ones = no1s === 0 ? null : `${no1s} No. 1${no1s === 1 ? "" : "s"}`;
      for (const line of [title, description.split(". Best")[0]]) {
        if (ones) expect(line, slug).toContain(ones);
        else expect(line, slug).not.toMatch(/No\. 1/);
      }

      // Its best place: the lower of its best on the Hot 100 and in the UK, the Hot 100 when level.
      // In the UK it is called a song: the page gives its albums' places there too, and one can be higher.
      const songs = d.releases.filter((r) => r.kind === "Singles");
      const best = (c: string) => Math.min(...songs.flatMap((r) => r.entries).filter((e) => e.c === c && (twin === "all" || !e.billboard)).map((e) => e.peak));
      const [us, uk] = [best("US"), best("UK")];
      const [chart, where, peak] = us <= uk ? ["US", "on the Billboard Hot 100", us] : ["UK", "song in the UK", uk];
      const at = songs.filter((r) => r.entries.some((e) => e.c === chart && e.peak === peak)).map((r) => r.title);
      const said = /Best (on the Billboard Hot 100|song in the UK): No\. (\d+), “(.+)”\.$/.exec(description);
      // A line worded any other way is caught, not passed over.
      expect(said !== null, `${slug}: ${description}`).toBe(description.includes(" Best "));
      if (peak === Infinity) expect(said, slug).toBeNull();
      else if (said) {
        expect([said[1], Number(said[2])], slug).toEqual([where, peak]);
        expect(at, slug).toContain(said[3]);
      } else {
        // Left out only where it can't fit.
        expect(Math.max(...at.map((title) => `${description} Best ${where}: No. ${peak}, “${title}”.`.length)), slug).toBeGreaterThan(155);
      }
    }
  });

  it("without Billboard's rows the lines are the same wherever there were none, and only there", () => {
    let moved = 0;
    for (const slug of charted) {
      const charts = chartsFeed(slug)!.data;
      const seo = artistFeed(slug)!.data.seo;
      const billboard = charts.releases.some((r) => r.entries.some((e) => e.billboard));
      const same = (x: { title: string; description: string }, y: { title: string; description: string }) => x.title === y.title && x.description === y.description;
      expect(same(charts.seo.all, charts.seo.withoutBillboard), slug).toBe(!billboard);
      if (!billboard) expect(same(seo.all, seo.withoutBillboard), slug).toBe(true);
      moved += Number(billboard);
    }
    expect(moved).toBeGreaterThan(0);
  });

  it("the live pages: the services named each have a placement, and the day is the snapshot's", () => {
    for (const slug of live) {
      const d = liveFeed(slug)!.data;
      const named = / — (.+)$/.exec(d.seo.title)?.[1].split(/, | & /) ?? [];
      const on = new Set(d.platformTotals.filter((p) => p.placements > 0).map((p) => p.platform.replace(/ (?:Songs|Albums)$/, "")));
      const services = named.filter((s) => s !== "More");
      for (const s of services) expect(on.has(s), `${slug}: ${s}`).toBe(true);
      // "& More" only where there are more.
      if (named.length) expect(named.includes("More"), d.seo.title).toBe(on.size > services.length);
      expect(d.seo.description, slug).toContain(` on ${d.updated.long}`);
      // A placement on a worldwide chart is in none of the countries counted.
      const worldwide = d.releases.some((r) => r.platforms.some((p) => p.entries.some((e) => e.country === "WW")));
      expect(d.seo.description.includes(" and worldwide on "), slug).toBe(worldwide && d.totals.countries > 0);
    }
  });

  it("what a line says leads a list has others behind it, and what tops the certifications too", () => {
    for (const slug of live) {
      const d = liveFeed(slug)!.data;
      const names = new Set(d.releases.filter((r) => r.platforms.some((p) => p.entries.length > 0)).map((r) => r.title));
      const { description } = d.seo;
      // Wherever a release is named: the lead of several, or the one the placements are "with".
      if (!description.includes("“")) continue;
      expect(description.includes(", led by “"), description).toBe(names.size > 1);
      expect(description.includes(", with “"), description).toBe(names.size === 1);
    }
    for (const d of careers) {
      const { "biggest-shows": shows, streaming } = d.seo;
      if (shows && /\d/.test(shows.description)) expect(/, led by [\d,]+ tickets at /.test(shows.description), shows.description).toBe(d.biggest!.rows.length > 1);
      if (streaming?.description.includes("“")) expect(streaming.description.includes(", led by “"), streaming.description).toBe(d.streaming!.groups.flatMap((g) => g.songs).length > 1);
    }
    for (const slug of artists) {
      const { seo, share } = artistFeed(slug)!.data;
      if (share.topAward) expect(seo.all.description.includes(", topped by "), seo.all.description).toBe(share.total > 1);
    }
  });

  it("the career pages: nothing is named that the page has no row of", () => {
    for (const d of careers) {
      const slug = d.artist.slug;
      const { hub, firsts, collaborations, "brands-honours": brands } = d.seo;

      // The hub's title: the parts the artist has, and "Shows" for one who has played and never toured.
      const parts = [
        ...(d.tours ? [d.tours.count > 0 ? "Tours" : "Shows"] : []),
        ...(d.awards ? ["Awards"] : []),
        ...(d.albums && d.albums.count > 0 ? ["Albums"] : []),
        ...(d.firsts ? ["Firsts"] : []),
      ];
      const named = / — (.+)$/.exec(hub!.title)?.[1].split(/, | & /);
      if (named) expect(named, slug).toEqual(parts);

      if (firsts && d.firsts!.count > 1) {
        expect(/\bhistory\b/.test(firsts.description), firsts.description).toBe(d.firsts!.history.length > 0);
        expect(/\bcareer firsts\b/.test(firsts.description), firsts.description).toBe(d.firsts!.career.length > 0);
      }
      if (collaborations) {
        const { rows } = d.collaborations!;
        if (/chart peak/.test(collaborations.description)) expect(rows.some((r) => r.peaks.length > 0), slug).toBe(true);
        if (/plaque/.test(collaborations.description)) expect(rows.some((r) => r.certs.length > 0), slug).toBe(true);
      }
      if (brands) {
        const { deals, honours } = d.brandsHonours!;
        const covers = honours.some((h) => /\bcovers?\b/i.test(h.claim));
        for (const line of [brands.title, brands.description]) {
          expect(/\bdeals?\b/i.test(line), line).toBe(deals.length > 0);
          expect(/\bhonours?\b/i.test(line), line).toBe(honours.length > 0);
        }
        expect(/\bmagazine cover/.test(brands.description), brands.description).toBe(covers);
        if (/Magazine Covers/.test(brands.title)) expect(covers, brands.title).toBe(true);
      }
    }
  });

  it("the streaming pages: the total has the day it was read, and no song's own count stands beside it", () => {
    for (const d of careers.filter((x) => x.streaming)) {
      const { total, readOn, source, groups } = d.streaming!;
      const { description } = d.seo.streaming!;
      // kworb's total leaves some songs out, so it is said as a floor (Paul, 23 Dec 2026: "just use kworb for now").
      expect(description, d.artist.slug).toContain(source.name === "Kworb" ? `at least ${total} streams in all, read ${readOn.short}.` : `${total} streams across every credit, read ${readOn.short}.`);
      for (const s of groups.flatMap((g) => g.songs)) expect(numbersIn(description), `${d.artist.slug}: ${s.title}`).not.toContain(s.streams);
    }
  });

  it("the career pages: a date and a source on every row wherever the title says so", () => {
    const source = (r: { date: { iso: string }; source: { name: string; url: string } }) => /^\d{4}/.test(r.date.iso) && r.source.name !== "" && /^https?:\/\//.test(r.source.url);
    for (const d of careers) {
      const rows: Partial<Record<CareerPart, Parameters<typeof source>[0][]>> = {
        firsts: [...(d.firsts?.history ?? []), ...(d.firsts?.career ?? [])],
        "film-tv": d.filmTv?.rows,
        "brands-honours": [...(d.brandsHonours?.deals ?? []), ...(d.brandsHonours?.honours ?? [])],
        timeline: d.timeline?.years.flatMap((y) => y.rows),
        albums: d.albums?.rows,
      };
      for (const [part, list] of Object.entries(rows) as [CareerPart, Parameters<typeof source>[0][]][]) {
        const s = d.seo[part];
        if (!s) continue;
        expect(list.length, `${d.artist.slug} ${part}`).toBeGreaterThan(0);
        expect(list.filter((r) => !source(r)), `${d.artist.slug} ${part}`).toEqual([]);
        if (/Dates? & Sources?/.test(s.title)) expect(/Dates & Sources/.test(s.title), s.title).toBe((part === "film-tv" ? d.filmTv!.count : list.length) > 1);
      }
    }
  });

  it("the festival pages: at least that many played, and that many headlined", () => {
    for (const d of careers.filter((x) => x.festivals)) {
      const said = /At Least (\d+) Played(?:, (\d+) Headlined)?/.exec(d.seo.festivals!.title)!;
      expect(Number(said[1]), d.artist.slug).toBe(festivalsIn(d.festivals!.rows).size);
      const headlined = d.festivals!.rows.filter((r) => r.tag === "headlined");
      if (said[2]) expect(Number(said[2]), d.artist.slug).toBe(festivalsIn(headlined).size);
      expect(/ headlined marked/.test(d.seo.festivals!.description), d.artist.slug).toBe(headlined.length > 0);
    }
  });

  it("the album pages: the first and the last named are studio albums, in order, and nothing promised that no release has", () => {
    for (const d of careers.filter((x) => x.albums)) {
      const { rows } = d.albums!;
      const { title, description } = d.seo.albums!;
      if (/Release Dates/.test(title)) for (const r of rows) expect(r.date.iso, `${d.artist.slug} ${r.title}`).toMatch(/^\d{4}/);
      const named = [...description.matchAll(/“([^”]+)” \((\d{4})\)/g)].map((m) => ({ title: m[1], year: Number(m[2]) }));
      expect(named, description).toHaveLength(description.split("“").length - 1);
      for (const n of named) {
        const row = rows.find((r) => r.title === n.title)!;
        expect(row.kind, `${d.artist.slug} ${n.title}`).toBe("album");
        expect(yearOf(row.date.iso), `${d.artist.slug} ${n.title}`).toBe(n.year);
      }
      if (named.length === 2) expect(named[0].year, d.artist.slug).toBeLessThanOrEqual(named[1].year);
      if (/chart peaks/.test(description)) expect(rows.some((r) => r.peaks.length > 0), d.artist.slug).toBe(true);
      if (/plaques/.test(description)) expect(rows.some((r) => r.certs.length > 0), d.artist.slug).toBe(true);
    }
  });

  it("the tour pages: a tour only where there is one, and nothing about the dates called off", () => {
    for (const d of careers.filter((x) => x.tours)) {
      const { title, description } = d.seo.tours!;
      expect(/ Tour Dates /.test(title), title).toBe(d.tours!.count > 0);
      expect(/\btours?\b/.test(description), description).toBe(d.tours!.count > 0);
      expect(description, d.artist.slug).not.toMatch(/called off|cancel|postpone|moved/);
    }
  });
});

describe("the country pages name who holds what, and who leads", () => {
  it("the country is never said twice, and units are always a floor", () => {
    for (const { board, seo } of boards) {
      // Colombia's body has the country in its name, and is named for what it doesn't publish.
      expect(seo.description.replace(`${board.body} publishes`, "").split(board.name).length - 1, seo.description).toBe(1);
      for (const m of seo.description.matchAll(/(.{0,9})\b\d[\d,]*(?: certified)? units/g)) expect(m[1], seo.description).toBe("at least ");
    }
  });

  it("the leader is the top of the country's own body's table, and everyone level with it", () => {
    let level = 0;
    let named = 0;
    for (const b of boards) {
      const { description } = b.seo;
      const lead = leadersOf(b);
      const names = lead.map((l) => l.artist.name);
      const said = /\. (.+) (?:leads with|are level on) ([\d,]+)/.exec(description);
      if (lead.length === 0) expect(description, b.board.slug).not.toMatch(/ leads with | are level on |certified units/);
      else if (b.board.programs[0].lines.length === 1) expect(description, b.board.slug).toMatch(new RegExp(`^${names[0]} holds `));
      else if (said) {
        expect(said.slice(1), b.board.slug).toEqual([names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0], commas(lead[0].units)]);
        level += Number(lead.length > 1);
        named += 1;
      } else {
        // Left out only where it can't fit.
        expect(`${description} ${names.join(", ")} leads with ${commas(lead[0].units)}.`.length, b.board.slug).toBeGreaterThan(155);
      }
    }
    expect(level).toBeGreaterThan(0);
    expect(named).toBeGreaterThan(20);
  });

  it("a body is named only where it awarded every plaque counted", () => {
    let labels = 0;
    for (const { board, seo } of boards) {
      const own = board.programs[0];
      const byLabel = own.lines.some((l) => l.top?.body);
      const body = board.body.replace(/\s*\([^)]*\)$/, "");
      if (byLabel && own.counted > 0) {
        expect(seo.description, board.slug).not.toContain(` ${body} certification`);
        labels += 1;
      }
    }
    expect(labels).toBeGreaterThan(0);
  });

  it("the index names the leaders those pages name", () => {
    const { description } = indexPage();
    for (const [country, where] of [["united-states", "in the United States"], ["nigeria", "in Nigeria"], ["united-kingdom", "in the UK"]]) {
      const names = leadersOf(boards.find((b) => b.board.slug === country)!).map((l) => l.artist.name);
      expect(description).toContain(`${names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0]} ${where}`);
    }
  });
});
