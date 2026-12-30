/**
 * "Common questions" on three kinds of page FaveIQ draws from these feeds: the
 * Board, an artist's Charts page and an artist's Live page. The artist pages'
 * are in lib/boardFaqs.ts and the career pages' in ./careerFaqs.ts; the rules
 * are the same.
 *
 * - Every figure is counted from the rows the page prints, never typed.
 * - An answer is quoted on its own, away from its page. So it names the artist
 *   and whose count it is, and never says "this page", "this list" or "here".
 * - Whoever or whatever is level is named together, or not singled out.
 * - An answer that counts chart rows comes twice, with Billboard's rows and
 *   without them (spec §7). An empty second answer means the question has none
 *   without them, and FaveIQ doesn't ask it.
 * - A live answer gives its snapshot's own day and speaks of it in the past, so
 *   it is still true when someone reads it weeks later.
 *
 * Only FaveIQ draws these. This site's addresses for the Board and its artists'
 * pages redirect there, and Burna Boy's own pages here ask nothing.
 */

import { AFROBEATS_LAST_FULL_SWEEP } from "../../data/afrobeats";
import { careerFor } from "../../data/careers";
import { serviceOf, type LiveBoard } from "../../data/liveBoards";
import { BOARD_FULL_SWEEP_LONG, chartsRead, rereadClause } from "../boardCadence";
import { awardsAndHonours } from "../careerRecords";
import type { Faq } from "../boardFaqs";
import { rankRows, type HubRow, type HubSortKey } from "../hubTable";
import { liveTitleRows, onWorldwideChart, reachOf } from "../liveChartMeta";
import { catalogueTitle } from "../liveChartTitles";
import { listed, owner, plural } from "../plural";
import { countryInSentence } from "../revenueByCountry";
import { counted, longDate } from "../searchSnippets";
import { isBurna, longDay, peakMeta, twin, type BB, type BoardArtist } from "./shared";

/** A question, its answer, and its answer with Billboard's rows taken down. */
export type TwinFaq = { q: string; a: BB<string> };

const quoted = (title: string): string => `“${title}”`;

/** "2,070". */
const figure = (n: number): string => n.toLocaleString("en-US");

/** "once", "twice", "17 times". */
const times = (n: number): string => (n === 1 ? "once" : n === 2 ? "twice" : `${n} times`);

/** The highest first, and every row level with the `n`th: a list of the first
 *  few never stops halfway through a tie. */
const throughTies = <T>(rows: readonly T[], n: number, value: (row: T) => number): T[] =>
  rows.length <= n ? [...rows] : rows.filter((r) => value(r) >= value(rows[n - 1]));

// ── The Board ───────────────────────────────────────────────────────────────

/** How many artists an answer names after the one who leads. */
const NEXT = 4;

/** Who leads on a figure, and who comes next. Artists level at the top all
 *  lead. A tie at the end of the next four takes in up to two more; a longer
 *  one is left out whole, because naming half of it would be unfair. */
function standings(rows: readonly HubRow[], key: HubSortKey): { leaders: HubRow[]; next: string } {
  const ranked = rankRows(rows, key).filter((r) => r.row[key] > 0);
  const leaders = ranked.filter((r) => r.rank === 1).map((r) => r.row);
  const after = ranked.slice(leaders.length).map((r) => r.row);
  const upTo = throughTies(after, NEXT, (r) => r[key]);
  const next = upTo.length <= NEXT + 2 ? upTo : upTo.filter((r) => r[key] > upTo.at(-1)![key]);
  return {
    leaders,
    next: next.length > 0 ? ` Next ${plural(next.length, "is", "are")} ${listed(next.map((r) => `${r.name} (${figure(r[key])})`))}.` : "",
  };
}

/** Who leads, and who comes next, as standings does, on a figure the Board's
 *  table doesn't hold. */
function standingsOn(rows: readonly HubRow[], value: (r: HubRow) => number): { leaders: HubRow[]; next: string } {
  const ranked = rows.filter((r) => value(r) > 0).sort((a, b) => value(b) - value(a));
  const leaders = ranked.filter((r) => value(r) === value(ranked[0]));
  const after = ranked.slice(leaders.length);
  const upTo = throughTies(after, NEXT, value);
  const next = upTo.length <= NEXT + 2 ? upTo : upTo.filter((r) => value(r) > value(upTo.at(-1)!));
  return {
    leaders,
    next: next.length > 0 ? ` Next ${plural(next.length, "is", "are")} ${listed(next.map((r) => `${r.name} (${figure(value(r))})`))}.` : "",
  };
}

/** The awards an artist has won and the honours they have been given, as their
 *  Career page lists them (Paul, 23 Dec 2026: "add one more question here,
 *  should be about award, total"; 30 Dec: "a number like the most awarded ...
 *  that tallies for awards and honors"). None for an artist with no Career
 *  page. */
const tallyOf = (r: HubRow): { won: number; honours: number; total: number } => {
  const career = careerFor(r.slug);
  return career ? awardsAndHonours(career) : { won: 0, honours: 0, total: 0 };
};
const awardsAndHonoursOf = (r: HubRow): number => tallyOf(r).total;

/** "176 wins and 61 honours", "1 win and no honours". */
const split = ({ won, honours }: { won: number; honours: number }): string =>
  `${won > 0 ? counted(won, "win", "wins") : "no wins"} and ${honours > 0 ? counted(honours, "honour", "honours") : "no honours"}`;

/** "Registers read 2 October 2026, then re-read on each register's publishing
 *  day (latest 16 December 2026)." The Board's own line as a sentence, so its
 *  brackets may break where the text does. */
const registersRead = (): string => ` Registers read ${BOARD_FULL_SWEEP_LONG}${rereadClause([AFROBEATS_LAST_FULL_SWEEP])}.`.replace(/\u00a0/g, " ");

/**
 * Who leads the Board, on its three figures. "Of the artists on the Board" is
 * part of every answer: these are the artists counted, not everyone. FaveIQ is
 * named once, in the first answer, as on an artist's page.
 */
export function boardPageFaqs(rows: BB<HubRow[]>): TwinFaq[] {
  const field = `of the ${rows.all.length} artists on`;
  const names = (xs: readonly HubRow[]) => listed(xs.map((r) => r.name));
  const each = (xs: readonly HubRow[]) => (xs.length > 1 ? " each" : "");

  const certs = standings(rows.all, "certs");
  const countries = standings(rows.all, "countries");
  const mostCertified = certs.leaders;
  const widest = countries.leaders;
  const awards = standingsOn(rows.all, awardsAndHonoursOf);
  // One who leads has their split after the total; artists level at the top
  // each have theirs after their name, since the same total can be made up
  // differently.
  const awardsLead = (xs: readonly HubRow[]): string => {
    const total = counted(awardsAndHonoursOf(xs[0]), "award or honour", "awards and honours");
    return xs.length === 1 ? `${xs[0].name}, with ${total} (${split(tallyOf(xs[0]))})` : `${listed(xs.map((r) => `${r.name} (${split(tallyOf(r))})`))}, with ${total} each`;
  };

  const no1s = (list: readonly HubRow[]): string => {
    const { leaders, next } = standings(list, "no1s");
    if (leaders.length === 0) return "";
    return (
      `${names(leaders)}, with ${counted(leaders[0].no1s, "No. 1", "No. 1s")}${each(leaders)} on official charts, ${field} the Afrobeats Board.${next} ` +
      `A No. 1 counts each time a release tops an official chart, so one song can count more than once.`
    );
  };

  /** An answer that reads no chart row is the same in both versions. */
  const both = (a: string): BB<string> => ({ all: a, withoutBillboard: a });

  return [
    {
      q: "Who is the most certified Afrobeats artist?",
      a: both(
        `${names(mostCertified)}, with ${counted(mostCertified[0].certs, "certification", "certifications")}` +
          (mostCertified.length > 1 ? " each" : ` across ${counted(mostCertified[0].countries, "country", "countries")}`) +
          `, ${field} FaveIQ's Afrobeats Board.${certs.next} Each title counts once per country at its current level.${registersRead()}`,
      ),
    },
    {
      q: "Which Afrobeats artist is certified in the most countries?",
      a: both(
        `${names(widest)},${each(widest)} certified in ${counted(widest[0].countries, "country", "countries")}, ${field} the Afrobeats Board.${countries.next}${registersRead()}`,
      ),
    },
    { q: "Which Afrobeats artist has the most No. 1s?", a: { all: no1s(rows.all), withoutBillboard: no1s(rows.withoutBillboard) } },
    ...(awards.leaders.length > 0
      ? [
          {
            q: "Who is the most awarded Afrobeats artist?",
            a: both(
              `${awardsLead(awards.leaders)}, ${field} the Afrobeats Board.${awards.next} ` +
                `Every award an artist has won and every honour they have been given counts once, as their Career page lists them; nominations and brand deals are left out.`,
            ),
          },
        ]
      : []),
  ];
}

// ── An artist's Charts page ─────────────────────────────────────────────────

/** Billboard's two world charts, as the artist page's answers name them. They
 *  are no country's, so an answer counts them apart from the national ones. */
const WORLD = ["GLB", "GLBX"] as const;
const isWorld = (code: string): boolean => (WORLD as readonly string[]).includes(code);

/** "Billboard's Global 200", "its Global 200 Excl. US": where the artist
 *  reached a peak on the world charts, and how often. */
function onWorldCharts(codes: readonly string[]): string {
  const [glb, glbx] = WORLD.map((code) => codes.filter((c) => c === code).length);
  if (glb === glbx) return `${times(glb)} on each of Billboard's global charts`;
  return listed([
    ...(glb > 0 ? [`${times(glb)} on Billboard's Global 200`] : []),
    ...(glbx > 0 ? [`${times(glbx)} on ${glb > 0 ? "its" : "Billboard's"} Global 200 Excl. US`] : []),
  ]);
}

/** "17 times on national charts: in Nigeria (16) and Suriname". The countries
 *  with the most come first, then the United States and the United Kingdom,
 *  which people ask about, then by name. Six are named; a longer list keeps
 *  five and counts the rest, as the artist page's international answer does. */
function onNationalCharts(a: BoardArtist, codes: readonly string[]): string {
  const by = new Map<string, number>();
  for (const c of codes) by.set(c, (by.get(c) ?? 0) + 1);
  const name = (code: string) => peakMeta(a, code).name;
  const asked = (code: string) => (["US", "UK"].includes(code) ? ["US", "UK"].indexOf(code) : 2);
  const lands = [...by].sort(([x, m], [y, n]) => n - m || asked(x) - asked(y) || name(x).localeCompare(name(y), "en"));
  if (lands.length === 1) {
    const where = `in ${countryInSentence(name(lands[0][0]))}`;
    return codes.length === 1 ? `once on a national chart, ${where}` : `${times(codes.length)} on national charts, ${codes.length === 2 ? "both" : "all"} ${where}`;
  }
  const shown = lands.length > 6 ? 5 : lands.length;
  const parts = lands.slice(0, shown).map(([code, n]) => `${countryInSentence(name(code))}${n > 1 ? ` (${n})` : ""}`);
  return `${times(codes.length)} on national charts: in ${listed([...parts, ...(lands.length > shown ? [`${lands.length - shown} more countries`] : [])])}`;
}

/**
 * The highest position an artist has reached: how often and where, which
 * releases did it, and which charted most widely. `x` is the artist, or the
 * artist with Billboard's rows taken down; "" when that leaves no row at all.
 *
 * The releases named are those that reached it most often, then the first the
 * Board lists. The widest are named while three or fewer are level, and not
 * where every release was on one chart alone: nothing travelled.
 *
 * The last sentence is the day the Board's charts were last read over, the one
 * FaveIQ's page gives. It doesn't say "in full": that sweep left the charts no
 * script may read, Billboard's among them, to be read by hand
 * (docs/sweeps/charts-sweep-2026-10-02.md).
 */
function highestPosition(a: BoardArtist, x: BoardArtist): string {
  if (x.charts.length === 0) return "";
  const best = Math.min(...x.charts.flatMap((r) => r.entries.map((e) => e.peak)));
  const timesOf = (r: BoardArtist["charts"][number]) => r.entries.filter((e) => e.peak === best).length;
  const at = x.charts.flatMap((r) => r.entries.filter((e) => e.peak === best).map((e) => e.c));
  const national = at.filter((c) => !isWorld(c));
  const world = at.filter(isWorld);
  // An album and a song can share a title, and the answer has to say which.
  const named = (r: BoardArtist["charts"][number]) =>
    `${quoted(r.title)}${x.charts.some((o) => o !== r && o.title === r.title) ? (r.kind === "Albums" ? " (the album)" : " (the song)") : ""}`;

  const reached = [...(national.length > 0 ? [onNationalCharts(a, national)] : []), ...(world.length > 0 ? [onWorldCharts(world)] : [])].join(", and ");
  const did = x.charts.filter((r) => timesOf(r) > 0).sort((p, q) => timesOf(q) - timesOf(p));
  const most = Math.max(...x.charts.map((r) => r.entries.length));
  const widest = x.charts.filter((r) => r.entries.length === most);
  const sameOne = did.length === 1 && widest.length === 1 && did[0] === widest[0];

  const releases =
    did.length === 1
      ? ` The release that did it is ${named(did[0])}${sameOne && most > 1 ? `, which is also the one on the most official charts (${most})` : ""}.`
      : ` ${did.length} releases have done it${did.length > 3 ? ", among them " : ": "}${listed(did.slice(0, 3).map(named))}.`;
  const travelled =
    most < 2 || widest.length > 3 || sameOne
      ? ""
      : ` The ${plural(widest.length, "release", "releases")} on the most official charts ${plural(widest.length, "is", "are")} ${listed(widest.map(named))}, on ${most}${widest.length > 1 ? " each" : ""}.`;

  return (
    `${owner(a.name)} highest official chart position is No. ${best}, reached ${reached}.${releases}${travelled}` +
    ` ${chartsRead(a)}`
  );
}

/** Up to this many titles are named from one chart, and no tie is cut. */
const TITLES = 10;

/**
 * What an artist has had on Billboard's charts: every song on the Hot 100 and
 * every album on the Billboard 200, highest first, and the highest on the two
 * world charts. A row's kind says which of the two United States charts it was
 * read from. "" for an artist with neither, and there is no version without
 * Billboard's rows.
 */
function billboardHistory(a: BoardArtist): string {
  const on = (code: string, kind?: "Singles" | "Albums") =>
    a.charts
      .filter((r) => !kind || r.kind === kind)
      .flatMap((r) => r.entries.filter((e) => e.c === code).map((e) => ({ title: r.title, peak: e.peak })))
      .sort((x, y) => x.peak - y.peak);
  const songs = on("US", "Singles");
  const albums = on("US", "Albums");
  if (songs.length + albums.length === 0) return "";

  const held = listed([
    ...(songs.length > 0 ? [`${counted(songs.length, "song", "songs")} on the Billboard Hot 100`] : []),
    ...(albums.length > 0 ? [`${counted(albums.length, "album", "albums")} on the Billboard 200`] : []),
  ]);
  const titles = (rows: { title: string; peak: number }[], one: string, many: string): string => {
    if (rows.length === 0) return "";
    const shown = throughTies(rows, TITLES, (r) => -r.peak);
    const rest = rows.length - shown.length;
    const parts = [...shown.map((r) => `${quoted(r.title)} (No. ${r.peak})`), ...(rest > 0 ? [`${rest} more`] : [])];
    return ` The ${plural(rows.length, `${one} is`, `${many} are`)} ${listed(parts)}.`;
  };

  // The highest on each world chart: a title that leads both is said once.
  const [glb, glbx] = WORLD.map((code) => {
    const rows = on(code);
    const top = rows.filter((r) => r.peak === rows[0].peak);
    return top.length > 0 ? { peak: `No. ${top[0].peak}`, titles: listed(top.map((r) => quoted(r.title))), are: plural(top.length, "is", "are") } : null;
  });
  const highest = (w: NonNullable<typeof glb>) => `${w.are} ${w.titles} (${w.peak})`;
  const world =
    glb && glbx
      ? glb.titles === glbx.titles
        ? ` On Billboard's global charts the highest ${glb.are} ${glb.titles}: ${
            glb.peak === glbx.peak ? `${glb.peak} on both the Global 200 and the Global 200 Excl. US` : `${glb.peak} on the Global 200 and ${glbx.peak} on the Global 200 Excl. US`
          }.`
        : ` On Billboard's Global 200 the highest ${highest(glb)}, and on its Global 200 Excl. US the highest ${highest(glbx)}.`
      : glb
        ? ` On Billboard's Global 200 the highest ${highest(glb)}.`
        : glbx
          ? ` On Billboard's Global 200 Excl. US the highest ${highest(glbx)}.`
          : "";
  const oneNumber = songs.length + albums.length === 1 && !world;

  return (
    `${a.name} has had ${held}, by the Afrobeats Board's count.` +
    `${titles(songs, "song", "songs")}${titles(albums, "album", "albums")}${world}` +
    ` ${oneNumber ? "That is the highest position it reached." : "Each number is the highest position reached."}`
  );
}

/** The questions under an artist's Charts page. */
export function chartsPageFaqs(a: BoardArtist): TwinFaq[] {
  if (a.charts.length === 0) return [];
  const billboard = billboardHistory(a);
  return [
    { q: `What is ${owner(a.name)} highest chart position?`, a: twin(a, (x) => highestPosition(a, x)) },
    ...(billboard ? [{ q: `What is ${owner(a.name)} Billboard chart history?`, a: { all: billboard, withoutBillboard: "" } }] : []),
  ];
}

// ── An artist's Live page ───────────────────────────────────────────────────

/** A country as the platform charts name it, in a sentence: "in the Gambia",
 *  "in the Cayman Islands". They print more names than the chart tables do, so
 *  this adds to the ones countryInSentence knows; "The Bahamas" loses its
 *  capital. */
const ALSO_TAKES_THE = /^(Gambia|Maldives|Comoros)$|Republic|\bRep\. of\b| Islands$/;
export const liveCountryInSentence = (name: string): string => {
  const bare = name.replace(/^The /, "");
  return bare !== name || ALSO_TAKES_THE.test(bare) ? `the ${bare}` : countryInSentence(bare);
};

type LiveRow = LiveBoard["releases"][number];
type Placement = { service: string; country: string; name: string; position: number };

const placementsOf = (r: Pick<LiveRow, "platforms">): Placement[] =>
  r.platforms.flatMap((p) => p.entries.map((e) => ({ service: serviceOf(p.platform), country: e.country, name: e.name, position: e.position })));

/** "on Apple Music in Uganda", "on Shazam worldwide". Two charts share what they
 *  can: "on Apple Music in Benin and Kenya", "on Apple Music and Spotify in
 *  Nigeria". */
function chartsOf(at: Placement[]): string {
  const place = (p: Placement) => (onWorldwideChart([p]) ? "worldwide" : `in ${liveCountryInSentence(p.name)}`);
  if (at.length === 2 && place(at[0]) === place(at[1])) return `on ${listed(at.map((p) => p.service))} ${place(at[0])}`;
  if (at.length === 2 && at[0].service === at[1].service && !onWorldwideChart(at))
    return `on ${at[0].service} in ${listed(at.map((p) => liveCountryInSentence(p.name)))}`;
  return listed(at.map((p) => `on ${p.service} ${place(p)}`));
}

/** The services by placements, most first. Spotify's songs chart and its albums
 *  chart are one service, as the page's own count of services has it. */
function servicesOf(board: Pick<LiveBoard, "platformTotals">): { name: string; n: number }[] {
  const by = new Map<string, number>();
  for (const p of board.platformTotals) by.set(serviceOf(p.platform), (by.get(serviceOf(p.platform)) ?? 0) + p.placements);
  return [...by].map(([name, n]) => ({ name, n })).sort((x, y) => y.n - x.n || x.name.localeCompare(y.name, "en"));
}

/** Which services had the most: two of them, or as many as are level with the
 *  second, up to four; past that the first alone. One or two are all of them. */
function mostOn(board: Pick<LiveBoard, "platformTotals" | "placements">): string {
  const services = servicesOf(board);
  if (services.length === 1) return `${board.placements === 2 ? "Both" : "All"} were on ${services[0].name}.`;
  const level = throughTies(services, 2, (s) => s.n);
  const named = level.length <= 4 ? level : throughTies(services, 1, (s) => s.n);
  return `${services.length === 2 ? "They" : "The most"} were on ${listed(named.map((s) => `${s.name} (${figure(s.n)})`))}.`;
}

/** "33 songs and albums"; "4 songs and 1 album"; "12 songs". */
function fromReleases(releases: readonly Pick<LiveRow, "kind">[]): string {
  const songs = releases.filter((r) => r.kind === "song").length;
  const albums = releases.length - songs;
  if (songs > 1 && albums > 1) return `${figure(releases.length)} songs and albums`;
  return listed([...(songs > 0 ? [counted(songs, "song", "songs")] : []), ...(albums > 0 ? [counted(albums, "album", "albums")] : [])]);
}

/** How many placements, from what, and where most of them were. */
function howManyPlacements(name: string, board: LiveBoard, title: (r: LiveRow) => string): string {
  const day = longDate(board.updated);
  if (board.placements === 1) {
    const [r] = board.releases;
    const [p] = placementsOf(r);
    return (
      `On ${day} ${name} had 1 placement on a platform chart: ${quoted(title(r))} was at No. ${p.position} ${chartsOf([p])}. ` +
      `That is the service's own ${onWorldwideChart([p]) ? "worldwide" : "country"} chart, not an official national chart.`
    );
  }
  const worldwide = board.releases.some((r) => onWorldwideChart(placementsOf(r)));
  const where = listed([...(board.countries > 0 ? [`in ${counted(board.countries, "country", "countries")}`] : []), ...(worldwide ? ["worldwide"] : [])]);
  const charts = listed([...(board.countries > 0 ? ["country"] : []), ...(worldwide ? ["worldwide"] : [])]);
  const ones = board.numberOnes;
  const two = board.placements === 2;
  return (
    `On ${day} ${name} had ${counted(board.placements, "placement", "placements")} on platform charts ${where}, from ${fromReleases(board.releases)}. ` +
    `${ones === 0 ? (two ? "Neither was" : "None was") : ones === 1 ? "One was" : two ? "Both were" : `${figure(ones)} were`} at No. 1. ${mostOn(board)} ` +
    `These are the services' own ${charts} charts, not official national charts.`
  );
}

/**
 * The song on the most platform charts that day, and the best place it held.
 * Songs alone: an album is never somebody's biggest song. "", so not asked,
 * when no song was on a second chart, or when more than three are level.
 */
function biggestSong(name: string, board: LiveBoard, title: (r: LiveRow) => string): string {
  const songs = board.releases.filter((r) => r.kind === "song" && reachOf(r) > 0).map((r) => ({ ...r, title: title(r) }));
  const rows = liveTitleRows(songs);
  const most = rows[0]?.reach ?? 0;
  const level = rows.filter((r) => r.reach === most);
  if (most < 2 || level.length > 3) return "";
  const day = longDate(board.updated);
  if (level.length > 1)
    return `${listed(level.map((r) => quoted(r.title)))}, which were each on ${figure(most)} platform charts on ${day}, more than any other ${name} song.`;

  const [top] = level;
  const at = songs.filter((r) => r.title === top.title).flatMap(placementsOf).filter((p) => p.position === top.best);
  return (
    `${quoted(top.title)}, which was on ${figure(most)} platform charts on ${day}, ${rows.length === 1 ? `the only ${name} song on any` : `more than any other ${name} song`}. ` +
    `Its best position was No. ${top.best}, ${at.length > 2 ? `on ${at.length} of them` : chartsOf(at)}.`
  );
}

/**
 * The questions under an artist's Live page. None for a snapshot with no
 * placement: the page says so itself, and FaveIQ draws no block.
 *
 * Burna Boy's rows are spelled as his page spells them, the site's own titles
 * (lib/liveChartTitles); everyone else's are the platforms'.
 */
export function livePageFaqs(a: Pick<BoardArtist, "slug" | "name">, board: LiveBoard): Faq[] {
  if (board.placements === 0) return [];
  const title = (r: LiveRow) => (isBurna(a) ? catalogueTitle(r.title) : r.title);
  const song = biggestSong(a.name, board, title);
  return [
    { q: `How many live chart placements does ${a.name} have?`, a: howManyPlacements(a.name, board, title) },
    ...(song ? [{ q: `What is ${owner(a.name)} biggest song on the live charts?`, a: song }] : []),
  ];
}
