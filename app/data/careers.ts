/**
 * Career records: the shows, award results and firsts of an artist on the
 * board, for FaveIQ's Career Records pages (round 16, 17 Dec 2026; the feed is
 * lib/boardFeeds/career.ts). Burna Boy's own tours, awards and firsts stay in
 * tours.ts, awards.ts and firsts.ts; an artist joins the pages by having a
 * file here, named in `careers` below.
 *
 * What a row has to meet:
 * - A SHOW is listed once a report says it was played, never from an
 *   announcement, a ticket page or a tour poster. "Sold out" and "headlined"
 *   are a source's words, never worked out.
 * - AN AWARD RESULT is listed when the ceremony (its own site or winners list)
 *   or a press report of it gives the same result as the open artist list; the
 *   ceremony wins where they differ. An award a ceremony gives to somebody
 *   else on the record (a video's director) is not the artist's. The year is
 *   the ceremony's own label for its edition.
 * - A FIRST is the source's own claim, one row per record: a record kept being
 *   broken (each new billion) is listed at the mark that made history.
 * - Every row names a source that was opened and read.
 */

import { CONTINENT_OF, performedCountries, type Continent } from "./performedCountries";
import { flagFor } from "../lib/flagFor";
import { wizkidCareer } from "./career.wizkid";

/** A source: its name as a reader knows it, and its address. */
export type CareerSource = readonly [name: string, url: string];

/** A day ("2021-11-28"), a month ("2019-12") or a year ("2016"): as exact as
 *  the source, never more. */
export type CareerDate = string;

export type CareerShow = {
  date: CareerDate;
  kind: "headline" | "festival";
  /** The tour a headline show belongs to; absent for one outside a tour. */
  tour?: string;
  /** A festival's name, or the name a headline show went by. */
  event?: string;
  venue?: string;
  city: string;
  /** The country, ISO 3166-1 alpha-2. */
  c: string;
  soldOut?: true;
  headlined?: true;
  sources: readonly CareerSource[];
};

/** An entry of Biggest shows: one night, or a run of nights at one venue. */
export type CareerBigShow = { dates: readonly CareerDate[]; venue: string; city: string; c: string };

export type CareerAwardResult = {
  year: number;
  category: string;
  /** The song or the album it was for, if one was named. */
  work?: string;
  won: boolean;
  /** Keys of the artist's `awardSources`. */
  from: readonly string[];
};

export type CareerFirst = {
  /** "history": a first for a country, a genre or a continent, or a record.
   *  "career": a first for the artist. */
  kind: "history" | "career";
  date: CareerDate;
  claim: string;
  source: CareerSource;
};

export type Career = {
  slug: string;
  /** The day the rows were last read at their sources. */
  readOn: string;
  shows: readonly CareerShow[];
  biggest: readonly CareerBigShow[];
  awardSources: Readonly<Record<string, CareerSource>>;
  awards: readonly { ceremony: string; results: readonly CareerAwardResult[] }[];
  firsts: readonly CareerFirst[];
};

/** Every artist with career records, by slug. */
export const careers: Readonly<Record<string, Career>> = { [wizkidCareer.slug]: wizkidCareer };

export const careerFor = (slug: string): Career | undefined => (Object.hasOwn(careers, slug) ? careers[slug] : undefined);

/** The countries not on the tour map (performedCountries), by code. */
const MORE_COUNTRIES: Readonly<Record<string, { name: string; continent: Continent }>> = {
  GM: { name: "Gambia", continent: "Africa" },
  ML: { name: "Mali", continent: "Africa" },
  NE: { name: "Niger", continent: "Africa" },
  SA: { name: "Saudi Arabia", continent: "Asia" },
  SL: { name: "Sierra Leone", continent: "Africa" },
};

export type CareerCountry = { code: string; name: string; flag: string; continent: Continent };

/** A show's country: its name, flag and continent. Throws on a code neither
 *  list knows, so a new country can't drop off a page in silence. */
export function careerCountry(code: string): CareerCountry {
  const flag = flagFor(code);
  const played = performedCountries.find((c) => c.flag === flag);
  if (played) return { code, name: played.name, flag, continent: CONTINENT_OF[played.region] };
  const more = MORE_COUNTRIES[code];
  if (!more) throw new Error(`careers: no country for ${code}; add it to MORE_COUNTRIES in app/data/careers.ts`);
  return { code, flag, ...more };
}
