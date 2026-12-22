/**
 * What a search result and a shared link say of the Board's pages: the words
 * for an artist's certifications, charts and live pages, and for the Board
 * itself. This site's own pages and the feed FaveIQ draws its pages from
 * (lib/boardFeeds) both read them here, so the two can't drift apart. The
 * career pages' words are in lib/boardFeeds/careerSnippets.ts, the country
 * pages' in lib/certCountry.ts.
 *
 * Built the way lib/searchSnippets.ts builds the rest: the figures are counted
 * from the rows, never typed; the fullest wording comes first, and the last one
 * always fits, so a snapshot rebuilt overnight can't push a line past its
 * limit. A title promises only what its page holds. A description reads on its
 * own: who it is about, what the page has, and a figure.
 */

import {
  certCount,
  chartEntries,
  chartGlobalLines,
  chartNo1s,
  chartTerritories,
  countryCount,
  plaqueLabel,
  topAward,
  type AfroArtist,
} from "../data/afrobeats";
import type { LiveBoard } from "../data/liveBoards";
import { inSentence } from "./certCountry";
import { byReachOrder } from "./chartOrder";
import { liveTitleRows, onWorldwideChart } from "./liveChartMeta";
import { andList, BOARD_DESCRIPTION_MAX, counted, firstThatFits, longDate, TITLE_MAX } from "./searchSnippets";

export type Snippet = { title: string; description: string };

/** "Rema's", "Tems'". */
const owner = (name: string): string => `${name}${name.endsWith("s") ? "'" : "'s"}`;

/* ── An artist's certifications ───────────────────────────────────────── */

/** Where each of the Board's artists is from, as a sentence says it. */
const PEOPLE: Readonly<Record<string, string>> = { Nigeria: "Nigerian", Ghana: "Ghanaian", "South Africa": "South African" };

const SHORT_COUNTRY: Readonly<Record<string, string>> = { US: "the US", UK: "the UK" };

/**
 * The certifications page's description: "Nigerian artist Rema: 89
 * certifications in 25 countries, topped by Diamond in France, plus 162
 * official chart entries and 17 No. 1s. Read at source."
 *
 * `x` is the artist with Billboard's rows taken down, for the feed's second
 * version. A country is named once where every plaque is from it, a No. 1 count
 * of nought is left out, and a single plaque tops nothing: "1 certification,
 * Silver in the United Kingdom". What gives way first when the line is long:
 * the country's full name, the bracket after the award ("Diamond (15×
 * Platinum)"), then "official".
 */
export function artistDescription(a: AfroArtist, x: AfroArtist = a): string {
  const single = certCount(a) === 1;
  const certs = counted(certCount(a), "certification", "certifications");
  const countries = countryCount(a);
  const top = topAward(a);
  const entries = chartEntries(x);
  const no1s = chartNo1s(x);
  const line = ({ short, bare, plain, charts = true }: { short?: boolean; bare?: boolean; plain?: boolean; charts?: boolean }) => {
    const named = (code: string) => (short && SHORT_COUNTRY[code]) || inSentence(code);
    const sole = countries === 1 ? named(a.releases.flatMap((r) => r.certs)[0].c) : null;
    const label = top && (bare ? plaqueLabel(top).replace(/ \([^)]*\)/, "") : plaqueLabel(top));
    const award = top ? `, topped by ${label}${sole ? "" : ` in ${named(top.c)}`}` : "";
    const held = single && top ? `${certs}, ${label} in ${named(top.c)}` : `${certs} in ${sole ?? `${countries} countries`}${award}`;
    const entry = plain ? counted(entries, "chart entry", "chart entries") : counted(entries, "official chart entry", "official chart entries");
    const chart = charts && entries > 0 ? `, plus ${entry}${no1s > 0 ? ` and ${counted(no1s, "No. 1", "No. 1s")}` : ""}` : "";
    return `${PEOPLE[a.country] ?? "Afrobeats"} artist ${a.name}: ${held}${chart}. Read at source.`;
  };
  return firstThatFits(
    [
      line({}),
      line({ short: true }),
      line({ short: true, bare: true }),
      line({ short: true, bare: true, plain: true }),
      line({ short: true, bare: true, charts: false }),
    ],
    BOARD_DESCRIPTION_MAX,
  );
}

/* ── An artist's official charts ──────────────────────────────────────── */

/** An artist's best peak with a song on one country's chart. On a level peak it
 *  is the song that charted in the most countries, as the page lists them. */
const bestSong = (x: AfroArtist, code: string) =>
  x.charts
    .filter((r) => r.kind === "Singles")
    .sort(byReachOrder)
    .flatMap((r) => r.entries.filter((e) => e.c === code).map((e) => ({ title: r.title, peak: e.peak })))
    .reduce<{ title: string; peak: number } | null>((best, e) => (best && best.peak <= e.peak ? best : e), null);

/**
 * `x` is the artist with Billboard's rows taken down, for the feed's second
 * version: with rows missing, neither line says "every". Billboard's Global
 * 200s are no country, so they are never counted as one; and where the artist
 * is on them the figures stand side by side, because "162 entries in 53
 * countries" would put the global entries in a country too.
 */
export function chartsSnippet(a: AfroArtist, x: AfroArtist = a): Snippet {
  const entries = chartEntries(x);
  const every = entries === chartEntries(a);
  const globals = chartGlobalLines(x);
  const countries = chartTerritories(x) - globals;
  const no1s = chartNo1s(x);
  const ones = counted(no1s, "No. 1", "No. 1s");

  const head = `${a.name} Chart Positions & History`;
  // Every entry was one of Billboard's: the second version has none to count.
  if (entries === 0) return { title: head, description: `${owner(a.name)} official chart positions, by song and album.` };
  const title = firstThatFits(
    no1s > 0
      ? [...(every ? [`${head} — ${ones}, Every Peak`] : []), `${head} — ${ones}`, head]
      : [`${head} — ${every ? "Every Official Peak" : "Official Peaks"}`, head],
    TITLE_MAX,
  );

  const held = counted(entries, "entry", "entries");
  const kinds = andList([
    ...(x.charts.some((r) => r.kind === "Singles") ? ["song"] : []),
    ...(x.charts.some((r) => r.kind === "Albums") ? ["album"] : []),
  ]);
  const where = countries === 1 ? inSentence(x.charts[0].entries[0].c) : `${countries} countries`;
  const figures =
    globals > 0
      ? andList([held, ...(countries > 0 ? [counted(countries, "country", "countries")] : []), ...(no1s > 0 ? [ones] : [])])
      : `${held} in ${where}${no1s > 0 ? ` and ${ones}` : ""}`;
  const open = `${owner(a.name)} official chart positions${every ? `, every ${kinds}` : ` by ${kinds}`}: ${figures}.`;

  // The page gives an album's place in the UK as well, and it can be higher
  // than any song's, so the line says "song". The Hot 100 is songs alone.
  const us = bestSong(x, "US");
  const uk = bestSong(x, "UK");
  const best =
    us && !(uk && uk.peak < us.peak)
      ? [`${open} Best on the Billboard Hot 100: No. ${us.peak}, “${us.title}”.`]
      : uk
        ? [`${open} Best song in the UK: No. ${uk.peak}, “${uk.title}”.`]
        : [];
  return { title, description: firstThatFits([...best, open], BOARD_DESCRIPTION_MAX) };
}

/* ── An artist's live charts ──────────────────────────────────────────── */

/** The services the live boards read. "Spotify Albums" is Spotify too. */
const SERVICES = ["Spotify", "Apple Music", "iTunes", "YouTube", "Shazam", "Deezer"] as const;

/**
 * The description gives the snapshot's own day and speaks of it in the past,
 * so it is still true when a search result shows it weeks later. A placement
 * on a service's worldwide chart is in no country, and the line says so. A
 * release leads only where there are others: alone, the placements are "with" it.
 */
export function liveSnippet(name: string, board: Pick<LiveBoard, "releases" | "updated" | "placements" | "countries" | "platformTotals">): Snippet {
  const title = `${name} Live Charts`;
  const day = longDate(board.updated);
  const charting = liveTitleRows(board.releases);
  const [lead] = charting;
  if (board.placements === 0 || !lead)
    return { title, description: `${name} had no placement on a platform chart on ${day}. The page lists each one, by service and country, as it comes in.` };

  const on = SERVICES.filter((s) => board.platformTotals.some((p) => p.placements > 0 && p.platform.startsWith(s)));
  const services = (n: number) => (on.length > n ? `${on.slice(0, n).join(", ")} & More` : on.join(", ").replace(/, ([^,]+)$/, " & $1"));

  const worldwide = board.releases.some((r) => r.platforms.some((p) => onWorldwideChart(p.entries)));
  const where = andList([...(board.countries > 0 ? [`in ${counted(board.countries, "country", "countries")}`] : []), ...(worldwide ? ["worldwide"] : [])]);
  const head = `${name} had ${counted(board.placements, "placement", "placements")} on platform charts${where && ` ${where}`} on ${day}`;
  const by = `${charting.length > 1 ? "led by" : "with"} “${lead.title}”`;
  const led = `${head}, ${by}: best No. ${lead.best}, on ${counted(lead.reach, "chart", "charts")}.`;
  return {
    title: firstThatFits([...(on.length > 0 ? [3, 2, 1].map((n) => `${title} — ${services(n)}`) : []), title], TITLE_MAX),
    description: firstThatFits(
      [`${led} Every position, by service and country.`, `${led} Every position listed.`, led, `${head}, ${by}.`, `${head}.`],
      BOARD_DESCRIPTION_MAX,
    ),
  };
}

/* ── The Board ────────────────────────────────────────────────────────── */

/** `rows` in the Board's own order: certifications, then name. Artists level at
 *  the top share the lead. */
export function boardDescription(rows: readonly { name: string; certs: number; countries: number }[]): string {
  const [first] = rows;
  const level = rows.filter((r) => r.certs === first.certs);
  const certs = counted(first.certs, "certification", "certifications");
  const lead =
    level.length > 1
      ? `${andList(level.map((r) => r.name))} are level on ${certs}`
      : `${first.name} leads with ${certs} in ${counted(first.countries, "country", "countries")}`;
  const next = rows.slice(level.length, 5).map((r) => `${r.name} ${r.certs}`);
  const end = `${counted(rows.length, "artist", "artists")}, one rule, read at source.`;
  return firstThatFits(
    [...next.map((_, i) => `${lead}, then ${andList(next.slice(0, next.length - i))}. ${end}`), `${lead}. ${end}`, end],
    BOARD_DESCRIPTION_MAX,
  );
}
