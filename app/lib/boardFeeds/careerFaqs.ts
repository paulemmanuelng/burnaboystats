/**
 * The questions under an artist's Career Records page and each of its parts,
 * with their answers: what people ask a search engine about an artist, put in
 * the words of the lists above them. Every figure, name and date is read off
 * the same body the page prints, so an answer can't say what its page doesn't,
 * and a question whose rows the artist hasn't got is not asked. Each answer
 * stands on its own: it names the artist and needs no other line to be read.
 */

import { count } from "../plural";
import { careerDate, type CareerPart } from "../careerRecords";
import type { Career, CareerDate } from "../../data/careers";
import type { CareerBodies } from "./career";

export type CareerFaq = { q: string; a: string };

/** "Wizkid's", "Tems'". */
export const owner = (name: string): string => `${name}${name.endsWith("s") ? "'" : "'s"}`;

/** "a", "a and b", "a, b and c". */
export const listed = (xs: readonly string[]): string => (xs.length < 2 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`);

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
/** A show as a sentence names it: "Detty December Fest in Lagos, Nigeria, on
 *  18 December 2026". */
const showWords = (s: { date: { iso: string }; city?: string; country: { name: string }; under?: string }) =>
  `${s.under ? `${s.under} in ` : ""}${s.city ? `${s.city}, ` : ""}${inWords(s.country.name)}, ${s.date.iso.length === 10 ? "on" : "in"} ${fullDate(s.date.iso)}`;

/** The ceremonies people ask about by name, as a question calls their awards. */
const ASKED: Readonly<Record<string, { one: string; many: string }>> = {
  "Grammy Awards": { one: "Grammy", many: "Grammys" },
  "The Headies": { one: "Headies award", many: "Headies awards" },
  "BET Awards": { one: "BET Award", many: "BET Awards" },
  "MOBO Awards": { one: "MOBO Award", many: "MOBO Awards" },
};

type Faqs = Record<"hub" | CareerPart, CareerFaq[]>;

/** `today` is the day the feed is built (an age moves with it); `board` the
 *  names of the artists on the board. */
export function careerFaqs({ name, fullName }: { name: string; fullName: string }, c: Career, b: CareerBodies, { today, board }: { today: string; board: ReadonlySet<string> }): Faqs {
  const whose = owner(name);
  const { tours, "biggest-shows": biggest, places, festivals, awards, firsts, albums, collaborations, streaming, timeline, "film-tv": filmTv, "brands-honours": brands } = b;
  const ask = (q: string, a: string | null | undefined | false): CareerFaq[] => (a ? [{ q, a }] : []);

  // The road: every list of shows on the Tours page, and the festivals.
  const tourLists = tours ? [...tours.tours, ...(tours.others ? [tours.others] : []), ...(tours.guests ? [tours.guests] : [])] : [];
  const unplayedOn = (lists: readonly { unplayed?: readonly { status: string }[] }[], status: string) => lists.flatMap((l) => l.unplayed ?? []).filter((r) => r.status === status).length;
  const toCome = [...tourLists, ...(festivals ? [festivals] : [])]
    .flatMap((l) => l.unplayed ?? [])
    .filter((r) => r.status === "upcoming")
    .sort((x, y) => x.date.iso.localeCompare(y.date.iso));
  const last = [...(tours?.tours.flatMap((t) => t.rows) ?? []), ...(tours?.others?.rows ?? []), ...(festivals?.rows ?? [])].filter((r) => r.date.iso.length === 10).sort((x, y) => y.date.iso.localeCompare(x.date.iso))[0];
  const played = tours?.tours.filter((t) => t.shows > 0) ?? [];
  const off = { cancelled: unplayedOn(tourLists, "cancelled"), postponed: unplayedOn(tourLists, "postponed"), absent: unplayedOn(tourLists, "absent") };
  const soldOut = c.shows.filter((s) => !s.status && s.kind === "headline" && s.soldOut && s.venue);
  // A hall with the nights it sold out, the hall of the latest night first.
  const halls = new Map<string, CareerDate[]>();
  for (const s of [...soldOut].sort((x, y) => y.date.localeCompare(x.date))) {
    const hall = `${s.venue}${s.city ? ` in ${s.city}` : ""}`;
    halls.set(hall, [s.date, ...(halls.get(hall) ?? [])]);
  }
  const soldOutVenues = [...halls].map(([hall, nights]) => `${hall} (${listed([...new Set(nights.map((d) => d.slice(0, 4)))])})`);
  const [fullest, fullNights] = [...halls].sort(([, x], [, y]) => y.length - x.length)[0] ?? ["", []];

  // The awards: a ceremony's wins and the rest of its nominations.
  const byWins = [...(awards?.ceremonies ?? [])].sort((x, y) => y.won - x.won || x.name.localeCompare(y.name)).filter((x) => x.won > 0);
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
  const most = [...stars].sort((x, y) => y.songs.length - x.songs.length || y.weight - x.weight || x.star.localeCompare(y.star)).slice(0, 3);
  // The three biggest partnerships, and every one with another artist on the board.
  const duos = stars
    .filter((x) => x.songs.length > 1)
    .sort((x, y) => y.weight - x.weight || x.star.localeCompare(y.star))
    .filter((x, i) => i < 3 || board.has(x.star));

  const songsStreamed = streaming?.groups.flatMap((g) => g.songs) ?? [];
  // The first of the shared songs has the most plaques and chart entries beside
  // it; with no plaque yet, no song is called the biggest.
  const biggestSong = collaborations?.rows.find((r, i) => i === 0 && r.certs.length > 0);
  const onlyAlbums = albums?.rows.filter((r) => r.kind === "album") ?? [];
  // A compilation or a live album is listed and counted, but the first and
  // the latest album are studio albums: the ones a reader means.
  const formOf = (title: string) => c.albums?.find((x) => x.title === title)?.form;
  const studioAlbums = onlyAlbums.filter((r) => !formOf(r.title));
  const onlyEps = albums?.rows.filter((r) => r.kind === "ep") ?? [];
  // The album still to come, until one out after its announcement is in the list.
  const next = onlyAlbums.some((r) => c.nextAlbum && r.date.iso >= c.nextAlbum.titled.date) ? undefined : c.nextAlbum;
  const nth = ["first", "second", "third", "fourth", "fifth", "sixth", "seventh", "eighth", "ninth", "tenth"][onlyAlbums.length];
  const certifiedIn = (r: { certs: readonly { c: string }[] }) => new Set(r.certs.map((x) => x.c)).size;
  const mostCertified = [...onlyAlbums].sort((x, y) => certifiedIn(y) - certifiedIn(x)).find((r) => r.certs.length > 0);
  const oldestFirst = <T,>(xs: readonly T[]) => [...xs].reverse();
  const dated = (r: { title: string; date: { iso: string } }) => `${quoted(r.title)} (${r.date.iso.slice(0, 4)})`;
  const albumDated = (r: { title: string; date: { iso: string } }) => {
    const form = formOf(r.title);
    return form ? `${quoted(r.title)} (${r.date.iso.slice(0, 4)}, ${form === "live" ? "a live album" : "a compilation"})` : dated(r);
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
  const start = timeline?.years.at(-1)?.rows.at(-1);
  // "Signs to Empire Mates Entertainment" → "signed to Empire Mates Entertainment (2009)"
  const deals = [...(c.moments ?? [])]
    .filter((m) => /^Signs /.test(m.claim))
    .sort((x, y) => x.date.localeCompare(y.date))
    .map((m) => `${m.claim.replace(/^Signs /, "signed ")} (${m.date.slice(0, 4)})`);

  return {
    hub: [
      ...ask(`What is ${whose} real name?`, c.born && fullName !== name && `${whose} real name is ${fullName}. ${name} was born on ${fullDate(c.born.date)} in ${c.born.place}.`),
      ...ask(`How old is ${name}?`, c.born?.date.length === 10 && `${name} is ${ageOn(c.born.date, today)} years old, born on ${fullDate(c.born.date)}.`),
      ...ask(
        `How many awards, albums and shows does ${name} have?`,
        awards && albums && places && `${name} has ${count(awards.won, "award win", "award wins")}, ${listed([count(albums.count, "album", "albums"), ...(albums.eps > 0 ? [count(albums.eps, "EP", "EPs")] : [])])}, and ${count(places.shows, "headline and festival show", "headline and festival shows")} played in ${count(places.count, "country", "countries")}.`,
      ),
      ...ask(
        `What is ${whose} biggest song?`,
        biggestSong &&
          `${whose} biggest song by plaques and chart entries is ${quoted(biggestSong.title)} (${biggestSong.year}), with ${biggestSong.with}. It is certified in ${count(new Set(biggestSong.certs.map((x) => x.c)).size, "country", "countries")}${biggestSong.streams ? ` and has ${biggestSong.streams} Spotify streams` : ""}.`,
      ),
    ],
    tours: [
      ...ask(
        `When is ${whose} next show?`,
        toCome.length > 0
          ? `${whose} next ${toCome.length === 1 ? "show on this list is" : "shows on this list are"} ${listed(toCome.slice(0, 3).map(showWords))}.`
          : last && `This list has no ${name} show still to come. The last one played was ${showWords(last)}.`,
      ),
      ...ask(
        `How many tours has ${name} done?`,
        played.length > 0 && `${name} has done ${count(played.length, "tour", "tours")} with at least one night played: ${listed(played.map((t) => `${t.name} (${yearsOf(t)}, ${count(t.shows, "show", "shows")})`))}.`,
      ),
      ...ask(
        `Which ${name} shows were cancelled or postponed?`,
        off.cancelled + off.postponed + off.absent > 0 &&
          `Of the shows on this page, ${listed(
            [
              off.cancelled > 0 && `${count(off.cancelled, "date was", "dates were")} cancelled`,
              off.postponed > 0 && `${off.postponed} ${off.postponed === 1 ? "was" : "were"} postponed`,
              off.absent > 0 && `${off.absent} went ahead without ${name}`,
            ].filter((x): x is string => Boolean(x)),
          )}. Each is listed with its source, and none is counted as played.`,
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
        places && `${name} has played in at least ${count(places.count, "country", "countries")}. This page counts ${count(places.shows, "show", "shows")} a report says were played, the most in ${listed(placeRows.slice(0, 3).map((x) => `${inWords(x.name)} (${x.shows})`))}; only ${whose} own headline and festival shows count.`,
      ),
      ...ask(`Which African countries has ${name} performed in?`, africa && `${name} has played shows in ${count(africa.countries.length, "African country", "African countries")} on this page: ${listed(africa.countries.map((x) => inWords(x.name)))}.`),
    ],
    festivals: [
      ...ask(`Which festivals has ${name} headlined?`, headlined.length > 0 && `${name} has headlined ${count(headlined.length, "festival", "festivals")}, ${headlined.length > 6 ? "among them " : ""}${listed(headlined.slice(0, 6))}.`),
      ...ask(
        `How many festivals has ${name} played?`,
        festivals && `${name} has played ${count(festivals.count, "festival", "festivals")} and ${count(festivals.shows, "festival show", "festival shows")} in ${count(festivals.countries, "country", "countries")}.${repeated[0] && repeated[0][1] > 1 ? ` The one played most is ${repeated[0][0]}, ${repeated[0][1]} times.` : ""}`,
      ),
      ...byName,
    ],
    awards: [
      ...ask(
        `How many awards has ${name} won?`,
        awards && awards.won > 0 && `${name} has won ${count(awards.won, "award", "awards")} and has ${count(awards.nominated, "more nomination", "more nominations")}, across ${count(awards.ceremonies.length, "ceremony", "ceremonies")}. The most wins are from ${listed(byWins.slice(0, 3).map((x) => `${x.name} (${x.won})`))}.`,
      ),
      ...asked,
    ],
    firsts: [
      ...ask(`What records does ${name} hold?`, isFirst.length > 0 && `${name} is ${listed(isFirst.slice(0, 3))}. This page has ${count(firsts!.count, "first or record", "firsts and records")}, each with its source.`),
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
        `When is ${whose} new album coming out?`,
        next &&
          `${name} had announced no release date by ${fullDate(c.readOn)}. The next album${nth ? `, the ${nth},` : ""} is called ${quoted(next.title)}, the title given at ${next.titled.at} on ${fullDate(next.titled.date)}${
            next.finished ? `, and ${name} told the crowd at ${next.finished.at} on ${fullDate(next.finished.date)} that it is finished` : ""
          }.`,
      ),
      ...ask(
        `What is ${whose} most certified album?`,
        mostCertified && `${whose} most certified album is ${dated(mostCertified)}, certified in ${count(certifiedIn(mostCertified), "country", "countries")}: ${listed(mostCertified.certs.map((x) => `${inWords(x.country)} (${x.label})`))}.`,
      ),
      ...ask(`What was ${whose} first album?`, studioAlbums.length > 0 && `${whose} first album was ${quoted(studioAlbums.at(-1)!.title)}, released ${studioAlbums.at(-1)!.date.iso.length === 10 ? "on" : "in"} ${fullDate(studioAlbums.at(-1)!.date.iso)}.`),
    ],
    collaborations: [
      ...ask(
        `Which artists has ${name} worked with most?`,
        most.length > 0 && `${name} has ${count(collaborations!.count, "shared song", "shared songs")} on this page, the most with ${listed(most.map((x) => `${x.star} (${x.songs.length})`))}.`,
      ),
      ...duos.flatMap((x) =>
        ask(
          `What songs do ${name} and ${x.star} have together?`,
          `${name} and ${x.star} have ${x.songs.length} songs on this page: ${listed([...x.songs].sort((p, q) => p.year - q.year || p.title.localeCompare(q.title)).map((s) => `${quoted(s.title)} (${s.year})`))}.`,
        ),
      ),
    ],
    streaming: [
      ...ask(
        `What is ${whose} most streamed song on Spotify?`,
        songsStreamed.length > 0 && `${whose} most streamed song on Spotify is ${song(songsStreamed[0]).replace(/,$/, "")}: ${songsStreamed[0].streams} streams.${songsStreamed[1] ? ` Next is ${songsStreamed[1].title === songsStreamed[0].title && !songsStreamed[1].with ? "the solo " : ""}${song(songsStreamed[1]).replace(/,$/, "")}: ${songsStreamed[1].streams}.` : ""}`,
      ),
      ...ask(
        `How many Spotify streams does ${name} have?`,
        streaming && `${name} has ${streaming.total} Spotify streams across every song ${name} is credited on, as read on ${fullDate(streaming.readOn.iso)}. ${count(streaming.count, "song is", "songs are")} past 100 million.`,
      ),
    ],
    timeline: [
      ...ask(`When did ${whose} career start?`, start && `${whose} timeline starts in ${fullDate(start.date.iso)}: ${start.claim.replace(/^First\b/, "first")}.`),
      ...ask(`Which record labels has ${name} signed with?`, deals.length > 0 && `${name} ${listed(deals)}.`),
    ],
    "film-tv": [
      ...ask(
        `Is there a documentary about ${name}?`,
        documentaries.length > 0 &&
          `Yes. The latest documentary about ${name} is ${dated(documentaries[0])}: ${documentaries[0].what}.${documentaries.length > 1 ? ` This page also lists ${listed(documentaries.slice(1).map(dated))}.` : ""}`,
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
