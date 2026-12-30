/**
 * What a search result and a shared link say of an artist's Career Records
 * page and of each of its parts. Every figure, name and year is read off the
 * same body the page prints (./career.ts), so a title can't promise what its
 * page hasn't got.
 *
 * Built like lib/boardSnippets.ts: the fullest wording comes first and the last
 * one always fits, whatever the artist's name and however many rows there are.
 * A count agrees with its noun, a page with a single row says so in the
 * singular (one song is never "led by" itself), and a list is named only where
 * the page has a row in it.
 */

import type { Career } from "../../data/careers";
import type { Snippet } from "../boardSnippets";
import type { CareerPart } from "../careerRecords";
import { BOARD_DESCRIPTION_MAX, counted, firstThatFits, TITLE_MAX } from "../searchSnippets";
import type { CareerBodies } from "./career";
import { listed, owner } from "./careerFaqs";

type Body<P extends CareerPart> = NonNullable<CareerBodies[P]>;

const titled = (...wordings: string[]): string => firstThatFits(wordings, TITLE_MAX);
const described = (...wordings: string[]): string => firstThatFits(wordings, BOARD_DESCRIPTION_MAX);
/** A wording that stands only where the page has what it names. */
const when = (has: unknown, ...wordings: string[]): string[] => (has ? wordings : []);

const yearOf = (iso: string): number => Number(iso.slice(0, 4));
const distinct = <T>(xs: readonly T[]): T[] => [...new Set(xs)];

/** Wins and the nominations beyond them, and never a count of nought: an artist yet to win is said to have
 *  nominations only. */
const awardsHeld = (won: number, nominated: number): string[] => {
  if (won === 0) return nominated > 0 ? [counted(nominated, "award nomination", "award nominations")] : [];
  const wins = counted(won, "award win", "award wins");
  return [nominated > 0 ? `${wins} and ${counted(nominated, "more nomination", "more nominations")}` : wins];
};

const hub = (name: string, { tours, awards, places, albums, firsts }: CareerBodies): Snippet => {
  const held = [
    ...(awards ? awardsHeld(awards.won, awards.nominated) : []),
    ...(places ? [`${counted(places.shows, "show", "shows")} in ${counted(places.count, "country", "countries")}`] : []),
    ...(albums && albums.count > 0 ? [counted(albums.count, "album", "albums")] : []),
    ...(firsts ? [counted(firsts.count, "first or record", "firsts and records")] : []),
  ];
  const open = `${owner(name)} career on one page: ${held.join(", ")}`;
  // An artist with shows and no tour is not promised one, here or on the tours page.
  const parts = [
    ...(tours ? [tours.count > 0 ? "Tours" : "Shows"] : []),
    ...when(awards, "Awards"),
    ...when(albums && albums.count > 0, "Albums"),
    ...when(firsts, "Firsts"),
  ];
  return {
    title: titled(...when(parts.length > 0, `${name} Career Records — ${parts.join(", ").replace(/, ([^,]+)$/, " & $1")}`), `${name} Career Records`),
    description: described(`${open}, each checked against a source.`, `${open}, all sourced.`, `${owner(name)} career on one page, all sourced.`),
  };
};

/** How far ahead a show has to be to be called "still to come": the pages may
 *  be served, and searched, for days after this feed is built. */
const AHEAD_DAYS = 14;

/**
 * The years run from the first show played to the last one played or still to
 * come. A show called off, moved or unconfirmed sets neither, and the line
 * doesn't count those: the page lists each with what became of it.
 */
const tours = (name: string, t: Body<"tours">, today: string): Snippet => {
  const own = [...t.tours, ...(t.others ? [t.others] : [])];
  const all = [...own, ...(t.guests ? [t.guests] : [])];
  const upcoming = (lists: typeof all) => lists.flatMap((l) => l.unplayed ?? []).filter((r) => r.status === "upcoming");
  const years = [...all.flatMap((l) => l.rows), ...upcoming(all)].map((r) => yearOf(r.date.iso));
  const [from, to] = [Math.min(...years), Math.max(...years)];

  const later = new Date(Date.parse(`${today}T12:00:00Z`) + AHEAD_DAYS * 86_400_000).toISOString().slice(0, 10);
  const ahead = upcoming(all).filter((r) => r.date.iso > later).length;
  const soldOut = own.flatMap((l) => l.rows).filter((r) => r.tag === "sold-out").length;

  // An artist with shows and no tour is not promised one.
  const head = `${name} ${t.count > 0 ? "Tour Dates & Concerts" : "Concert Dates"} — ${from === to ? from : `${from} to ${to}`}`;
  const others = t.others?.shows ?? 0;
  const guests = t.guests?.shows ?? 0;
  const played = listed([
    ...when(t.count > 0, counted(t.count, "tour", "tours")),
    ...when(others > 0, t.count > 0 ? counted(others, "other headline show", "other headline shows") : counted(others, "headline show", "headline shows")),
    ...when(guests > 0, counted(guests, "guest spot", "guest spots")),
  ]);
  const more = listed([
    ...when(soldOut > 0, counted(soldOut, "night sold out", "nights sold out")),
    ...when(ahead > 0, ahead === 1 ? "a date still to come" : "the dates still to come"),
  ]);
  const open = `${owner(name)} ${t.count > 0 ? "tours and concerts" : "concerts"}, date by date: ${played}`;
  return { title: titled(`${head}, Show by Show`, head), description: described(...when(more, `${open}, with ${more}.`), `${open}.`) };
};

const biggestShows = (name: string, { count, top }: Body<"biggest-shows">): Snippet => {
  const one = count === 1;
  const open = `${owner(name)} biggest ${one ? "show" : "shows"}, with the tickets and money taken where reported`;
  return {
    title: titled(`${owner(name)} Biggest ${one ? "Show" : "Shows"} — Tickets & Box Office`),
    description: described(...(top ? [`${open}${one ? ":" : ", led by"} ${top.tickets} tickets at ${top.venue}, ${top.city} in ${top.year}.`] : []), `${open}.`),
  };
};

const places = (name: string, p: Body<"places">): Snippet => ({
  title: titled(`Where ${name} Has Performed — ${p.count}+ ${p.count === 1 ? "Country" : "Countries"}`),
  description: described(
    `The countries and cities ${name} has played, with the number of shows in each: ${counted(p.shows, "show", "shows")} in ${counted(p.count, "country", "countries")}, ${p.shows === 1 ? "" : "each "}checked against a report.`,
  ),
});

/** The two best-known festivals, named first where the artist has played them. */
const KNOWN_FESTIVALS = ["Coachella", "Glastonbury"];

/**
 * "At least": the page also lists dates no report was found for, and counts
 * none of them. The two named are the best known, then the ones played most,
 * then by name.
 */
const festivals = (name: string, f: Body<"festivals">): Snippet => {
  const names = f.rows.map((r) => r.under!);
  const times = (event: string) => names.filter((x) => x === event).length;
  const known = (event: string) => KNOWN_FESTIVALS.findIndex((x) => event.includes(x)) + 1 || Infinity;
  const order = distinct(names).sort((a, b) => (known(a) === known(b) ? times(b) - times(a) || a.localeCompare(b, "en") : known(a) - known(b)));
  const headlined = distinct(f.rows.filter((r) => r.tag === "headlined").map((r) => r.under)).length;

  const head = `${name} Festivals — At Least ${f.count} Played${headlined > 0 ? `, ${headlined} Headlined` : ""}`;
  const open = `${name} has played at least ${counted(f.shows, "festival show", "festival shows")} in ${counted(f.countries, "country", "countries")}`;
  const two = order.length > 2 ? `, ${listed(order.slice(0, 2))} among them` : `: ${listed(order)}`;
  const marked = headlined > 0 ? `, the ${headlined === 1 ? "one" : "ones"} headlined marked` : "";
  const newest = f.shows > 1 ? ", newest first" : "";
  return {
    title: titled(`${head}, With Dates`, head, `${name} Festivals — At Least ${f.count} Played`),
    description: described(`${open}${two}${marked}${newest}.`, `${open}${two}${marked}.`, `${open}${marked}${newest}.`),
  };
};

/** The best-known ceremonies, as a sentence counts their awards. */
const KNOWN_AWARDS: readonly (readonly [ceremony: string, one: string, many: string])[] = [
  ["Grammy Awards", "Grammy", "Grammys"],
  ["BET Awards", "BET Award", "BET Awards"],
  ["MOBO Awards", "MOBO Award", "MOBO Awards"],
  ["The Headies", "Headies award", "Headies"],
];

/** `honours` is how many honours the Brands and honours page lists: with the
 *  wins, where the words still fit, they make the awards and honours in all
 *  (Paul, 30 Dec 2026). Brand deals aren't among them. */
const awards = (name: string, { won, nominated, ceremonies }: Body<"awards">, honours: number): Snippet => {
  const across = `across ${counted(ceremonies.length, "ceremony", "ceremonies")}`;
  if (won === 0) {
    const open = `${name} has been nominated for ${counted(nominated, "award", "awards")} ${across} and has yet to win one`;
    return {
      title: titled(`${name} Awards & Nominations — ${counted(nominated, "Nomination", "Nominations")} So Far`),
      description: described(`${open}: every nomination, by ceremony and year.`, `${open}.`),
    };
  }
  const known = KNOWN_AWARDS.flatMap(([ceremony, one, many]) => ceremonies.filter((c) => c.name === ceremony && c.won > 0).map((c) => ({ won: c.won, words: counted(c.won, one, many) })));
  const names = listed(known.map((k) => k.words));
  const all = known.reduce((n, k) => n + k.won, 0) === won;
  const open = `${name} has won ${counted(won, "award", "awards")} in total`;
  // The comma before "across": the ceremonies are the ones behind the wins too.
  const rest = nominated > 0 ? `, with ${counted(nominated, "more nomination", "more nominations")}, ${across}` : `, ${across}`;
  const wins = `${counted(won, "Win", "Wins")} in Total`;
  const inAll = `, and has ${counted(honours, "honour", "honours")}: ${counted(won + honours, "award or honour", "awards and honours")} in all.`;
  return {
    title: titled(
      ...when(nominated > 0, `${name} Awards — ${wins}, ${counted(nominated, "More Nomination", "More Nominations")}`, `${name} Awards & Nominations — ${wins}`),
      `${name} Awards — ${wins}`,
    ),
    description: described(
      ...when(honours > 0, ...when(names, all ? `${name} has won ${names}${inAll}` : `${name} has won ${counted(won, "award", "awards")}, ${names} among them${inAll}`), `${open}${rest}${inAll}`),
      ...when(names, all ? `${open}: ${names}${rest}.` : `${open}, ${names} among them${rest}.`),
      `${open}${rest}, ${won + nominated === 1 ? "" : "each "}listed by ceremony and year.`,
      `${open}${rest}.`,
    ),
  };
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

const firsts = (name: string, f: Body<"firsts">): Snippet => {
  const head = `${name} Firsts and Records`;
  const whom = firstOfWhom(f.history.map((x) => x.claim));
  const title = titled(...when(whom, `${head} — ${whom}`), `${head} — ${f.count === 1 ? "With Date & Source" : "With Dates & Sources"}`, head);
  if (f.count === 1) {
    const [only] = [...f.history, ...f.career];
    const year = only.date.iso.slice(0, 4);
    const open = `${owner(name)} first or record so far`;
    return {
      title,
      description: described(`${open}: “${only.claim}”${only.claim.includes(year) ? "" : ` (${year})`}, with its date and its source.`, `${open}, from ${year}, with its date and its source.`),
    };
  }
  const guinness = f.history.filter((x) => x.claim.startsWith("Guinness World Record for ")).length;
  // Two lists, and each is named only where the page has a row in it.
  const lists = f.history.length === 0 ? `${owner(name)} career firsts` : `The history ${name} made${f.career.length > 0 ? " and the career firsts behind it" : ""}`;
  const open = `${lists}: ${counted(f.count, "first or record", "firsts and records")}`;
  const known = guinness > 0 ? `, ${counted(guinness, "Guinness World Record", "Guinness World Records")} among them` : "";
  return { title, description: described(`${open}${known}, each with its date and its source.`, `${open}${known}, each with its source.`, `${open}, each with its date and its source.`) };
};

/**
 * `studio` is the artist's studio albums: the years run between those, as the
 * page's own answers name them. An EP or a compilation can be older or newer,
 * so the years stand beside the albums they belong to, and a part is promised
 * only where a release on the page has it.
 */
const albums = (name: string, a: Body<"albums">, studio: readonly { title: string; date: string }[]): Snippet => {
  const parts = (album: string, albumMany: string, join: string) =>
    [...when(a.count > 0, counted(a.count, album, albumMany)), ...when(a.eps > 0, counted(a.eps, "EP", "EPs"))].join(join);
  const head = a.count > 0 ? `${name} Albums in Order — ${parts("Album", "Albums", " & ")}` : `${name} EPs in Order`;

  const dated = (x: { title: string; date: string }) => `“${x.title}” (${yearOf(x.date)})`;
  const [first, last] = [studio[0], studio.at(-1)];
  const eps = a.eps > 0 ? ` and ${counted(a.eps, "EP", "EPs")}` : "";
  const spanned =
    first && last && studio.length > 1
      ? [`${counted(a.count, "album", "albums")}, ${studio.length < a.count ? "the studio ones " : ""}from ${dated(first)} to ${dated(last)}${eps ? `,${eps}` : ""}`]
      : first && a.count === 1
        ? [`the album ${dated(first)}${eps}`]
        : [];
  const songs = when(a.rows.some((r) => r.tracklist), "tracklists");
  const withThese = [songs, []].flatMap((more) => ["release dates", "dates"].map((dates) => `, with ${listed([dates, ...more])}.`));
  const open = `${owner(name)} discography in order: `;
  return {
    title: titled(`${head}, Release Dates`, head),
    description: described(...[...spanned, parts("album", "albums", " and ")].flatMap((s) => withThese.map((end) => `${open}${s}${end}`))),
  };
};

const collaborations = (name: string, c: Body<"collaborations">): Snippet => {
  const stars = distinct(c.rows.map((r) => r.with.split(/, | and /)[0]));
  const head = `${name} Collaborations — Songs With`;
  const more = (n: number) => (stars.length > n ? " & More" : "");
  const open = `${owner(name)} ${counted(c.count, "song", "biggest songs")} with other stars`;
  return {
    title: titled(`${head} ${stars.slice(0, 2).join(", ")}${more(2)}`, `${head} ${stars[0]}${more(1)}`, `${head} Other Stars`),
    description: described(
      ...[4, 3, 2, 1].map((n) => `${open}, ${listed([...stars.slice(0, n), ...(stars.length > n ? ["more"] : [])])}, with every official chart peak and plaque.`),
      `${open}, with every official chart peak and plaque.`,
    ),
  };
};

/**
 * The total moves every day, so the line gives the day it was read. That day is
 * the total's alone, and the songs' own counts can be from another: the line
 * names the first song and leaves its count to the page. Kworb's total leaves
 * some of the artist's songs out, so it is a floor.
 */
const streaming = (name: string, s: Body<"streaming">): Snippet => {
  const [lead] = s.groups[0].songs;
  const open = `${name} has ${counted(s.count, "song", "songs")} past 100 million Spotify streams`;
  const total = `and ${s.source.name === "Kworb" ? `at least ${s.total} streams in all` : `${s.total} streams across every credit`}, read ${s.readOn.short}.`;
  return {
    title: titled(`${name} Spotify Streams — ${counted(s.count, "Song", "Songs")} Past 100 Million`),
    description: described(`${open}, ${s.count === 1 ? "" : "led by "}“${lead.title}”, ${total}`, `${open}, ${total}`),
  };
};

const timeline = (name: string, t: Body<"timeline">): Snippet => ({
  title: titled(`${name} Career Timeline — ${t.from} to Now, Year by Year`),
  description: described(`${owner(name)} career history, year by year from ${t.from} to now: ${counted(t.count, "moment", "moments")}, ${t.count === 1 ? "with" : "each with"} its date and its source.`),
});

/**
 * Titles, not nights: a show played twice is one title and two rows. The years
 * are the rows' own, "in 2026" and never "(2026)" after a title, which would
 * read as the year a film came out: a row can be a part or a soundtrack in a
 * film that isn't out yet.
 */
const filmTv = (name: string, f: Body<"film-tv">): Snippet => {
  const one = f.count === 1;
  const [last, first] = [f.rows[0], f.rows.at(-1)!];
  const [from, to] = [yearOf(first.date.iso), yearOf(last.date.iso)];
  const latest = `“${last.title}” in ${to}`;
  const head = `${name} Movies & TV — ${counted(f.count, "Title", "Titles")}`;
  const open = `${name} on film and TV: ${counted(f.count, "title", "titles")}`;
  const end = `${one ? "with" : "each with"} its date and its source.`;
  return {
    title: titled(`${head}, ${one ? "With Date & Source" : "With Dates & Sources"}`, head),
    description: described(
      one ? `${open}, ${latest}, ${end}` : `${open}, from “${first.title}”${from === to ? "" : ` in ${from}`} to ${latest}, ${end}`,
      ...when(!one, `${open}, the latest ${latest}, ${end}`),
      `${open}, ${end}`,
    ),
  };
};

const brandsHonours = (name: string, { count: all, deals, honours }: Body<"brands-honours">): Snippet => {
  const [d, h] = [deals.length, honours.length];
  // Not every artist with honours has been on a cover.
  const covers = honours.some((x) => /\bcovers?\b/i.test(x.claim));
  const head = d > 0 ? `${name} Endorsement ${d === 1 ? "Deal" : "Deals"}${h > 0 ? " & Honours" : ""}` : `${name} Honours${covers ? " & Magazine Covers" : ""}`;
  const end = all === 1 ? "Date & Source" : "Dates & Sources";
  const what = d > 0 ? `The ${d === 1 ? "brand" : "brands"} ${name} has signed with${h > 0 ? " and the honours along the way" : ""}` : `The honours along ${owner(name)} way`;
  const held = listed([...when(d > 0, counted(d, "deal", "deals")), ...when(h > 0, covers ? counted(h, "honour or magazine cover", "honours and magazine covers") : counted(h, "honour", "honours"))]);
  return {
    title: titled(`${head} — With ${end}`, `${head} — ${end}`),
    description: described(`${what}: ${held}, ${all === 1 ? "with its date and its source" : "newest first, each with its source"}.`),
  };
};

/** The words for the hub and for every part the artist has rows for, null for
 *  the rest. `today` is the day the feed is built. */
export function careerSnippets(name: string, b: CareerBodies, c: Pick<Career, "albums">, today: string): Record<"hub" | CareerPart, Snippet | null> {
  const studio = (c.albums ?? []).filter((x) => x.kind === "album" && !x.form).sort((x, y) => x.date.localeCompare(y.date));
  return {
    hub: hub(name, b),
    tours: b.tours && tours(name, b.tours, today),
    "biggest-shows": b["biggest-shows"] && biggestShows(name, b["biggest-shows"]),
    places: b.places && places(name, b.places),
    festivals: b.festivals && festivals(name, b.festivals),
    awards: b.awards && awards(name, b.awards, b["brands-honours"]?.honours.length ?? 0),
    firsts: b.firsts && firsts(name, b.firsts),
    albums: b.albums && albums(name, b.albums, studio),
    collaborations: b.collaborations && collaborations(name, b.collaborations),
    streaming: b.streaming && streaming(name, b.streaming),
    timeline: b.timeline && timeline(name, b.timeline),
    "film-tv": b["film-tv"] && filmTv(name, b["film-tv"]),
    "brands-honours": b["brands-honours"] && brandsHonours(name, b["brands-honours"]),
  };
}
