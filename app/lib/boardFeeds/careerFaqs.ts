/**
 * The questions under an artist's Career Records page and each of its parts,
 * with their answers: what people ask a search engine about an artist, put in
 * the words of the lists above them. Every figure, name and date is read off
 * the same body the page prints, or off the board's two ledgers for the biggest
 * song, so an answer can't say what its pages don't, and a question whose rows
 * the artist hasn't got is not asked.
 *
 * Each answer is read on its own: an assistant quotes one and leaves the page
 * it stood on. So it names the artist, says whose count it gives, and never
 * points at "this page" or "this list". A list nobody can finish (shows,
 * countries, festivals, songs together) is counted with "at least", and a
 * figure that moves carries the day it was read (22 Dec 2026).
 */

import { cardinalWord, count, listed, owner } from "../plural";
import { awardLabel, awardRank } from "../awardName";
import { careerDate, type CareerPart } from "../careerRecords";
import { inSentence } from "../certCountry";
import { byStripOrder, mostCertified } from "../mostCertified";
import { careerStreams } from "../../data/careerStreams";
import type { Career, CareerDate } from "../../data/careers";
import type { CareerBodies } from "./career";
import type { BoardArtist } from "./shared";

export { listed, owner };

export type CareerFaq = { q: string; a: string };

const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "18 December 2026", "December 2019" or "2016": a date in full, as exact as
 *  its source. */
export function fullDate(d: CareerDate): string {
  careerDate(d); // throws on what isn't a date
  const [year, month, day] = d.split("-");
  return [day && Number(day), month && MONTHS[Number(month) - 1], year].filter(Boolean).join(" ");
}

/** Whole years from a birthday to a day. */
const ageOn = (born: CareerDate, day: string) => Number(day.slice(0, 4)) - Number(born.slice(0, 4)) - (day.slice(5) < born.slice(5) ? 1 : 0);

/** A country as a sentence says it: "the United States". (certCountry.ts has
 *  the same for the certifying countries alone.) */
const inWords = (country: string) => (/^(?:United |Republic of |(?:Netherlands|Gambia|Philippines|Bahamas|Maldives|Dominican Republic|Democratic Republic of the Congo)$)/.test(country) ? `the ${country}` : country);
const yearsOf = ({ from, to }: { from: number; to: number }) => (from === to ? `${from}` : `${from} to ${to}`);
const quoted = (title: string) => `“${title}”`;
/** "“One Dance”, with Drake and Kyla" */
const song = (s: { title: string; with?: string }) => `${quoted(s.title)}${s.with ? `, with ${s.with},` : ""}`;
type ShowRow = { date: { iso: string }; city?: string; country: { name: string }; under?: string };
/** A show as a sentence names it: "Detty December Fest in Lagos, Nigeria, on
 *  18 December 2026"; a headline show, whose row names its hall, "at The O2 in
 *  London, …". */
const showWords = (s: ShowRow, venues: ReadonlySet<string>) =>
  `${s.under ? `${venues.has(s.under) ? "at " : ""}${s.under} in ` : "in "}${s.city ? `${s.city}, ` : ""}${inWords(s.country.name)}, ${s.date.iso.length === 10 ? "on" : "in"} ${fullDate(s.date.iso)}`;
/** Shows in a row. Each has commas of its own, so three are kept apart by
 *  semicolons; one or two read as they are. */
const listedShows = (shows: readonly string[]) => (shows.length > 2 ? `${shows.slice(0, -1).join("; ")}; and ${shows.at(-1)}` : listed(shows));

/** The names "the most" can fairly give: up to three from the front of a
 *  ranking, never stopping between two that are level, and never one with a
 *  single song, win or show. Up to five level at the top are all named; past
 *  that none stands out, and none is. */
function leading<T>(ranked: readonly T[], n: (x: T) => number): readonly T[] {
  const several = ranked.filter((x) => n(x) > 1);
  for (const k of [3, 2, 1]) if (several.length <= k || n(several[k - 1]) > n(several[k])) return several.slice(0, k);
  const level = several.filter((x) => n(x) === n(several[0]));
  return level.length <= 5 ? level : [];
}

/** The ceremonies people ask about by name, as a question calls their awards. */
const ASKED: Readonly<Record<string, { one: string; many: string }>> = {
  "Grammy Awards": { one: "Grammy", many: "Grammys" },
  "The Headies": { one: "Headies award", many: "Headies awards" },
  "BET Awards": { one: "BET Award", many: "BET Awards" },
  "MOBO Awards": { one: "MOBO Award", many: "MOBO Awards" },
};

/** One song whichever list names it: Spotify's “soso” is the register's “Soso”.
 *  Words in brackets stay, because a remix is a recording of its own. */
const sameTitle = (x: string, y: string) => x.localeCompare(y, "en", { sensitivity: "base", ignorePunctuation: true }) === 0;

const dayAfter = (iso: string) => new Date(Date.parse(`${iso}T00:00:00Z`) + 86_400_000).toISOString().slice(0, 10);

/** The day each song's own streams were read. The day beside the Streaming
 *  page's total can be another: that total is ChartMasters'. */
const songsReadOn = (c: Career) => careerStreams[c.slug]?.updated;

/**
 * "What is Tyla's biggest song?", by the three things that can be counted: the
 * countries that certified it, the official charts it reached and its Spotify
 * streams. One song that leads all three is the answer; where two or three
 * share them, each is named with what it leads by.
 *
 * Until 22 Dec 2026 the answer was the first of the artist's SHARED songs, so
 * Tyla's was “She Did It Again” over “Water” and Ayra Starr's “Santa” over
 * “Rush”: their own songs were never looked at.
 *
 * - Certifications follow the order of the artist's own "Most certified" strip
 *   (lib/mostCertified), so the two pages can't name different songs. A song
 *   certified in one country says its level there, not "1 country".
 * - Songs level at the top of a measure are named, never hidden: "level with
 *   “Chanel”". Charts with more than three level at the top, or with none of
 *   the level ones leading anything else, tell nobody apart and are left out.
 * - The streams are the song's own count, on the day it was read.
 */
function biggestSong(a: Pick<BoardArtist, "name" | "releases" | "charts">, c: Career, top: { title: string; with?: string; streams: string } | undefined): string | undefined {
  type Measure = { by: string; title: string; say: string };
  const measures: Measure[] = [];
  const levelWith = (titles: readonly string[]) => (titles.length > 0 ? ` (level with ${listed(titles.map(quoted))})` : "");

  const certified = mostCertified(a.releases.filter((r) => r.kind !== "Albums"), a.releases.length);
  const countriesOf = (r: (typeof certified)[number]) => new Set(r.certs.map((x) => x.c)).size;
  const highest = (r: (typeof certified)[number]) => [...r.certs].sort((x, y) => awardRank(y) - awardRank(x))[0];
  const cert = certified[0];
  if (cert) {
    const n = countriesOf(cert);
    const award = highest(cert);
    const level = certified.slice(1).filter((r) => countriesOf(r) === n && (n > 1 || awardRank(highest(r)) === awardRank(award)));
    if (level.length < 3)
      measures.push({ by: "certifications", title: cert.title, say: `${n > 1 ? `certified in ${n} countries` : `${awardLabel(award)} in ${inSentence(award.c)}`}${levelWith(level.map((r) => r.title))}` });
  }

  const charted = a.charts.filter((r) => r.kind !== "Albums" && r.entries.length > 0);
  const most = Math.max(0, ...charted.map((r) => r.entries.length));
  const leaders = charted.filter((r) => r.entries.length === most);
  const elsewhere = [measures[0]?.title, top?.title].filter((x): x is string => x !== undefined);
  const chart = leaders.length === 1 ? leaders[0] : leaders.length <= 3 ? leaders.find((r) => elsewhere.some((title) => sameTitle(title, r.title))) : undefined;
  if (chart) measures.push({ by: "official charts", title: chart.title, say: `on ${count(most, "official chart", "official charts")}${levelWith(leaders.filter((r) => r !== chart).map((r) => r.title))}` });

  const read = songsReadOn(c);
  if (top && read) measures.push({ by: "Spotify streams", title: top.title, say: `streamed ${top.streams} times (read ${fullDate(read)})` });
  if (measures.length === 0) return undefined;

  const led: Measure[][] = [];
  for (const m of measures) {
    const same = led.find((g) => sameTitle(g[0].title, m.title));
    if (same) same.push(m);
    else led.push([m]);
  }
  // Whoever else is on the record is named, as the lists of shared songs name them.
  const withWhom = (title: string) => (top && sameTitle(top.title, title) ? top.with : undefined) ?? c.songs?.find((x) => x.onBoard?.includes(title) || sameTitle(x.title, title))?.with;
  const part = (g: readonly Measure[], first: boolean) =>
    `${first ? "By" : "by"} ${listed(g.map((m) => m.by))}${first ? `, ${owner(a.name)} biggest song` : " it"} is ${quoted(g[0].title)}, ${withWhom(g[0].title) ? `with ${withWhom(g[0].title)}, ` : ""}${listed(g.map((m) => m.say))}`;
  return `${led.length > 1 ? "It depends on the measure. " : ""}${led.map((g, i) => part(g, i === 0)).join("; ")}.`;
}

/** A first-year row that says how a career began: a first record of any kind,
 *  or a signing. “First solo woman at No. 1” is neither. */
const FIRST_RELEASE = /\b(?:first|debut) (?:record|single|song|album|EP|release)\b/i;
const SIGNING = /\bsign(?:s|ed) (?:to|with)\b/i;

/** A claim carried on after a colon: "First single: “Mr Rebel”, produced by
 *  herself" → "first single, “Mr Rebel”, produced by herself". A claim that
 *  opens with a title keeps its capital. */
const carriedOn = (claim: string) => claim.replace(/^(?:First|Her|His|Signs|Signed|Went)\b/, (word) => word.toLowerCase()).replace(/^(first \w+): /, "$1, ");

type Faqs = Record<"hub" | CareerPart, CareerFaq[]>;

/** `today` is the day the feed is built (an age moves with it); `board` the
 *  names of the artists on the board. */
export function careerFaqs(a: Pick<BoardArtist, "name" | "fullName" | "releases" | "charts">, c: Career, b: CareerBodies, { today, board }: { today: string; board: ReadonlySet<string> }): Faqs {
  const { name, fullName } = a;
  const whose = owner(name);
  const { tours, "biggest-shows": biggest, places, festivals, awards, firsts, albums, collaborations, streaming, timeline, "film-tv": filmTv, "brands-honours": brands } = b;
  const ask = (q: string, a: string | null | undefined | false): CareerFaq[] => (a ? [{ q, a }] : []);

  // The road: the artist's own shows, on the Tours page and the Festivals page,
  // and with the guest spots every list the board has. An answer that says "the
  // Afrobeats Board lists" counts them all.
  const ownLists = [...(tours ? [...tours.tours, ...(tours.others ? [tours.others] : [])] : []), ...(festivals ? [festivals] : [])];
  const notPlayed = [...ownLists, ...(tours?.guests ? [tours.guests] : [])].flatMap((l) => l.unplayed ?? []);
  const [cancelled, postponed, absent] = (["cancelled", "postponed", "absent"] as const).map((status) => notPlayed.filter((r) => r.status === status).length);
  const toCome = notPlayed.filter((r) => r.status === "upcoming").sort((x, y) => x.date.iso.localeCompare(y.date.iso));
  // The own shows that were played, newest first; a show dated to its month
  // alone comes after the month's dated ones.
  const ownPlayed = ownLists.flatMap((l) => l.rows).sort((x, y) => y.date.iso.localeCompare(x.date.iso));
  const last = ownPlayed[0];
  // A later show of their own that is listed and not known to have been played.
  const laterUnplayed = ownLists.flatMap((l) => l.unplayed ?? []).some((r) => last && r.date.iso > last.date.iso);
  // The day "next" is true on: the day the rows were read or, once a listed show
  // has passed, the day after it. Never the day the feed is built, when nobody
  // read a thing.
  const passed = c.shows.flatMap((s) => (s.status === "upcoming" && s.date < today ? [s.date] : [])).sort().at(-1);
  const asOf = passed && passed >= c.readOn ? dayAfter(passed) : c.readOn;
  // This year's: the artist's own, and the guest spots beside them.
  const year = today.slice(0, 4);
  const inYear = (r: { date: { iso: string } }) => r.date.iso.startsWith(year);
  const thisYear = ownPlayed.filter(inYear);
  const thisYearIn = [...new Set(thisYear.map((r) => r.country.name))];
  const spotsThisYear = (tours?.guests?.rows ?? []).filter(inYear).length;
  const halls = new Set(c.shows.flatMap((s) => (s.kind === "headline" && s.venue ? [s.venue] : [])));
  const show = (s: ShowRow) => showWords(s, halls);
  const played = tours?.tours.filter((t) => t.shows > 0) ?? [];
  const soldOut = c.shows.filter((s) => !s.status && s.kind === "headline" && s.soldOut && s.venue);
  // A hall with the nights it sold out, the hall of the latest night first.
  const soldOutHalls = new Map<string, CareerDate[]>();
  for (const s of [...soldOut].sort((x, y) => y.date.localeCompare(x.date))) {
    const hall = `${s.venue}${s.city ? ` in ${s.city}` : ""}`;
    soldOutHalls.set(hall, [s.date, ...(soldOutHalls.get(hall) ?? [])]);
  }
  const soldOutVenues = [...soldOutHalls].map(([hall, nights]) => `${hall} (${listed([...new Set(nights.map((d) => d.slice(0, 4)))])})`);
  const [fullest, fullNights] = [...soldOutHalls].sort(([, x], [, y]) => y.length - x.length)[0] ?? ["", []];

  // The awards: a ceremony's wins and the rest of its nominations, and the
  // honours under Brands and honours with them (Paul, 30 Dec 2026: "a total of
  // his awards and honors"). Brand deals and nominations aren't among them.
  const honours = brands?.honours.length ?? 0;
  const honoursToo = (won: number) => `With ${honours > 0 ? `${count(honours, "honour", "honours")} as well` : "no honours listed"}, ${name} has ${count(won + honours, "award or honour", "awards and honours")} in all.`;
  const byWins = [...(awards?.ceremonies ?? [])].sort((x, y) => y.won - x.won || x.name.localeCompare(y.name)).filter((x) => x.won > 0);
  const mostWins = leading(byWins, (x) => x.won);
  const asked = Object.entries(ASKED).flatMap(([ceremony, { one, many }]) => {
    const found = awards?.ceremonies.find((x) => x.name === ceremony);
    if (!found) return [];
    const wins = found.results.filter((r) => r.won);
    const named = wins.slice(0, 3).map((r) => `${r.category}${r.work ? ` for ${quoted(r.work)}` : ""} (${r.year})`);
    // Nominations whose ceremony is still to come are said to be so.
    const pending = found.results.filter((r) => r.pending);
    const due = [...new Set(pending.map((r) => r.year))].join(" and ");
    const still =
      pending.length === 0
        ? ""
        : pending.length === found.nominated
          ? `, ${found.nominated === 1 ? "still" : "all still"} to be decided at the ${due} ${many}`
          : `, ${pending.length} of them still to be decided at the ${due} ${many}`;
    const more = found.nominated > 0 ? `, and ${count(found.nominated, "more nomination", "more nominations")}${still}` : "";
    return ask(
      `How many ${many} does ${name} have?`,
      wins.length === 0
        ? `${name} hasn't won a ${one} yet, from ${count(found.nominated, "nomination", "nominations")}${still}.`
        : `${name} has ${count(wins.length, one, many)}${more}. ${wins.length > named.length ? `The latest wins are ${listed(named)}.` : `${wins.length === 1 ? "The win is" : "The wins are"} ${listed(named)}.`}`,
    );
  });

  // The other stars, by the songs shared with each and what stands beside them.
  const partners = new Map<string, { songs: NonNullable<typeof collaborations>["rows"]; weight: number }>();
  for (const r of collaborations?.rows ?? [])
    for (const star of r.with.split(/, | and /)) {
      const p = partners.get(star) ?? { songs: [], weight: 0 };
      partners.set(star, { songs: [...p.songs, r], weight: p.weight + r.peaks.length + r.certs.length });
    }
  const stars = [...partners].map(([star, p]) => ({ star, ...p }));
  const bySongs = [...stars].sort((x, y) => y.songs.length - x.songs.length || y.weight - x.weight || x.star.localeCompare(y.star));
  const mostSongs = leading(bySongs, (x) => x.songs.length);
  // The three biggest partnerships, and every one with another artist on the board.
  const duos = stars
    .filter((x) => x.songs.length > 1)
    .sort((x, y) => y.weight - x.weight || x.star.localeCompare(y.star))
    .filter((x, i) => i < 3 || board.has(x.star));

  const songsStreamed = streaming?.groups.flatMap((g) => g.songs) ?? [];
  const songsRead = songsReadOn(c);
  const onlyAlbums = albums?.rows.filter((r) => r.kind === "album") ?? [];
  // A compilation, a live album or a mixtape is listed and counted, but the first
  // and the latest album are studio albums: the ones a reader means.
  const formOf = (title: string) => c.albums?.find((x) => x.title === title)?.form;
  const studioAlbums = onlyAlbums.filter((r) => !formOf(r.title));
  const onlyEps = albums?.rows.filter((r) => r.kind === "ep") ?? [];
  // The album still to come, until one out after its announcement is in the list.
  const next = onlyAlbums.some((r) => c.nextAlbum && r.date.iso >= c.nextAlbum.titled.date) ? undefined : c.nextAlbum;
  const nth = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"][onlyAlbums.length];
  const certifiedIn = (r: { certs: readonly { c: string }[] }) => new Set(r.certs.map((x) => x.c)).size;
  // Two albums certified in as many countries stand in the order of the board's
  // own "Most certified" strip: more certifications, then the heavier award.
  const topAlbum = onlyAlbums.filter((r) => r.certs.length > 0).sort((x, y) => certifiedIn(y) - certifiedIn(x) || byStripOrder(x, y))[0];
  const oldestFirst = <T,>(xs: readonly T[]) => [...xs].reverse();
  const dated = (r: { title: string; date: { iso: string } }) => `${quoted(r.title)} (${r.date.iso.slice(0, 4)})`;
  const albumDated = (r: { title: string; date: { iso: string } }) => {
    const form = formOf(r.title);
    return form ? `${quoted(r.title)} (${r.date.iso.slice(0, 4)}, ${form === "live" ? "a live album" : `a ${form}`})` : dated(r);
  };
  // The songs on screen, for a row that opens with the song's name: those in a
  // series or on a film's soundtrack, and those on the music released with it.
  const songsIn = (where: RegExp) =>
    (filmTv?.rows ?? []).flatMap((r) => {
      const song = /^“([^”]+)”, (.+)$/.exec(r.what);
      return song && where.test(song[2]) ? [`${r.title} (${quoted(song[1])}, ${r.date.iso.slice(0, 4)})`] : [];
    });
  const onScreen = songsIn(/\b(?:series|season|soundtrack)\b/);
  const withFilm = songsIn(/\b(?:album|EP)\b/);
  const documentaries = filmTv?.rows.filter((r) => /documentary/i.test(r.what)) ?? [];
  const brandNames = [...new Set([...(c.deals ?? [])].sort((x, y) => y.date.localeCompare(x.date)).flatMap((d) => (d.brand ? [d.brand] : [])))];
  const headlined = [...new Set((festivals?.rows ?? []).filter((r) => r.tag === "headlined").map((r) => r.under!))];
  const repeated = [...(festivals?.rows ?? []).reduce((m, r) => m.set(r.under!, (m.get(r.under!) ?? 0) + 1), new Map<string, number>())].sort((x, y) => y[1] - x[1] || x[0].localeCompare(y[0]));
  // The festivals asked after by name: the artist's own sets, then the guest
  // spots, then the dates billed and not played.
  const byName = ["Coachella", "Glastonbury"].flatMap((festival) => {
    const there = (r: { under?: string }) => (r.under ?? "").includes(festival);
    const oldest = <T extends { date: { iso: string } }>(rows: readonly T[]) => [...rows].sort((x, y) => x.date.iso.localeCompare(y.date.iso));
    const own = oldest((festivals?.rows ?? []).filter(there));
    const spots = oldest((tours?.guests?.rows ?? []).filter(there));
    const missed = oldest([...(festivals?.unplayed ?? [])].filter((r) => there(r) && (r.status === "absent" || r.status === "cancelled")));
    const sets = listed(spots.map((r) => `${r.under} (${fullDate(r.date.iso)})`));
    return ask(
      `Has ${name} performed at ${festival}?`,
      [
        own.length > 0 && `Yes. ${name} played ${own[0].under}${own[0].city ? ` in ${own[0].city}` : ""} on ${listed(own.map((r) => fullDate(r.date.iso)))}.`,
        spots.length > 0 && (own.length > 0 ? `${name} was also a guest in ${sets}.` : `Only as a guest: ${name} joined ${sets}.`),
        missed.length > 0 && `${name} was billed for ${listed(missed.map((r) => fullDate(r.date.iso)))}, and ${missed.some((r) => r.status === "cancelled") ? "the set was cancelled" : "didn’t appear"}.`,
      ]
        .filter(Boolean)
        .join(" "),
    );
  });
  const placeRows = places?.continents.flatMap((x) => x.countries).sort((x, y) => y.shows - x.shows || x.name.localeCompare(y.name)) ?? [];
  const mostShows = leading(placeRows, (x) => x.shows);
  const africa = places?.continents.find((x) => x.name === "Africa");
  // "First African artist to headline Rolling Loud" → "the first African artist to headline Rolling Loud (2022)"
  const isFirst = (firsts?.history ?? []).filter((f) => /^First (?:[A-Z]\w+ )+artist /.test(f.claim)).map((f) => `the f${f.claim.slice(1)} (${f.date.iso.slice(0, 4)})`);
  const guinness = (firsts?.history ?? []).flatMap((f) => {
    const record = /^Guinness World Record for (.+)$/.exec(f.claim)?.[1];
    return record ? [`${record} (${f.date.iso.slice(0, 4)})`] : [];
  });
  // "Rolling Stone’s best song of 2021: “Essence”" → "best song of 2021 (“Essence”)"
  const rollingStone = [...(c.honours ?? [])]
    .sort((x, y) => y.date.localeCompare(x.date))
    .flatMap((h) => {
      const [, list, place] = /^Rolling Stone’s (.+?): (.+)$/.exec(h.claim) ?? [];
      return list ? [`${list} (${place})`] : [];
    });
  const firstHit = firsts?.career.map((f) => /^First hit: (.+)$/.exec(f.claim)).find(Boolean);
  // How the career began: of the first year's rows, the oldest that names a
  // first record or a signing, else the oldest there is. Not asked where the
  // career file says none of them is a start.
  const firstYear = c.startUnsourced ? [] : [...(timeline?.years.at(-1)?.rows ?? [])].reverse();
  const start = firstYear.find((r) => FIRST_RELEASE.test(r.claim) || SIGNING.test(r.claim)) ?? firstYear[0];
  // “God Sent”: a row that is a title and nothing else reads as one.
  const startClaim = start && (a.releases.some((r) => r.title === start.claim) ? quoted(start.claim) : carriedOn(start.claim));
  // "Signs to Empire Mates Entertainment" → "signed to Empire Mates Entertainment (2009)"
  const deals = [...(c.moments ?? [])]
    .filter((m) => /^Signs /.test(m.claim))
    .sort((x, y) => x.date.localeCompare(y.date))
    .map((m) => `${m.claim.replace(/^Signs /, "signed ")} (${m.date.slice(0, 4)})`);

  return {
    hub: [
      ...ask(`What is ${whose} real name?`, c.born && fullName !== name && `${whose} real name is ${fullName}. ${name} was born ${c.born.date.length === 10 ? "on" : "in"} ${fullDate(c.born.date)} in ${c.born.place}.`),
      ...ask(`How old is ${name}?`, c.born?.date.length === 10 && `${name} is ${ageOn(c.born.date, today)} years old, born on ${fullDate(c.born.date)}.`),
      ...ask(
        `How many awards, albums and shows does ${name} have?`,
        awards && albums && places && `${name} has ${count(awards.won, "award win", "award wins")}, ${listed([count(albums.count, "album", "albums"), ...(albums.eps > 0 ? [count(albums.eps, "EP", "EPs")] : [])])}, and at least ${count(places.shows, "headline and festival show", "headline and festival shows")} in ${count(places.count, "country", "countries")}.`,
      ),
      ...ask(`What is ${whose} biggest song?`, biggestSong(a, c, songsStreamed[0])),
    ],
    tours: [
      ...ask(
        `When is ${whose} next show?`,
        toCome.length > 0
          ? `As of ${fullDate(asOf)}, ${whose} next ${toCome.length === 1 ? "show is" : "shows are"} ${listedShows(toCome.slice(0, 3).map(show))}.`
          : last && `As of ${fullDate(asOf)}, the Afrobeats Board lists no announced ${name} show. The most recent one it lists ${laterUnplayed ? "as played " : ""}${show(last).startsWith("at ") ? "was" : "is"} ${show(last)}.`,
      ),
      // From three shows on: in January the year has none to speak of, and the
      // question waits.
      ...ask(
        `How many shows has ${name} done in ${year}?`,
        thisYear.length >= 3 &&
          `${name} has played at least ${thisYear.length} headline and festival shows in ${year}, ${thisYearIn.length === 1 ? `all in ${inWords(thisYearIn[0])}` : `in ${thisYearIn.length} countries`}${spotsThisYear > 0 ? `, plus ${count(spotsThisYear, "guest spot", "guest spots")}` : ""}. The latest was ${show(thisYear[0])}. Only shows a report says were played are counted.`,
      ),
      ...ask(
        `How many tours has ${name} done?`,
        played.length > 0 && `${name} has done ${count(played.length, "tour", "tours")} with at least one night played: ${listed(played.map((t) => `${t.name} (${yearsOf(t)}, ${count(t.shows, "show", "shows")})`))}.`,
      ),
      ...ask(
        `Which ${name} shows were cancelled or postponed?`,
        cancelled + postponed + absent > 0 &&
          `Of the ${name} shows the Afrobeats Board lists, ${listed(
            [
              cancelled > 0 && `${count(cancelled, "date was", "dates were")} cancelled`,
              postponed > 0 && `${postponed} ${postponed === 1 ? "was" : "were"} postponed`,
              absent > 0 && `${absent} went ahead without ${name}`,
            ].filter((x): x is string => Boolean(x)),
          )}. ${cancelled + postponed + absent === 1 ? "It is listed with its source, and isn't counted as played" : "Each is listed with its source, and none is counted as played"}.`,
      ),
    ],
    "biggest-shows": [
      ...ask(
        `What is ${whose} biggest show?`,
        biggest?.rows[0].figures &&
          `${whose} biggest reported box office is ${biggest.rows[0].venue} in ${biggest.rows[0].city}, ${biggest.rows[0].when}: ${biggest.rows[0].figures.tickets} tickets and ${biggest.rows[0].figures.revenue}${biggest.rows[0].shows > 1 ? ` over ${biggest.rows[0].shows} nights` : ""}.${
            biggest.rows[1]?.figures ? ` Next is ${biggest.rows[1].venue} in ${biggest.rows[1].city}, ${biggest.rows[1].when}, with ${biggest.rows[1].figures.tickets} tickets and ${biggest.rows[1].figures.revenue}.` : ""
          }`,
      ),
      ...ask(`Which venues has ${name} sold out?`, soldOutVenues.length > 0 && `Reports say ${name} sold out ${listed([...soldOutVenues.slice(0, 6), ...(soldOutVenues.length > 6 ? [`${soldOutVenues.length - 6} more`] : [])])}.`),
      ...ask(`How many times has ${name} sold out ${fullest}?`, fullNights.length > 1 && `Reports say ${name} has sold out ${fullest} ${fullNights.length} times: ${listed(fullNights.map(fullDate))}.`),
    ],
    places: [
      ...ask(
        `How many countries has ${name} performed in?`,
        places && `${name} has played in at least ${count(places.count, "country", "countries")}. The Afrobeats Board counts ${count(places.shows, "show", "shows")} a report says ${places.shows === 1 ? "was" : "were"} played${mostShows.length > 0 ? `, the most in ${listed(mostShows.map((x) => `${inWords(x.name)} (${x.shows})`))}` : ""}; only ${whose} own headline and festival shows count.`,
      ),
      // From five on. The reports found of an artist's African shows are often
      // from one or two countries, which is not the answer to "which".
      ...ask(`Which African countries has ${name} performed in?`, africa && africa.countries.length >= 5 && `${name} has played in at least ${africa.countries.length} African countries: ${listed(africa.countries.map((x) => inWords(x.name)))}.`),
    ],
    festivals: [
      ...ask(`Which festivals has ${name} headlined?`, headlined.length > 0 && `${name} has headlined ${count(headlined.length, "festival", "festivals")}, ${headlined.length > 6 ? "among them " : ""}${listed(headlined.slice(0, 6))}.`),
      ...ask(
        `How many festivals has ${name} played?`,
        festivals && `${name} has played at least ${count(festivals.count, "festival", "festivals")}${festivals.shows === festivals.count ? "" : ` (${festivals.shows} festival shows)`} in ${count(festivals.countries, "country", "countries")}.${repeated[0] && repeated[0][1] > (repeated[1]?.[1] ?? 1) ? ` The one played most is ${repeated[0][0]}, ${repeated[0][1]} times.` : ""}`,
      ),
      ...byName,
    ],
    awards: [
      ...ask(
        `How many awards has ${name} won?`,
        awards && awards.won > 0 && `As of ${fullDate(c.readOn)}, ${name} has won ${count(awards.won, "award", "awards")} and has ${count(awards.nominated, "more nomination", "more nominations")}, across ${count(awards.ceremonies.length, "ceremony", "ceremonies")}. ${honoursToo(awards.won)} ${
            mostWins.length > 0
              ? `The most wins are from ${listed(mostWins.map((x) => `${x.name} (${x.won})`))}.`
              : awards.won === 1
                ? `The win is from ${byWins[0].name}.`
                : `No ceremony has given ${name} more than ${cardinalWord(byWins[0].won)}: the wins are from ${listed([...byWins.slice(0, 6).map((x) => x.name), ...(byWins.length > 6 ? [`${byWins.length - 6} more`] : [])])}.`
          }`,
      ),
      ...asked,
    ],
    firsts: [
      ...ask(`What records does ${name} hold?`, isFirst.length > 0 && `${name} is ${listed(isFirst.slice(0, 3))}. The Afrobeats Board lists ${count(firsts!.count, "first or record", "firsts and records")} for ${name}, each with its source.`),
      ...ask(`Does ${name} have a Guinness World Record?`, guinness.length > 0 && `Yes. Guinness World Records lists ${name} for ${listed(guinness)}.`),
      ...ask(`What was ${whose} first hit?`, firstHit && `${whose} first hit was ${firstHit[1]}, in ${fullDate(firsts!.career.find((f) => f.claim === firstHit[0])!.date.iso)}.`),
    ],
    albums: [
      ...ask(
        `How many albums does ${name} have?`,
        onlyAlbums.length > 0 && `${name} has ${count(onlyAlbums.length, "album", "albums")}: ${listed(oldestFirst(onlyAlbums).map(albumDated))}.${onlyEps.length > 0 ? ` There ${onlyEps.length === 1 ? "is" : "are"} also ${count(onlyEps.length, "EP", "EPs")}: ${listed(oldestFirst(onlyEps).map(dated))}.` : ""}`,
      ),
      ...ask(
        `What is ${whose} latest album?`,
        studioAlbums.length > 0 &&
          `${whose} latest album is ${quoted(studioAlbums[0].title)}, released ${studioAlbums[0].date.iso.length === 10 ? "on" : "in"} ${fullDate(studioAlbums[0].date.iso)}.${
            albums!.rows[0].kind === "ep" ? ` The EP ${song(albums!.rows[0])} came after it, ${albums!.rows[0].date.iso.length === 10 ? "on" : "in"} ${fullDate(albums!.rows[0].date.iso)}.` : ""
          }`,
      ),
      ...ask(
        `What songs are on ${whose} ${quoted(studioAlbums[0]?.title ?? "")}?`,
        studioAlbums[0]?.tracklist && `${whose} ${quoted(studioAlbums[0].title)} has ${count(studioAlbums[0].tracklist.songs.length, "song", "songs")}: ${listed(studioAlbums[0].tracklist.songs.map((s) => quoted(s.title)))}.`,
      ),
      ...ask(
        `When is ${whose} new album coming out?`,
        next &&
          `${name} had announced no release date by ${fullDate(c.readOn)}. The next album${nth ? `, the ${nth},` : ""} is called ${quoted(next.title)}, the title given at ${next.titled.at} on ${fullDate(next.titled.date)}${
            next.finished ? `, and ${name} told the crowd at ${next.finished.at} on ${fullDate(next.finished.date)} that it is finished` : ""
          }.`,
      ),
      ...ask(
        `What is ${whose} most certified album?`,
        topAlbum && `${whose} most certified album is ${dated(topAlbum)}, certified in ${count(certifiedIn(topAlbum), "country", "countries")}: ${listed(topAlbum.certs.map((x) => `${inWords(x.country)} (${x.label})`))}.`,
      ),
      ...ask(`What was ${whose} first album?`, studioAlbums.length > 0 && `${whose} first album was ${quoted(studioAlbums.at(-1)!.title)}, released ${studioAlbums.at(-1)!.date.iso.length === 10 ? "on" : "in"} ${fullDate(studioAlbums.at(-1)!.date.iso)}.`),
    ],
    collaborations: [
      ...ask(
        `Which artists has ${name} worked with most?`,
        bySongs.length > 0 &&
          `The Afrobeats Board lists ${count(collaborations!.count, "song", "songs")} ${name} shares with ${
            mostSongs.length > 0
              ? `other stars, the most with ${listed(mostSongs.map((x) => `${x.star} (${x.songs.length})`))}`
              : `${bySongs.length > 3 ? "other stars, such as " : ""}${listed(bySongs.slice(0, 3).map((x) => x.star))}, and no star is on more than ${cardinalWord(bySongs[0].songs.length)}`
          }.`,
      ),
      ...duos.flatMap((x) =>
        ask(
          `What songs do ${name} and ${x.star} have together?`,
          `${name} and ${x.star} have at least ${x.songs.length} songs together: ${listed([...x.songs].sort((p, q) => p.year - q.year || p.title.localeCompare(q.title)).map((s) => `${quoted(s.title)} (${s.year})`))}.`,
        ),
      ),
    ],
    streaming: [
      ...ask(
        `What is ${whose} most streamed song on Spotify?`,
        songsStreamed.length > 0 && `${whose} most streamed song on Spotify is ${song(songsStreamed[0]).replace(/,$/, "")}: ${songsStreamed[0].streams} streams${songsRead ? ` (read ${fullDate(songsRead)})` : ""}.${songsStreamed[1] ? ` Next is ${songsStreamed[1].title === songsStreamed[0].title && !songsStreamed[1].with ? "the solo " : ""}${song(songsStreamed[1]).replace(/,$/, "")}: ${songsStreamed[1].streams}.` : ""}`,
      ),
      ...ask(
        `How many Spotify streams does ${name} have?`,
        // kworb lists fewer songs than an artist is credited on, so its total is a floor.
        streaming && `${name} has ${streaming.source.name === "Kworb" ? `at least ${streaming.total} Spotify streams, counting the songs Kworb lists for ${name}` : `${streaming.total} Spotify streams across every song ${name} is credited on`}, as read on ${fullDate(streaming.readOn.iso)}. ${count(streaming.count, "song is", "songs are")} past 100 million.`,
      ),
    ],
    timeline: [
      ...ask(
        `When did ${whose} career start?`,
        start && (FIRST_RELEASE.test(start.claim) ? `${name} has been releasing music since ${fullDate(start.date.iso)}: ${startClaim}.` : `On the Afrobeats Board, ${whose} timeline starts in ${fullDate(start.date.iso)}: ${startClaim}.`),
      ),
      ...ask(`Which record labels has ${name} signed with?`, deals.length > 0 && `${name} ${listed(deals)}.`),
    ],
    "film-tv": [
      ...ask(
        `Is there a documentary about ${name}?`,
        documentaries.length > 0 &&
          `Yes. The latest documentary about ${name} is ${dated(documentaries[0])}: ${documentaries[0].what}.${documentaries.length > 1 ? ` There ${documentaries.length === 2 ? "is" : "are"} also ${listed(documentaries.slice(1).map(dated))}.` : ""}`,
      ),
      ...ask(
        `Which films and TV series use ${whose} songs?`,
        onScreen.length > 0 &&
          `${whose} songs are in, or on the soundtrack of, ${listed(onScreen)}.${withFilm.length > 0 ? ` ${name} is also on the music released with ${listed(withFilm)}.` : ""}`,
      ),
    ],
    "brands-honours": [
      ...ask(`Which brands has ${name} worked with?`, brandNames.length > 0 && brands && `${name} has worked with ${listed(brandNames)}.`),
      ...ask(`Which Rolling Stone lists is ${name} on?`, rollingStone.length > 0 && `${name} is on ${count(rollingStone.length, "Rolling Stone list", "Rolling Stone lists")}: ${listed(rollingStone)}.`),
    ],
  };
}
