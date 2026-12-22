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
 * A list of shows has two halves. `rows` are the ones played, and every total
 * is theirs alone. `unplayed` are the rest, each with what became of it and
 * the source that says so: called off, moved, missed, unconfirmed or still to
 * come. A list with none leaves the half out.
 *
 * The orders (round 16's notes): tours newest first, a tour's dates as they
 * were played; every other list newest first; continents and their countries
 * by shows, most first; ceremonies by results, most first; songs by plays, and
 * shared songs by the plaques and chart entries beside them, most first. A
 * date less exact than its neighbours (a month, a year) comes after them.
 */

import { bigShowFigures, careerDate, careerPartsOf, careerTotals, festivalName, ownShows, runWhen, timelineOf, wasPlayed, type CareerPart } from "../careerRecords";
import { careerCountry, careerFor, type Career, type CareerDate, type CareerMoment, type CareerOnBoard, type CareerShow, type CareerSource } from "../../data/careers";
import { countryMeta } from "../../data/afrobeats";
import { careerStreams } from "../../data/careerStreams";
import { streamsAnchors, type StreamsAnchor } from "../../data/careerStreamsAnchors";
import { badgeWeight } from "../certs";
import { CONTINENT_ORDER } from "../revenueByCountry";
import { count } from "../plural";
import { homeCodeFor } from "../certScope";
import { certOut, segmentsOf, type Seo } from "./artist";
import { careerFaqs, listed, owner } from "./careerFaqs";
import { artistRef, boardArtistBySlug, boardArtists, careerHref, certStamp, chartStamp, isBillboardRow, liveBoardOf, newest, peakMeta, type BoardArtist } from "./shared";

/** A date for sorting: what it leaves out reads as zero, so a month or a year
 *  sorts before every day inside it. */
const sortKey = (d: CareerDate): string => `${d}${"-00".repeat(3 - d.split("-").length)}`;
const byDate = <T extends { date: CareerDate }>(a: T, b: T): number => sortKey(a.date).localeCompare(sortKey(b.date));
const newestFirst = <T extends { date: CareerDate }>(a: T, b: T): number => byDate(b, a);

const distinct = <T>(xs: readonly T[]): T[] => [...new Set(xs)];
const yearOf = (d: CareerDate): number => Number(d.slice(0, 4));

const sourceOut = ([name, url]: CareerSource) => ({ name, url });

/** A dated line with its source. */
const momentOut = (m: CareerMoment) => ({ date: careerDate(m.date), claim: m.claim, source: sourceOut(m.source) });

/** One show as a row: its day, its city and country (the country alone where
 *  the source names no town), the line under them (the venue; the event's name
 *  for a festival or a guest spot) and its tag. A festival is named without
 *  its year, which the day already gives: some rows had it and some hadn't,
 *  and one festival was then counted as two. */
function showRow(s: CareerShow) {
  const country = careerCountry(s.c);
  const under = s.kind === "headline" ? (s.venue ?? s.event) : s.kind === "festival" ? s.event && festivalName(s.event) : s.event;
  return {
    date: careerDate(s.date),
    ...(s.city ? { city: s.city } : {}),
    country: { name: country.name, flag: country.flag },
    ...(under ? { under } : {}),
    // Sold out on a headline show, Headlined on a festival: the tag each list
    // carries. A festival a source calls sold out isn't the artist's sell-out,
    // and nor is somebody else's night.
    tag: s.kind === "festival" ? (s.headlined ? ("headlined" as const) : null) : s.kind === "headline" && s.soldOut ? ("sold-out" as const) : null,
  };
}

/** A show that wasn't played, with what became of it by `today` and the source
 *  that says so, and the venue it was announced for: `under` names a festival
 *  or a guest spot by its event. One still to come whose day has passed has no
 *  report yet, so it reads as unconfirmed until one is in. */
function unplayedRow(s: CareerShow, today: string) {
  const { tag, ...row } = showRow(s);
  void tag; // sold out is a word for a night that happened
  const past = s.date < today.slice(0, s.date.length);
  return { ...row, ...(s.venue ? { venue: s.venue } : {}), status: s.status === "upcoming" && past ? ("unconfirmed" as const) : s.status!, source: sourceOut(s.sources[0]) };
}

/** A list's two halves: the shows played, then the rest of what was announced
 *  (left out when there is none). */
function halves(shows: readonly CareerShow[], order: (a: CareerShow, b: CareerShow) => number, today: string) {
  const unplayed = shows.filter((s) => !wasPlayed(s)).sort(order);
  return {
    rows: shows.filter(wasPlayed).sort(order).map(showRow),
    ...(unplayed.length > 0 ? { unplayed: unplayed.map((s) => unplayedRow(s, today)) } : {}),
  };
}

const countriesIn = (shows: readonly CareerShow[]): number => distinct(shows.map((s) => s.c)).length;

function toursOf(c: Career, today: string) {
  const headline = c.shows.filter((s) => s.kind === "headline");
  if (!headline.some(wasPlayed)) return null;
  const tours = distinct(headline.flatMap((s) => (s.tour ? [s.tour] : [])))
    .map((name) => {
      const all = headline.filter((s) => s.tour === name).sort(byDate);
      const played = all.filter(wasPlayed);
      // A tour is dated by the nights played; by its plan when none was.
      const dated = played.length > 0 ? played : all;
      return {
        last: sortKey(dated.at(-1)!.date),
        tour: { name, from: yearOf(dated[0].date), to: yearOf(dated.at(-1)!.date), shows: played.length, countries: countriesIn(played), ...halves(all, byDate, today) },
      };
    })
    .sort((a, b) => b.last.localeCompare(a.last))
    .map((x) => x.tour);
  const others = headline.filter((s) => !s.tour);
  const guests = c.shows.filter((s) => s.kind === "guest");
  return {
    // A tour called off before its first night is listed, not counted.
    count: tours.filter((t) => t.shows > 0).length,
    tours,
    others: others.length > 0 ? { shows: others.filter(wasPlayed).length, countries: countriesIn(others.filter(wasPlayed)), ...halves(others, newestFirst, today) } : null,
    guests: guests.length > 0 ? { shows: guests.filter(wasPlayed).length, ...halves(guests, newestFirst, today) } : null,
  };
}

function festivalsOf(c: Career, today: string) {
  const shows = c.shows.filter((s) => s.kind === "festival");
  const played = shows.filter(wasPlayed);
  if (played.length === 0) return null;
  // A festival played twice is one festival and two shows.
  return { count: distinct(played.map((s) => festivalName(s.event!))).length, shows: played.length, countries: countriesIn(played), ...halves(shows, newestFirst, today) };
}

/** Most first, then by name. */
const byShows = <T extends { shows: number; name: string }>(a: T, b: T) => b.shows - a.shows || a.name.localeCompare(b.name);

function placesOf(c: Career) {
  const own = ownShows(c);
  if (own.length === 0) return null;
  const codes = distinct(own.map((s) => s.c));
  const rows = codes.map((code) => {
    const shows = own.filter((s) => s.c === code);
    const { name, flag, continent } = careerCountry(code);
    const cities = distinct(shows.flatMap((s) => (s.city ? [s.city] : [])))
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
  return { count: codes.length, shows: own.length, continents };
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

/** How much a ceremony weighs, lightest number first: the Grammys, the
 *  Oscars and the Golden Globes in that order; then the big international
 *  music awards; then Africa's big music awards; then other international
 *  awards and honours; then every other ceremony. */
const CEREMONY_WEIGHT: Readonly<Record<string, number>> = {
  "Grammy Awards": 1,
  "Academy Awards": 1.1,
  "Golden Globe Awards": 1.2,
  ...Object.fromEntries(
    [
      "Brit Awards", "American Music Awards", "Billboard Music Awards", "BET Awards", "MTV Video Music Awards", "MTV Europe Music Awards",
      "MOBO Awards", "iHeartRadio Music Awards", "Soul Train Music Awards", "NAACP Image Awards", "Juno Awards", "ECHO Awards",
      "Ivor Novello Awards", "Critics' Choice Awards", "Latin American Music Awards", "BET Hip Hop Awards",
    ].map((name) => [name, 2]),
  ),
  ...Object.fromEntries(
    [
      "The Headies", "All Africa Music Awards", "MTV Africa Music Awards", "South African Music Awards", "Trace Awards", "Soundcity MVP Awards",
      "Channel O Music Video Awards", "Metro FM Music Awards", "Ghana Music Awards", "African Muzik Magazine Awards", "Net Honours",
      "TurnTable Music Awards", "The Future Awards", "Nigeria Entertainment Awards",
    ].map((name) => [name, 3]),
  ),
  ...Object.fromEntries(
    [
      "People's Choice Awards", "Nickelodeon Kids' Choice Awards", "Teen Choice Awards", "MTV Movie & TV Awards", "Billboard Women in Music",
      "Billboard Global Power Players", "Billboard R&B's No. 1s", "Apple Music Awards", "Amazon Music Awards", "World Music Awards", "Urban Music Awards",
      "LOS40 Music Awards", "Les Flammes", "Music Awards Japan", "Myx Music Awards", "iHeartRadio Much Music Video Awards", "Satellite Awards",
      "Black Reel Awards", "Hollywood Music in Media Awards", "Society of Composers & Lyricists Awards", "Guild of Music Supervisors Awards",
      "Hollywood Critics Association Creative Arts Awards", "Houston Film Critics Society Awards", "Georgia Film Critics Association Awards",
      "African-American Film Critics Association Awards", "ASCAP Awards", "BMI Awards", "BMI London Awards", "BMI R&B/Hip-Hop Awards",
      "O2 Silver Clef Awards", "GQ Men of the Year", "Glamour Awards", "Elle Style Awards", "International Reggae and World Music Awards",
    ].map((name) => [name, 4]),
  ),
};
// Looked up without regard to letter case, so "BRIT Awards" and "Brit Awards" weigh the same.
const WEIGHT_BY_LOWER_CASE: Readonly<Record<string, number>> = Object.fromEntries(
  Object.entries(CEREMONY_WEIGHT).map(([name, weight]) => [name.toLowerCase(), weight]),
);
export const ceremonyWeight = (name: string): number => WEIGHT_BY_LOWER_CASE[name.toLowerCase()] ?? 5;

function awardsOf(c: Career) {
  const { awardsWon: won, awardsNominated: lost } = careerTotals(c);
  // The page lists every nomination not won, the ones still to be decided too.
  const nominated = lost + c.awards.reduce((n, a) => n + a.results.filter((r) => r.pending).length, 0);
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
          .map(({ r }) => ({ year: r.year, category: r.category, ...(r.work ? { work: r.work } : {}), won: r.won, ...(r.pending ? { pending: true as const } : {}) })),
      };
    })
    // The weightiest ceremonies first; within a weight, the most results.
    .sort((x, y) => ceremonyWeight(x.name) - ceremonyWeight(y.name) || y.results.length - x.results.length || y.won - x.won || x.name.localeCompare(y.name));
  return { count: won + nominated, won, nominated, ceremonies };
}

function firstsOf(c: Career) {
  if (c.firsts.length === 0) return null;
  const list = (kind: "history" | "career") =>
    c.firsts
      .filter((f) => f.kind === kind)
      .sort(newestFirst)
      .map(momentOut);
  return { count: c.firsts.length, history: list("history"), career: list("career") };
}

/** A release's rows on the board's two ledgers: every chart peak, best first,
 *  and every plaque, heaviest first, as the Charts and Certifications pages
 *  print them, each with its country's name and flag. */
function ledgersOf(a: BoardArtist, onBoard: CareerOnBoard | undefined, albums: boolean) {
  const named = (r: { title: string; kind: string }) => Boolean(onBoard?.includes(r.title)) && (r.kind === "Albums") === albums;
  const home = homeCodeFor(a.country);
  return {
    peaks: a.charts
      .filter(named)
      .flatMap((r) => r.entries)
      .map((e) => ({ c: e.c, country: peakMeta(a, e.c).name, flag: peakMeta(a, e.c).flag, body: peakMeta(a, e.c).body, peak: e.peak, ...(e.note ? { note: e.note } : {}), billboard: isBillboardRow(a, e.c) }))
      .sort((x, y) => x.peak - y.peak),
    certs: a.releases
      .filter(named)
      .flatMap((r) => r.certs)
      .sort((x, y) => badgeWeight(y) - badgeWeight(x))
      .map((x) => ({ ...certOut(x, home), country: countryMeta(x.c).name, flag: countryMeta(x.c).flag })),
  };
}

function albumsOf(a: BoardArtist, c: Career) {
  if (!c.albums?.length) return null;
  const rows = [...c.albums].sort(newestFirst).map((al) => ({
    title: al.title,
    kind: al.kind,
    ...(al.with ? { with: al.with } : {}),
    date: careerDate(al.date),
    source: sourceOut(al.source),
    ...ledgersOf(a, al.onBoard, true),
  }));
  return { count: rows.filter((r) => r.kind === "album").length, eps: rows.filter((r) => r.kind === "ep").length, rows };
}

function collaborationsOf(a: BoardArtist, c: Career) {
  if (!c.songs?.length) return null;
  const streams = new Map((careerStreams[c.slug]?.songs ?? []).map((s) => [s.id, s.streams.toLocaleString("en-US")]));
  const rows = c.songs
    .map((x) => {
      const played = x.spotify ? streams.get(x.spotify) : undefined;
      return { title: x.title, with: x.with, year: x.year, ...(played ? { streams: played } : {}), ...ledgersOf(a, x.onBoard, false) };
    })
    // Biggest first, by what stands beside each: its plaques and chart entries.
    .sort((x, y) => y.peaks.length + y.certs.length - (x.peaks.length + x.certs.length) || (x.peaks[0]?.peak ?? Infinity) - (y.peaks[0]?.peak ?? Infinity) || y.year - x.year || x.title.localeCompare(y.title));
  return { count: rows.length, rows };
}

/** The marks the Streaming page groups by, highest first. */
const MARKS = [
  { from: 1_000_000_000, label: "1 billion" },
  { from: 500_000_000, label: "500 million" },
  { from: 100_000_000, label: "100 million" },
] as const;

/** A song as Spotify titles it, "Essence (feat. Justin Bieber & Tems)", read
 *  as a title and the names with it, the artist's own left out. */
function spotifyTitle(raw: string, own: string): { title: string; with?: string } {
  const m = /^(.*?)\s*\((?:feat\.|with)\s+([^)]+)\)/i.exec(raw);
  if (!m) return { title: raw };
  const names = m[2].split(/\s*(?:,|&| and )\s*/).filter((n) => n.toLowerCase() !== own.toLowerCase());
  return { title: m[1], ...(names.length > 0 ? { with: names.length > 1 ? `${names.slice(0, -1).join(", ")} and ${names.at(-1)}` : names[0] } : {}) };
}

const dayAfter = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

/** The Streaming page's total, its day and whose count it is: ChartMasters' where it was read
 *  (../../data/careerStreamsAnchors.ts; Paul, 18 Dec 2026). With kworb's total on the day after
 *  ChartMasters' last day known, every later kworb reading plus the songs only ChartMasters counts,
 *  as they stood that day; otherwise ChartMasters' own total, dated the day after its last day as
 *  kworb's pages are, while it is the higher. kworb's own total where ChartMasters wasn't read. */
export function streamsShown(
  read: { spotify: string; updated: string; total: number; totals?: Readonly<Record<string, number>>; paired?: { day: string; total: number } },
  anchor: StreamsAnchor | undefined,
  name: string,
) {
  const kworb = { total: read.total, updated: read.updated, source: { name: "Kworb", url: `https://kworb.net/spotify/artist/${read.spotify}_songs.html` } };
  if (anchor === undefined) return kworb;
  const source = { name: "ChartMasters", url: `https://chartmasters.org/spotify-streaming-numbers-tool/?artist_spotify_id=${read.spotify}&artist_name=${encodeURIComponent(name)}` };
  // kworb's total that next day: typed in the readings file, else pinned or kept by the Stats live run.
  const day = dayAfter(anchor.through);
  const paired = anchor.kworb ?? (read.paired?.day === day ? read.paired.total : undefined) ?? read.totals?.[day];
  if (paired !== undefined && read.updated > anchor.through) return { total: read.total + anchor.total - paired, updated: read.updated, source };
  if (anchor.total > read.total) return { total: anchor.total, updated: dayAfter(anchor.through), source };
  return kworb;
}

function streamingOf(a: BoardArtist, c: Career) {
  const read = careerStreams[c.slug];
  if (!read?.songs.length) return null;
  const songs = [...read.songs]
    .sort((x, y) => y.streams - x.streams)
    .map((s) => {
      const named = c.songs?.find((x) => x.spotify === s.id);
      return { ...(named ? { title: named.title, with: named.with } : spotifyTitle(s.title, a.name)), value: s.streams, streams: s.streams.toLocaleString("en-US") };
    });
  const groups = MARKS.map((m, i) => ({ mark: m.label, songs: songs.filter((s) => s.value >= m.from && (i === 0 || s.value < MARKS[i - 1].from)).map(({ value, ...s }) => (void value, s)) })).filter((g) => g.songs.length > 0);
  const shown = streamsShown(read, streamsAnchors[c.slug], a.name);
  return {
    count: songs.length,
    total: shown.total.toLocaleString("en-US"),
    readOn: careerDate(shown.updated),
    source: shown.source,
    groups,
  };
}

function timelineFeed(c: Career) {
  if (!c.moments?.length) return null;
  const rows = timelineOf(c).sort(newestFirst);
  const years = distinct(rows.map((r) => yearOf(r.date)));
  return { count: rows.length, from: years.at(-1)!, years: years.map((year) => ({ year, rows: rows.filter((r) => yearOf(r.date) === year).map(momentOut) })) };
}

function filmTvOf(c: Career) {
  if (!c.screen?.length) return null;
  // Titles, not nights: a show played twice is one title and two rows.
  return { count: distinct(c.screen.map((x) => x.title)).length, rows: [...c.screen].sort(newestFirst).map((x) => ({ date: careerDate(x.date), title: x.title, what: x.what, source: sourceOut(x.source) })) };
}

function brandsOf(c: Career) {
  const deals = [...(c.deals ?? [])].sort(newestFirst).map(momentOut);
  const honours = [...(c.honours ?? [])].sort(newestFirst).map(momentOut);
  return deals.length + honours.length > 0 ? { count: deals.length + honours.length, deals, honours } : null;
}

/** What each part lists: its body, or null where the artist has no rows for it. */
export type CareerBodies = {
  tours: ReturnType<typeof toursOf>;
  "biggest-shows": ReturnType<typeof biggestOf>;
  places: ReturnType<typeof placesOf>;
  festivals: ReturnType<typeof festivalsOf>;
  awards: ReturnType<typeof awardsOf>;
  firsts: ReturnType<typeof firstsOf>;
  albums: ReturnType<typeof albumsOf>;
  collaborations: ReturnType<typeof collaborationsOf>;
  streaming: ReturnType<typeof streamingOf>;
  timeline: ReturnType<typeof timelineFeed>;
  "film-tv": ReturnType<typeof filmTvOf>;
  "brands-honours": ReturnType<typeof brandsOf>;
};

/** Who the history is for, in the claims' own words: "First African, First
 *  Nigerian". Read off the rows, so no page says it of an artist whose rows
 *  don't. */
const firstOfWhom = (claims: readonly string[]): string =>
  distinct(claims.flatMap((x) => /^First ((?:[A-Z][a-z]+ )*[A-Z][a-z]+) (?:artist|act|album|song|singer)\b/.exec(x)?.[1] ?? []))
    .filter((who) => who !== "Afrobeats")
    .slice(0, 2)
    .map((who) => `First ${who}`)
    .join(", ");

/** `today` is the day the feed is built: it decides whether a show still to
 *  come has passed. */
export function careerFeed(slug: string, today: string = new Date().toISOString().slice(0, 10)) {
  const a = boardArtistBySlug(slug);
  const c = a ? careerFor(a.slug) : undefined;
  if (!a || !c) return null;

  const tours = toursOf(c, today);
  const biggest = biggestOf(a, c);
  const places = placesOf(c);
  const festivals = festivalsOf(c, today);
  const awards = awardsOf(c);
  const firsts = firstsOf(c);
  const albums = albumsOf(a, c);
  const collaborations = collaborationsOf(a, c);
  const streaming = streamingOf(a, c);
  const timeline = timelineFeed(c);
  const filmTv = filmTvOf(c);
  const brandsHonours = brandsOf(c);
  const parts: CareerBodies = {
    tours,
    "biggest-shows": biggest,
    places,
    festivals,
    awards,
    firsts,
    albums,
    collaborations,
    streaming,
    timeline,
    "film-tv": filmTv,
    "brands-honours": brandsHonours,
  };

  const seoOf = (title: string, description: string): Seo => ({ title, description, shareTitle: title, shareDescription: description, noindex: false });
  // The first wording that fits: search results cut a title past 60
  // characters and a description past 160, so a longer artist or guest name
  // drops to the shorter wording instead of being cut mid-word.
  const fit = (limit: number, ...wordings: string[]) => wordings.find((w) => w.length <= limit) ?? wordings.at(-1)!;
  const since = Math.min(...c.shows.filter(wasPlayed).map((s) => yearOf(s.date)));
  const guinness = (firsts?.history ?? []).filter((f) => f.claim.startsWith("Guinness World Record for ")).length;
  const toCome = [tours, festivals].some((x) => x && [x, ...("tours" in x ? [...x.tours, x.others, x.guests] : [])].some((l) => l && "unplayed" in l && l.unplayed?.some((r) => r.status === "upcoming")));
  // The two festivals played most, then by name: the ones a reader looks for.
  const festivalNames = festivals
    ? distinct(festivals.rows.map((r) => r.under!))
        .map((name) => ({ name, shows: festivals.rows.filter((r) => r.under === name).length }))
        .sort(byShows)
        .slice(0, 2)
        .map((f) => f.name)
    : [];
  // The ceremonies a reader asks about by name, where the artist has a result.
  const known = Object.entries({ "Grammy Awards": "the Grammys", "BET Awards": "BET", "MOBO Awards": "MOBO", "The Headies": "The Headies" }).flatMap(([ceremony, name]) => (awards?.ceremonies.some((x) => x.name === ceremony) ? [name] : []));
  const stars = distinct((collaborations?.rows ?? []).map((r) => r.with.split(/, | and /)[0]));
  const seo: Record<"hub" | CareerPart, Seo | null> = {
    hub: seoOf(
      `${a.name} Career Records — Tours, Awards${albums ? ", Albums" : ""} & Firsts`,
      `${owner(a.name)} career on one page: ${[
        awards && `${count(awards.won, "award win", "award wins")} and ${count(awards.nominated, "more nomination", "more nominations")}`,
        places && `${count(places.shows, "show", "shows")} in ${count(places.count, "country", "countries")}`,
        albums && albums.count > 0 && count(albums.count, "album", "albums"),
        firsts && `${count(firsts.count, "first or record", "firsts and records")}`,
      ]
        .filter(Boolean)
        .join(", ")}, each checked against a source.`,
    ),
    tours:
      tours &&
      seoOf(
        `${a.name} Tour Dates & Concerts — Every Show Since ${since}`,
        `Every ${a.name} tour and concert, date by date: ${count(tours.count, "tour", "tours")}${tours.others ? `, ${count(tours.others.shows, "other headline show", "other headline shows")}` : ""}, sold-out nights, and the dates called off or moved${toCome ? ", with the next show" : ""}.`,
      ),
    "biggest-shows":
      biggest &&
      seoOf(
        `${owner(a.name)} Biggest Shows — Tickets & Box Office`,
        `${owner(a.name)} biggest shows, with the tickets and money taken where reported${biggest.top ? `, led by ${biggest.top.tickets} tickets at ${biggest.top.venue}, ${biggest.top.city} in ${biggest.top.year}` : ""}.`,
      ),
    places: places && seoOf(`Where ${a.name} Has Performed — ${places.count}+ ${places.count === 1 ? "Country" : "Countries"}`, `The countries and cities ${a.name} has played, with the number of shows in each: ${count(places.shows, "show", "shows")} in ${count(places.count, "country", "countries")}, each checked against a report.`),
    festivals:
      festivals &&
      seoOf(
        `${a.name} Festivals — Every Festival Played & Headlined`,
        fit(
          160,
          `${count(festivals.shows, "festival show", "festival shows")} by ${a.name} in ${count(festivals.countries, "country", "countries")}${festivalNames.length > 1 ? `, ${listed(festivalNames)} among them` : ""}, newest first, with the ones headlined marked.`,
          `${count(festivals.shows, "festival show", "festival shows")} by ${a.name} in ${count(festivals.countries, "country", "countries")}${festivalNames.length > 0 ? `, ${festivalNames[0]} among them` : ""}, newest first, with the ones headlined marked.`,
        ),
      ),
    awards:
      awards &&
      seoOf(
        `${a.name} Awards & Nominations — ${count(awards.won, "Win", "Wins")}, Full List`,
        `Every award ${a.name} has won or been up for: ${count(awards.won, "win", "wins")} and ${count(awards.nominated, "more nomination", "more nominations")} across ${count(awards.ceremonies.length, "ceremony", "ceremonies")}${known.length > 0 ? `, ${listed(known)} among them` : ""}.`,
      ),
    firsts:
      firsts &&
      seoOf(
        `${a.name} Firsts and Records — ${firstOfWhom(firsts.history.map((f) => f.claim)) || "History Made"}`,
        `The history ${a.name} made and the career firsts behind it: ${count(firsts.count, "first or record", "firsts and records")}${guinness > 0 ? `, ${count(guinness, "Guinness World Record", "Guinness World Records")} among them` : ""}, each with its date and its source.`,
      ),
    albums:
      albums &&
      seoOf(
        fit(60, `${a.name} Albums in Order — Release Dates, Charts & Plaques`, `${a.name} Albums in Order — Dates, Charts & Plaques`),
        `${owner(a.name)} ${[albums.count > 0 && count(albums.count, "album", "albums"), albums.eps > 0 && count(albums.eps, "EP", "EPs")].filter(Boolean).join(" and ")} in order, from “${albums.rows.at(-1)!.title}” (${albums.rows.at(-1)!.date.iso.slice(0, 4)}) to “${albums.rows[0].title}” (${albums.rows[0].date.iso.slice(0, 4)}), with release dates, chart peaks and plaques.`,
      ),
    collaborations:
      collaborations &&
      seoOf(
        fit(
          60,
          `${a.name} Collaborations — Songs With ${stars.slice(0, 2).join(", ")}${stars.length > 2 ? " & More" : ""}`,
          `${a.name} Collaborations — Songs With ${stars[0]}${stars.length > 1 ? " & More" : ""}`,
        ),
        `${owner(a.name)} ${count(collaborations.count, "biggest song", "biggest songs")} with other stars, ${listed([...stars.slice(0, 4), ...(stars.length > 4 ? ["more"] : [])])}, with every official chart peak and plaque.`,
      ),
    streaming:
      streaming &&
      seoOf(
        `${a.name} Spotify Streams — ${count(streaming.count, "Song", "Songs")} Past 100 Million`,
        `${a.name} has ${count(streaming.count, "song", "songs")} past 100 million Spotify streams, led by “${streaming.groups[0].songs[0].title}” with ${streaming.groups[0].songs[0].streams}, and ${streaming.total} streams across every credit.`,
      ),
    timeline:
      timeline &&
      seoOf(`${a.name} Career Timeline — ${timeline.from} to Now, Year by Year`, `${owner(a.name)} career year by year since ${timeline.from}: ${count(timeline.count, "moment", "moments")}, the first signing, the albums, the awards and the history made, each with its source.`),
    "film-tv":
      filmTv &&
      seoOf(`${a.name} Movies & TV — Films, Documentaries, TV Nights`, `Every film, documentary and big night on TV with ${a.name} in it, from “${filmTv.rows.at(-1)!.title}” (${filmTv.rows.at(-1)!.date.iso.slice(0, 4)}) to “${filmTv.rows[0].title}” (${filmTv.rows[0].date.iso.slice(0, 4)}).`),
    "brands-honours":
      brandsHonours &&
      seoOf(
        `${a.name} Endorsement Deals & Honours — Full List`,
        `The brands ${a.name} has signed with and the honours along the way: ${[brandsHonours.deals.length > 0 && count(brandsHonours.deals.length, "deal", "deals"), brandsHonours.honours.length > 0 && count(brandsHonours.honours.length, "honour or magazine cover", "honours and magazine covers")].filter(Boolean).join(" and ")}, newest first, each with its source.`,
      ),
  };

  return {
    // The hub prints the live placements and the tabs the other counts, so the
    // newest of them dates the body.
    dataAsOf: newest([c.readOn, certStamp(a), chartStamp(a), liveBoardOf(a.slug)?.updated, streaming?.readOn.iso]),
    data: {
      artist: artistRef(a),
      segments: segmentsOf(a),
      href: careerHref(a.slug),
      ...(c.born ? { born: { date: careerDate(c.born.date), place: c.born.place } } : {}),
      figures: { ...careerTotals(c), top: biggest?.top ?? null },
      parts: careerPartsOf(c).map((key) => ({ key, count: parts[key]!.count, href: careerHref(a.slug, key) })),
      tours,
      biggest,
      places,
      festivals,
      awards,
      firsts,
      albums,
      collaborations,
      streaming,
      timeline,
      filmTv,
      brandsHonours,
      faqs: careerFaqs(a, c, parts, { today, board: new Set(boardArtists.map((x) => x.name)) }),
      seo,
      lastModified: c.readOn,
    },
  };
}

export type CareerFeed = NonNullable<ReturnType<typeof careerFeed>>;
