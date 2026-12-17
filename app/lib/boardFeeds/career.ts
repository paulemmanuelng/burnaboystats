/**
 * Artist · Career Records (round 16, 17 Dec 2026): everything the Career
 * Records page and its parts print for one artist, from data/careers.ts. Here
 * the rows are counted, grouped and put in order; FaveIQ's pages only draw
 * them.
 *
 * One body answers for the hub and every part, so a tile's number and the page
 * it opens can't disagree. A part with no rows is null and has no tile, and an
 * artist with no career file has no page at all (the feed answers 404).
 *
 * The orders (round 16's notes): tours newest first, a tour's dates as they
 * were played; every other list newest first; continents and their countries
 * by shows, most first; ceremonies by results, most first. A date less exact
 * than its neighbours (a month, a year) comes after them.
 */

import { bigShowFigures, careerDate, careerPartsOf, careerTotals, runWhen, type CareerPart } from "../careerRecords";
import { careerCountry, careerFor, type Career, type CareerDate, type CareerShow } from "../../data/careers";
import { CONTINENT_ORDER } from "../revenueByCountry";
import { count } from "../plural";
import { segmentsOf, type Seo } from "./artist";
import { artistRef, boardArtistBySlug, careerHref, certStamp, chartStamp, liveBoardOf, newest, type BoardArtist } from "./shared";

/** A date for sorting: what it leaves out reads as zero, so a month or a year
 *  sorts before every day inside it. */
const sortKey = (d: CareerDate): string => `${d}${"-00".repeat(3 - d.split("-").length)}`;
const byDate = <T extends { date: CareerDate }>(a: T, b: T): number => sortKey(a.date).localeCompare(sortKey(b.date));
const newestFirst = <T extends { date: CareerDate }>(a: T, b: T): number => byDate(b, a);

const distinct = <T>(xs: readonly T[]): T[] => [...new Set(xs)];
const yearOf = (d: CareerDate): number => Number(d.slice(0, 4));

/** One show as a row: its day, its city and country, the line under them (the
 *  venue; a festival's name on the Festivals page) and its tag. */
function showRow(s: CareerShow) {
  const country = careerCountry(s.c);
  const under = s.kind === "festival" ? s.event : (s.venue ?? s.event);
  return {
    date: careerDate(s.date),
    city: s.city,
    country: { name: country.name, flag: country.flag },
    ...(under ? { under } : {}),
    // Sold out on a headline show, Headlined on a festival: the tag each list
    // carries. A festival a source calls sold out isn't the artist's sell-out.
    tag: s.kind === "festival" ? (s.headlined ? ("headlined" as const) : null) : s.soldOut ? ("sold-out" as const) : null,
  };
}

const countriesIn = (shows: readonly CareerShow[]): number => distinct(shows.map((s) => s.c)).length;

function toursOf(c: Career) {
  const headline = c.shows.filter((s) => s.kind === "headline");
  const named = distinct(headline.flatMap((s) => (s.tour ? [s.tour] : [])));
  const tours = named
    .map((name) => {
      const shows = headline.filter((s) => s.tour === name).sort(byDate);
      const years = shows.map((s) => yearOf(s.date));
      return { name, from: Math.min(...years), to: Math.max(...years), shows: shows.length, countries: countriesIn(shows), last: sortKey(shows.at(-1)!.date), rows: shows.map(showRow) };
    })
    .sort((a, b) => b.last.localeCompare(a.last))
    .map(({ name, from, to, shows, countries, rows }) => ({ name, from, to, shows, countries, rows }));
  const others = headline.filter((s) => !s.tour).sort(newestFirst);
  if (headline.length === 0) return null;
  return { count: tours.length, tours, others: others.length > 0 ? { shows: others.length, countries: countriesIn(others), rows: others.map(showRow) } : null };
}

function festivalsOf(c: Career) {
  const shows = c.shows.filter((s) => s.kind === "festival").sort(newestFirst);
  if (shows.length === 0) return null;
  // A festival played twice is one festival and two shows.
  return { count: distinct(shows.map((s) => s.event)).length, shows: shows.length, countries: countriesIn(shows), rows: shows.map(showRow) };
}

/** Most first, then by name. */
const byShows = <T extends { shows: number; name: string }>(a: T, b: T) => b.shows - a.shows || a.name.localeCompare(b.name);

function placesOf(c: Career) {
  if (c.shows.length === 0) return null;
  const codes = distinct(c.shows.map((s) => s.c));
  const rows = codes.map((code) => {
    const shows = c.shows.filter((s) => s.c === code);
    const { name, flag, continent } = careerCountry(code);
    const cities = distinct(shows.map((s) => s.city))
      .map((city) => ({ name: city, shows: shows.filter((s) => s.city === city).length }))
      .sort(byShows);
    return { continent, name, flag, shows: shows.length, cities: cities.map((x) => x.name) };
  });
  const continents = CONTINENT_ORDER.map((name) => {
    const own = rows.filter((r) => r.continent === name).sort(byShows);
    return { name, shows: own.reduce((n, r) => n + r.shows, 0), countries: own.map((r) => ({ name: r.name, flag: r.flag, shows: r.shows, cities: r.cities })) };
  })
    .filter((x) => x.countries.length > 0)
    .sort((a, b) => b.shows - a.shows || CONTINENT_ORDER.indexOf(a.name) - CONTINENT_ORDER.indexOf(b.name));
  return { count: codes.length, shows: c.shows.length, continents };
}

function biggestOf(a: BoardArtist, c: Career) {
  if (c.biggest.length === 0) return null;
  const rows = c.biggest
    .map((b) => ({ b, figures: bigShowFigures(a.name, b) }))
    .sort((x, y) => (y.figures?.revenue.value ?? -1) - (x.figures?.revenue.value ?? -1) || sortKey(y.b.dates[0]).localeCompare(sortKey(x.b.dates[0])) || x.b.venue.localeCompare(y.b.venue));
  const top = rows[0].figures?.revenue.value;
  const out = rows.map(({ b, figures }, i) => {
    const country = careerCountry(b.c);
    return {
      rank: String(i + 1).padStart(2, "0"),
      venue: b.venue,
      city: b.city,
      country: { name: country.name, flag: country.flag },
      when: runWhen(b.dates),
      shows: b.dates.length,
      figures: figures && top ? { tickets: figures.tickets, revenue: figures.revenue.full, width: Math.round((figures.revenue.value / top) * 10000) / 100 } : null,
    };
  });
  // The most tickets sold over one entry: a run, or a single night.
  const best = rows.filter((r) => r.figures).sort((x, y) => Number(y.figures!.tickets.replace(/,/g, "")) - Number(x.figures!.tickets.replace(/,/g, "")))[0];
  return {
    count: out.length,
    rows: out,
    top: best ? { tickets: best.figures!.tickets, shows: best.b.dates.length, venue: best.b.venue, city: best.b.city, year: yearOf(best.b.dates[0]) } : null,
  };
}

function awardsOf(c: Career) {
  const { awardsWon: won, awardsNominated: nominated } = careerTotals(c);
  if (won + nominated === 0) return null;
  const ceremonies = c.awards
    .map(({ ceremony, results }) => {
      const wins = results.filter((r) => r.won).length;
      return {
        name: ceremony,
        won: wins,
        nominated: results.length - wins,
        // Newest first; within a year the wins, then the data's own order.
        results: results
          .map((r, i) => ({ r, i }))
          .sort((x, y) => y.r.year - x.r.year || Number(y.r.won) - Number(x.r.won) || x.i - y.i)
          .map(({ r }) => ({ year: r.year, category: r.category, ...(r.work ? { work: r.work } : {}), won: r.won })),
      };
    })
    .sort((x, y) => y.results.length - x.results.length || y.won - x.won || x.name.localeCompare(y.name));
  return { count: won + nominated, won, nominated, ceremonies };
}

function firstsOf(c: Career) {
  if (c.firsts.length === 0) return null;
  const list = (kind: "history" | "career") =>
    c.firsts
      .filter((f) => f.kind === kind)
      .sort(newestFirst)
      .map((f) => ({ date: careerDate(f.date), claim: f.claim, source: { name: f.source[0], url: f.source[1] } }));
  return { count: c.firsts.length, history: list("history"), career: list("career") };
}

/** "Wizkid's", "Tems'". */
const owner = (name: string): string => `${name}${name.endsWith("s") ? "'" : "'s"}`;

export function careerFeed(slug: string) {
  const a = boardArtistBySlug(slug);
  const c = a ? careerFor(a.slug) : undefined;
  if (!a || !c) return null;

  const tours = toursOf(c);
  const biggest = biggestOf(a, c);
  const places = placesOf(c);
  const festivals = festivalsOf(c);
  const awards = awardsOf(c);
  const firsts = firstsOf(c);
  const parts = { tours, "biggest-shows": biggest, places, festivals, awards, firsts } satisfies Record<CareerPart, { count: number } | null>;

  const seoOf = (title: string, description: string): Seo => ({ title, description, shareTitle: title, shareDescription: description, noindex: false });
  const seo: Record<"hub" | CareerPart, Seo | null> = {
    hub: seoOf(
      `${a.name} Career Records — Tours, Awards & Firsts`,
      `${owner(a.name)} career on one page: ${[
        awards && `${count(awards.won, "award win", "award wins")} and ${count(awards.nominated, "more nomination", "more nominations")}`,
        places && `shows in ${count(places.count, "country", "countries")}`,
        firsts && `${count(firsts.count, "first or record", "firsts and records")}`,
      ]
        .filter(Boolean)
        .join(", ")}, each checked against a source.`,
    ),
    tours:
      tours &&
      seoOf(`${a.name} Tours — Dates, Cities & Sold-Out Nights`, `${owner(a.name)} tours and headline shows, date by date: ${count(tours.count, "tour", "tours")}${tours.others ? ` and ${count(tours.others.shows, "other headline show", "other headline shows")}` : ""}, with each city, venue and sold-out night.`),
    "biggest-shows":
      biggest &&
      seoOf(
        `${owner(a.name)} Biggest Shows — Tickets & Box Office`,
        `${owner(a.name)} biggest shows, with the tickets and money taken where reported${biggest.top ? `, led by ${biggest.top.tickets} tickets at ${biggest.top.venue}, ${biggest.top.city} in ${biggest.top.year}` : ""}.`,
      ),
    places: places && seoOf(`Where ${a.name} Has Performed — ${count(places.count, "Country", "Countries")}`, `${count(places.count, "country", "countries")} ${a.name} has played, with the cities and the number of shows in each: ${count(places.shows, "show", "shows")} checked against a report.`),
    festivals: festivals && seoOf(`${a.name} Festivals — Played & Headlined`, `${count(festivals.shows, "festival show", "festival shows")} by ${a.name} in ${count(festivals.countries, "country", "countries")}, newest first, and which of them ${a.name} headlined.`),
    awards: awards && seoOf(`${a.name} Awards — ${count(awards.won, "Win", "Wins")}, ${count(awards.nominated, "More Nomination", "More Nominations")}`, `${owner(a.name)} awards by ceremony: ${count(awards.won, "win", "wins")} and ${count(awards.nominated, "more nomination", "more nominations")} across ${count(awards.ceremonies.length, "ceremony", "ceremonies")}, newest first in each.`),
    firsts: firsts && seoOf(`${a.name} Firsts and Records — First African, First Nigerian`, `The history ${a.name} made and the career firsts behind it: ${count(firsts.count, "first or record", "firsts and records")}, each with its date and its source.`),
  };

  return {
    // The hub prints the live placements and the tabs the other counts, so the
    // newest of them dates the body.
    dataAsOf: newest([c.readOn, certStamp(a), chartStamp(a), liveBoardOf(a.slug)?.updated]),
    data: {
      artist: artistRef(a),
      segments: segmentsOf(a),
      href: careerHref(a.slug),
      figures: { ...careerTotals(c), top: biggest?.top ?? null },
      parts: careerPartsOf(c).map((key) => ({ key, count: parts[key]!.count, href: careerHref(a.slug, key) })),
      tours,
      biggest,
      places,
      festivals,
      awards,
      firsts,
      seo,
      lastModified: c.readOn,
    },
  };
}

export type CareerFeed = NonNullable<ReturnType<typeof careerFeed>>;
