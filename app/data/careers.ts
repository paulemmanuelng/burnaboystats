/**
 * Career records: the shows, award results, firsts, albums, shared songs, film
 * and TV, deals and honours of an artist on the board, for FaveIQ's Career
 * Records pages (round 16, 17 Dec 2026; the feed is lib/boardFeeds/career.ts).
 * Burna Boy's own tours, awards and firsts stay in tours.ts, awards.ts and
 * firsts.ts; an artist joins the pages by having a file here, named in
 * `careers` below.
 *
 * What a row has to meet:
 * - EVERY SHOW ANNOUNCED OR PLAYED is listed (Paul, 17 Dec 2026: "I want
 *   everything listed"), and only a played one is counted. A row without a
 *   `status` was played, and a report of the night says so: never an
 *   announcement, a ticket page or a tour poster alone. A show that wasn't
 *   played names a report of that (called off, moved, or gone ahead without
 *   the artist). One with no report either way is "unconfirmed", and an
 *   "upcoming" one whose day has passed reads the same until its report is
 *   in; both name the announcement.
 * - A GUEST SPOT is a turn on somebody else's show, at an awards night or at a
 *   private party. It is listed apart and never counted with the artist's own
 *   shows or countries.
 * - "Sold out" and "headlined" are a source's words, never worked out.
 * - AN AWARD RESULT is listed when the ceremony (its own site or winners list)
 *   or a press report of it gives the same result as the open artist list; the
 *   ceremony wins where they differ. An award a ceremony gives to somebody
 *   else on the record (a video's director) is not the artist's. The year is
 *   the ceremony's own label for its edition.
 * - A FIRST is the source's own claim, one row per record: a record kept being
 *   broken (each new billion) is listed at the mark that made history.
 * - AN ALBUM and A SHARED SONG name their rows on the board (`onBoard`): chart
 *   peaks and plaques are read off it, never typed here. A shared song is
 *   listed once it has a plaque, a chart entry or 100 million Spotify streams.
 * - No money in a deal: the figures in the press are guesses.
 * - Every row names a source that was opened and read.
 */

import { CONTINENT_OF, performedCountries, type Continent } from "./performedCountries";
import { flagFor } from "../lib/flagFor";
import { adekunleGoldCareer } from "./career.adekunle-gold";
import { amaaraeCareer } from "./career.amaarae";
import { asakeCareer } from "./career.asake";
import { ayraStarrCareer } from "./career.ayra-starr";
import { blackSherifCareer } from "./career.black-sherif";
import { bnxnCareer } from "./career.bnxn";
import { burnaBoyCareer } from "./career.burna-boy";
import { ckayCareer } from "./career.ckay";
import { davidoCareer } from "./career.davido";
import { fireboyDmlCareer } from "./career.fireboy-dml";
import { kizzDanielCareer } from "./career.kizz-daniel";
import { moliyCareer } from "./career.moliy";
import { mrEaziCareer } from "./career.mr-eazi";
import { odumodublvckCareer } from "./career.odumodublvck";
import { olamideCareer } from "./career.olamide";
import { omahLayCareer } from "./career.omah-lay";
import { oxladeCareer } from "./career.oxlade";
import { remaCareer } from "./career.rema";
import { rugerCareer } from "./career.ruger";
import { seyiVibezCareer } from "./career.seyi-vibez";
import { temsCareer } from "./career.tems";
import { tiwaSavageCareer } from "./career.tiwa-savage";
import { tylaCareer } from "./career.tyla";
import { victonyCareer } from "./career.victony";
import { wizkidCareer } from "./career.wizkid";

/** A source: its name as a reader knows it, and its address. */
export type CareerSource = readonly [name: string, url: string];

/** A day ("2021-11-28"), a month ("2019-12") or a year ("2016"): as exact as
 *  the source, never more. */
export type CareerDate = string;

/** What became of a listed show that wasn't played. */
export type CareerShowStatus = "upcoming" | "cancelled" | "postponed" | "absent" | "unconfirmed";

export type CareerShow = {
  date: CareerDate;
  /** "guest": a turn on somebody else's show, an awards night, a private party. */
  kind: "headline" | "festival" | "guest";
  /** Absent for a show that was played. "postponed": moved off this day (a new
   *  day has its own row); "absent": the show went ahead without the artist. */
  status?: CareerShowStatus;
  /** The tour a headline show belongs to; absent for one outside a tour. */
  tour?: string;
  /** A festival's or a guest spot's name, or the name a headline show went by. */
  event?: string;
  venue?: string;
  /** The town, or the closest place the source gives (a state, an island).
   *  Absent where the source names only the country. */
  city?: string;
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
  /** The nomination is in and the ceremony is still to come: `won` stays
   *  false until it has been held, and it is not a nomination that didn't
   *  win. Clear it, and set `won`, once the result is out. */
  pending?: true;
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

/** The titles a release goes by on the board's two ledgers (afrobeats.ts):
 *  its plaques and its chart entries are read off those rows. */
export type CareerOnBoard = readonly string[];

export type CareerAlbum = {
  title: string;
  kind: "album" | "ep";
  date: CareerDate;
  /** The artist it was made with. */
  with?: string;
  /** A compilation, a live recording or a mixtape: listed with the albums, but
   *  never named as the artist's first or latest album. */
  form?: "compilation" | "live" | "mixtape";
  onBoard?: CareerOnBoard;
  source: CareerSource;
};

export type CareerSong = {
  title: string;
  /** The other artists on it, as a reader would say them: "Drake and Kyla". */
  with: string;
  /** The year it first came out. */
  year: number;
  onBoard?: CareerOnBoard;
  /** Its recording on Spotify, whose page gives the credits and the year. */
  spotify?: string;
  source?: CareerSource;
};

/** An album announced and not yet out: the title the artist gave it, and the
 *  last word on it. Both days are rows of `moments`, which have the sources. */
export type CareerNextAlbum = {
  title: string;
  titled: { date: CareerDate; at: string };
  finished?: { date: CareerDate; at: string };
};

/** A dated line with its source: a signing, a deal, a cover. */
export type CareerMoment = { date: CareerDate; claim: string; source: CareerSource };

/** A deal names its brand, where it has one (a charity's campaign hasn't). */
export type CareerDeal = CareerMoment & { brand?: string };

/** A film, a documentary or a night on television: what it was called, and
 *  what it was. */
export type CareerScreen = { date: CareerDate; title: string; what: string; source: CareerSource };

export type Career = {
  slug: string;
  /** The day the rows were last read at their sources. */
  readOn: string;
  /** The day and the place of birth, where the press prints both. */
  born?: { date: CareerDate; place: string; source: CareerSource };
  shows: readonly CareerShow[];
  biggest: readonly CareerBigShow[];
  awardSources: Readonly<Record<string, CareerSource>>;
  awards: readonly { ceremony: string; results: readonly CareerAwardResult[] }[];
  firsts: readonly CareerFirst[];
  albums?: readonly CareerAlbum[];
  /** The album after the last of `albums`, until it is out. */
  nextAlbum?: CareerNextAlbum;
  /** The songs shared with other artists, by the rule above. */
  songs?: readonly CareerSong[];
  /** Shared songs the board has a row for and `songs` can't carry yet: a row
   *  needs the year the song came out, and no source opened so far gives it.
   *  Nothing here is on a page. Find the year and the song moves to `songs`. */
  undatedSongs?: readonly (Omit<CareerSong, "year"> & { onBoard: CareerOnBoard; source: CareerSource })[];
  /** The moments of the timeline that no other list holds: the firsts and the
   *  albums join it by themselves. */
  moments?: readonly CareerMoment[];
  /** The timeline's oldest row isn't how this career began, and no source
   *  opened so far gives a row that is, so "When did …'s career start?" isn't
   *  asked. Add the row with its source and take this off. */
  startUnsourced?: true;
  screen?: readonly CareerScreen[];
  deals?: readonly CareerDeal[];
  honours?: readonly CareerMoment[];
};

/** Every artist with career records, by slug. */
export const careers: Readonly<Record<string, Career>> = { [wizkidCareer.slug]: wizkidCareer, [temsCareer.slug]: temsCareer, [tylaCareer.slug]: tylaCareer, [ayraStarrCareer.slug]: ayraStarrCareer, [asakeCareer.slug]: asakeCareer, [remaCareer.slug]: remaCareer, [seyiVibezCareer.slug]: seyiVibezCareer, [davidoCareer.slug]: davidoCareer, [omahLayCareer.slug]: omahLayCareer, [fireboyDmlCareer.slug]: fireboyDmlCareer, [blackSherifCareer.slug]: blackSherifCareer, [bnxnCareer.slug]: bnxnCareer, [ckayCareer.slug]: ckayCareer, [kizzDanielCareer.slug]: kizzDanielCareer, [olamideCareer.slug]: olamideCareer, [oxladeCareer.slug]: oxladeCareer, [rugerCareer.slug]: rugerCareer, [tiwaSavageCareer.slug]: tiwaSavageCareer, [victonyCareer.slug]: victonyCareer, [adekunleGoldCareer.slug]: adekunleGoldCareer, [amaaraeCareer.slug]: amaaraeCareer, [moliyCareer.slug]: moliyCareer, [mrEaziCareer.slug]: mrEaziCareer, [odumodublvckCareer.slug]: odumodublvckCareer, [burnaBoyCareer.slug]: burnaBoyCareer };

export const careerFor = (slug: string): Career | undefined => (Object.hasOwn(careers, slug) ? careers[slug] : undefined);

/** The countries not on the tour map (performedCountries), by code. */
const MORE_COUNTRIES: Readonly<Record<string, { name: string; continent: Continent }>> = {
  AO: { name: "Angola", continent: "Africa" },
  CD: { name: "DR Congo", continent: "Africa" },
  CG: { name: "Republic of the Congo", continent: "Africa" },
  CY: { name: "Cyprus", continent: "Europe" },
  CZ: { name: "Czech Republic", continent: "Europe" },
  DJ: { name: "Djibouti", continent: "Africa" },
  DO: { name: "Dominican Republic", continent: "North America" },
  DZ: { name: "Algeria", continent: "Africa" },
  GA: { name: "Gabon", continent: "Africa" },
  GM: { name: "Gambia", continent: "Africa" },
  GN: { name: "Guinea", continent: "Africa" },
  HK: { name: "Hong Kong", continent: "Asia" },
  HR: { name: "Croatia", continent: "Europe" },
  ID: { name: "Indonesia", continent: "Asia" },
  IL: { name: "Israel", continent: "Asia" },
  JP: { name: "Japan", continent: "Asia" },
  LR: { name: "Liberia", continent: "Africa" },
  LU: { name: "Luxembourg", continent: "Europe" },
  ML: { name: "Mali", continent: "Africa" },
  MT: { name: "Malta", continent: "Europe" },
  MW: { name: "Malawi", continent: "Africa" },
  MY: { name: "Malaysia", continent: "Asia" },
  NE: { name: "Niger", continent: "Africa" },
  OM: { name: "Oman", continent: "Asia" },
  PH: { name: "Philippines", continent: "Asia" },
  PL: { name: "Poland", continent: "Europe" },
  PR: { name: "Puerto Rico", continent: "North America" },
  QA: { name: "Qatar", continent: "Asia" },
  SA: { name: "Saudi Arabia", continent: "Asia" },
  SC: { name: "Seychelles", continent: "Africa" },
  SG: { name: "Singapore", continent: "Asia" },
  SL: { name: "Sierra Leone", continent: "Africa" },
  SS: { name: "South Sudan", continent: "Africa" },
  SZ: { name: "Eswatini", continent: "Africa" },
  TG: { name: "Togo", continent: "Africa" },
  TH: { name: "Thailand", continent: "Asia" },
  UA: { name: "Ukraine", continent: "Europe" },
  VI: { name: "U.S. Virgin Islands", continent: "North America" },
  XK: { name: "Kosovo", continent: "Europe" },
  YT: { name: "Mayotte", continent: "Africa" },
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
