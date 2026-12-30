/**
 * Africa's Biggest (feed spec 4.10): the leaderboards of
 * /records/africas-biggest for every African artist alike, as FaveIQ's page
 * of the same name shows them. No artist is pinned first, marked or named in
 * a heading: whoever leads a leaderboard leads it by a figure alone, and the
 * answer gives one line to each artist who leads a measure on their own, in
 * alphabetical order, never a score.
 *
 * Built from the same data as /records/africas-biggest (statBoxes), less its
 * two world leaderboards and its Nigeria-only "most streams in one day",
 * plus three of its own: the most streamed artists counting every song, the
 * same as lead artist, and each artist's most streamed song. Four
 * leaderboards rest here on readings anyone can check
 * (data/africasBiggestReadings.ts, data/africasBiggest.ts' daily artists
 * chart): the biggest first weeks, the highest song on Spotify's global
 * chart, the highest place on its daily artists chart and YouTube's monthly
 * audience. Every figure is the data's; every word with a figure in it is
 * written from the data here.
 */

import { afrobeatsArtists } from "../../data/afrobeats";
import {
  BURNA_YT_AUDIENCE_REPORTED_BY,
  BURNA_YT_AUDIENCE_SET_IN,
  BURNA_YT_AUDIENCE_WORDS,
  SPOTIFY_LEAD_STREAMS_READ_ON,
  SPOTIFY_TOP_ARTISTS_DAILY,
  spotifyLeadStreams,
  statBoxes,
  type LeaderboardBox,
  type RankEntry,
} from "../../data/africasBiggest";
import { roleOf, roster500, snapshot500, songTitle500, streams500 } from "../../data/african500m";
import { AWARD_SHOWS, OFF_BOARD_AWARD_WINS, type AwardShowId } from "../../data/awardShowWins";
import { careerFor } from "../../data/careers";
import { GLOBAL_200_READ_ON, GLOBAL_200_SOURCE, GLOBAL_200_WEEKS } from "../../data/global200Weeks";
import { revenueShows, revenueStands } from "../../data/tourRevenue";
import { UK_CHART_READ_ON, UK_CHART_SOURCE, UK_SINGLES_CHART_WEEKS } from "../../data/ukSinglesChartWeeks";
import { compactGross, shortGross } from "../grossLabel";
import { REVENUE_BODY, REVENUE_READ_ON, REVENUE_REPORTS } from "../revenueSource";
import { HOT100_COUNTRIES, coCreditsOf, hot100Artists, peakReachedOn, shortTitle, type Hot100Artist, type Hot100Song } from "../../data/hot100Weeks";
import {
  FIRST_WEEK_READING,
  ONE_DANCE_2016_DAYS_AT_NO1,
  SPOTIFY_ARCHIVE_START,
  SPOTIFY_SONG_PEAKS_READ_ON,
  YOUTUBE_AUDIENCE_READING,
} from "../../data/africasBiggestReadings";
import type { ProvDate } from "../provenance";

// ── Shapes ──────────────────────────────────────────────────────────────────

export type AbKind = "amount" | "place" | "years";

export interface AbDate {
  label: "Read" | "Chart dated" | "As of";
  /** "2026-11-04", or "2026-08" for a month. */
  iso: string;
  /** "4 Nov 2026", or "August 2026" for a month: a date always names its month. */
  long: string;
}

export interface AbRow {
  /** Competition rank on this leaderboard: a run of ties takes its first place. */
  rank: number;
  /** Shares its rank with another row: printed "=2" on every tied row. */
  tie: boolean;
  name: string;
  /** The country a screen reader hears after the name ("Wizkid, Nigeria"). */
  country: string;
  flag: string;
  /** The artist's page on the Board, or null: the row is then no link. */
  board: string | null;
  /** The song, album or detail under the name. */
  line: string | null;
  /** As printed: "No. 1", "162 weeks", "12.0B"; null for a year read in order only. */
  value: string | null;
  /** The value less its unit: "162", "12.0B", "No. 1". */
  figure: string | null;
  /** "weeks" or "days", else null. */
  unit: string | null;
  /** The number a bar is measured by, null for a chart place. */
  amount: number | null;
}

export interface AbYear {
  year: string;
  /** The year is still running ("So far"). */
  soFar: boolean;
  /** False when only the order of the year is known, not its figures. */
  figures: boolean;
  rows: AbRow[];
}

export interface AbBoard {
  /** Its address on the page. */
  id: string;
  group: AbGroupId;
  title: string;
  counts: string;
  kind: AbKind;
  note: string | null;
  source: string;
  date: AbDate | null;
  /** The words after a leader's figure, for the page's three faces:
   *  "Tems · 162 weeks on the Billboard Hot 100". */
  words: string;
  /** Empty for a year-by-year leaderboard. */
  rows: AbRow[];
  years: AbYear[] | null;
}

export const AB_GROUPS = [
  // Sales and box office lead the page (Paul, 30 Dec 2026: "in the africa
  // biggest, the sales and box office should come first, now it is like second
  // to last"). FaveIQ draws the groups and their rail in this order, and the
  // measures table follows it too (inPageOrder).
  // The box office joins sales (30 Dec 2026) rather than a group of its own:
  // FaveIQ checks every board's group against its own list of these ids.
  { id: "sales", name: "Sales and box office" },
  // The UK singles chart joins Billboard (30 Dec 2026): a group of its own would be an id FaveIQ doesn't know.
  { id: "billboard", name: "Billboard and UK charts" },
  { id: "spotify-streams", name: "Spotify streams" },
  { id: "spotify-charts", name: "Spotify charts" },
  { id: "youtube", name: "YouTube" },
  { id: "apple-music", name: "Apple Music" },
  { id: "awards", name: "Awards" },
] as const;
export type AbGroupId = (typeof AB_GROUPS)[number]["id"];

// ── Small helpers ───────────────────────────────────────────────────────────

const FLAG = /[\u{1F1E6}-\u{1F1FF}]{2}/gu;
const regionNames = new Intl.DisplayNames(["en"], { type: "region" });

/** Where the page names a country otherwise than Intl does ("Congo - Kinshasa"). */
const COUNTRY_NAMES: Readonly<Record<string, string>> = { CD: "DR Congo" };

/** "🇳🇬" → "Nigeria", "🇨🇩" → "DR Congo". */
export function countryOfFlag(flag: string): string {
  const code = [...flag].map((c) => String.fromCharCode((c.codePointAt(0) ?? 0) - 0x1f1e6 + 65)).join("");
  return COUNTRY_NAMES[code] ?? regionNames.of(code) ?? code;
}

/** Straight quotes and apostrophes set curly, as the page sets every word. */
export function curly(s: string): string {
  return s
    .replace(/(^|[\s(\[—–-])"/g, "$1“")
    .replace(/"/g, "”")
    .replace(/'/g, "’");
}

const MONTHS_SHORT = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const MONTHS_LONG = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

/** "2026-11-04" → "4 Nov 2026"; "2026-08" → "August 2026". */
export function longDate(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  return d ? `${d} ${MONTHS_SHORT[m - 1]} ${y}` : `${MONTHS_LONG[m - 1]} ${y}`;
}

/** "2017-01-01" → "1 January 2017", for a date inside a sentence. */
const proseDate = (iso: string): string => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${MONTHS_LONG[m - 1]} ${y}`;
};

const dateOf = (d: ProvDate | undefined): AbDate | null => {
  if (!d) return null;
  if ("day" in d && d.day) return { label: d.label as AbDate["label"], iso: d.day, long: longDate(d.day) };
  if ("month" in d && d.month) return { label: d.label as AbDate["label"], iso: d.month, long: longDate(d.month) };
  return null;
};
const readOn = (day: string): AbDate => ({ label: "Read", iso: day, long: longDate(day) });

/** "12.0B" → 12e9, "60.13M" → 60.13e6, "$50.95M" → 50.95e6, "162 weeks" → 162; a chart place → null. */
export function amountOf(value: string): number | null {
  if (/^No\. /.test(value)) return null;
  const m = value.replace(/,/g, "").replace(/^\$/, "").match(/^(\d+(?:\.\d+)?)\s*([KMB])?/);
  if (!m) return null;
  const scale = { K: 1e3, M: 1e6, B: 1e9 }[m[2] as "K" | "M" | "B"] ?? 1;
  return Number(m[1]) * scale;
}

/** A value split into its figure and unit: "162 weeks" → ["162", "weeks"]. */
function splitValue(value: string): [string, string | null] {
  const m = value.match(/^(\d[\d.,]*[KMB]?) (weeks|days)$/);
  return m ? [m[1], m[2]] : [value, null];
}

/** "1.986B" → "1.986 billion", "55.98M" → "55.98 million", "$50.95M" → "$50.95 million", "162" → "162". */
export function spelled(figure: string): string {
  return figure.replace(/^(\$?[\d.]+)B$/, "$1 billion").replace(/^(\$?[\d.]+)M$/, "$1 million").replace(/^(\$?[\d.]+)K$/, "$1 thousand");
}

/** "A", "A and B", "A, B and C": the measures table's lists. */
const andList = (xs: readonly string[]): string =>
  xs.length <= 1 ? (xs[0] ?? "") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;

const WORDS = ["", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const countWord = (n: number): string => WORDS[n] ?? String(n);

/** "Tems’" and "Wizkid’s". */
const possessive = (name: string): string => (name.endsWith("s") ? `${name}’` : `${name}’s`);

const say = (v: string): string => v.replace(/^#(\d+)$/, "No. $1");

/** The Board's artists by name, Burna Boy included. */
const BOARD_SLUGS: ReadonlyMap<string, string> = new Map([
  ["Burna Boy", "burna-boy"],
  ...afrobeatsArtists.map((a) => [a.name, a.slug] as [string, string]),
]);
const boardOf = (name: string): string | null => BOARD_SLUGS.get(name) ?? null;

/** Each artist's flag: one flag on a single-artist entry anywhere in the
 *  data, the 500M roster's, two the entries print only beside others, and
 *  one only the box office names (Fally Ipupa, of DR Congo: the flag beside
 *  his show is the venue's, France). */
const HOME: Readonly<Record<string, string>> = (() => {
  const home: Record<string, string> = { Seether: "🇿🇦", "Hugh Masekela": "🇿🇦", "Fally Ipupa": "🇨🇩" };
  for (const a of roster500.artists) home[a.name] ??= a.flag;
  for (const box of statBoxes) {
    const entries = [...(box.entries ?? []), ...(box.rows ?? []).flatMap((r) => r.entries)];
    for (const e of entries) {
      const flags = [...`${e.flag ?? ""}${e.sub ?? ""}`.matchAll(FLAG)].map((q) => q[0]);
      if (flags.length === 1 && !e.name.includes(" & ")) home[e.name] = flags[0];
    }
  }
  return home;
})();
const flagOf = (name: string): string => {
  const f = HOME[name];
  if (!f) throw new Error(`Africa's Biggest: no flag for ${name}`);
  return f;
};

/** A row's detail line, less the flag and the country the flag already says. */
const NATION = /^(Nigeria|South Africa|Ghana|Cameroon|Norway|Brazil|Colombia|United States|South Korea)( · tied)?$/;
function detailLine(sub: string): string | null {
  const t = sub.replace(FLAG, "").replace(/\s+/g, " ").replace(/ · tied$/, "").trim();
  if (!t || NATION.test(t)) return null;
  return spelledSong(curly(t.replace(/^(Nigeria|South Africa|Ghana|Cameroon) · /, "").replace(/#(?=\d)/g, "No. ")));
}

/** One spelling for each song, whichever chart's listing a line comes from
 *  (Spotify's own titles in the 500M board's song lists stay as listed). */
const SPELLING: readonly (readonly [string, string])[] = [
  ["“Wait for U” (Future & Drake)", "“Wait for U” (with Future & Drake)"],
  ["“Wait For U”", "“Wait for U”"],
  ["“Love Nwantiti”", "“love nwantiti (ah ah ah)”"],
];
const spelledSong = (line: string): string => SPELLING.reduce((t, [a, b]) => t.split(a).join(b), line);

/** Two artists who share one entry, each with their own song where the
 *  entry names them; any other "A & B" splits with no line. */
const SPLIT: Readonly<Record<string, readonly (readonly [string, string | null])[]>> = {
  "Wizkid & Tems": [["Wizkid", "“One Dance”"], ["Tems", "“Raindance”"]],
  "Rema & Tyla": [["Rema", "“Calm Down” (Remix)"], ["Tyla", "“Water” and “Chanel”"]],
  "Tyla & Davido": [["Tyla", "TYLA"], ["Davido", "5ive"]],
};

interface RawRow {
  name: string;
  line: string | null;
  value: string;
  flag?: string;
}

/** Ranks and ties from the values: rows with the same figure share a place. */
function ranked(rows: readonly RawRow[]): AbRow[] {
  return rows.map((r) => {
    const [figure, unit] = splitValue(r.value);
    const first = rows.findIndex((q) => splitValue(q.value)[0] === figure);
    const flag = r.flag ?? flagOf(r.name);
    return {
      rank: first + 1,
      tie: rows.filter((q) => splitValue(q.value)[0] === figure).length > 1,
      name: r.name,
      country: countryOfFlag(flag),
      flag,
      board: boardOf(r.name),
      line: r.line,
      value: r.value,
      figure,
      unit,
      amount: amountOf(r.value),
    };
  });
}

function rowsOfEntries(entries: readonly RankEntry[]): RawRow[] {
  const out: RawRow[] = [];
  for (const e of entries) {
    const value = say(e.value ?? "");
    const split = SPLIT[e.name] ?? (e.name.includes(" & ") ? e.name.split(" & ").map((n) => [n, null] as const) : null);
    if (split) for (const [name, line] of split) out.push({ name, line, value });
    else out.push({ name: e.name, line: detailLine(e.sub ?? ""), value });
  }
  return out;
}

const kindOf = (rows: readonly AbRow[]): AbKind => (rows.every((r) => r.value?.startsWith("No. ")) ? "place" : "amount");

// ── The leaderboards ────────────────────────────────────────────────────────

interface Spec {
  group: AbGroupId;
  title: string;
  counts: string;
  words: string;
  note?: string;
}

/** Titles and "what is counted" in the page's own words, in the page's order. */
const SPECS: Readonly<Record<string, Spec>> = {
  "billboard-global-200-peak": {
    group: "billboard",
    title: "Highest on the Billboard Global 200",
    counts: "The best place a song by or with the artist has reached",
    words: "on the Billboard Global 200",
    note: "“Dai Dai” reached No. 1 in July 2026, the first song by an African artist to do so.",
  },
  "billboard-hot-100-peak": {
    group: "billboard",
    title: "Highest on the Billboard Hot 100",
    counts: "The best place a song by or with the artist has reached",
    words: "on the Billboard Hot 100",
    note: "Hugh Masekela was first, in 1968.",
  },
  "most-hot-100-entries": {
    group: "billboard",
    title: "Most songs on the Billboard Hot 100",
    counts: "Every song that entered the chart, lead or featured",
    words: "songs on the Billboard Hot 100",
  },
  "most-hot-100-weeks": {
    group: "billboard",
    title: "Most weeks on the Billboard Hot 100",
    counts: "The weeks of every song, added up",
    words: "weeks on the Billboard Hot 100",
  },
  "most-global-200-weeks": {
    group: "billboard",
    title: "Most weeks on the Billboard Global 200",
    counts: "The weeks of every song, lead or featured, added up",
    words: "weeks on the Billboard Global 200",
    note: "The chart began in September 2020.",
  },
  "most-hot-100-top-10s": {
    group: "billboard",
    title: "Most top 10s on the Billboard Hot 100",
    counts: "Songs by or with the artist that reached the top ten",
    words: "top 10s on the Billboard Hot 100",
    note: "A song counts for every artist it credits.",
  },
  "hot-100-longest-run": {
    group: "billboard",
    title: "Longest run on the Billboard Hot 100",
    counts: "The most weeks one song by or with the artist has spent on the chart",
    words: "weeks on the Billboard Hot 100 with one song",
    note: "One row for each artist: the song that stayed longest.",
  },
  "most-uk-singles-weeks": {
    group: "billboard",
    title: "Most weeks on the UK singles chart",
    counts: "The weeks of every song on the Official Singles Chart, lead or featured, added up",
    words: "weeks on the UK singles chart",
  },
  "most-streamed-every-song": {
    group: "spotify-streams",
    title: "Most streamed artists",
    counts: "Every song the artist is on, lead and featured",
    words: "streams on Spotify",
    note: "A song counts for every artist it credits.",
  },
  "most-streamed-own-songs": {
    group: "spotify-streams",
    title: "Most streamed artists, as lead",
    counts: "The streams ChartMasters counts as the artist’s lead streams",
    words: "streams on Spotify as a lead artist",
    note: "As ChartMasters files them: a song where the artist is featured can count as lead.",
  },
  "most-streamed-song": {
    group: "spotify-streams",
    title: "Most streamed song",
    counts: "The artist’s biggest song on Spotify, lead or featured",
    words: "streams on one song on Spotify",
    note: "One row for each artist: the biggest song they are on.",
  },
  "most-streamed-own-song": {
    group: "spotify-streams",
    title: "Most streamed song, own songs",
    counts: "The artist’s biggest song on Spotify where they lead",
    words: "streams on one song of their own on Spotify",
    note: "A song is the artist’s own when it is on one of their own releases or they are billed first, ChartMasters’ rule.",
  },
  "most-streamed-african-artist": {
    group: "spotify-streams",
    title: "Most streamed, year by year",
    counts: "Spotify streams in the year, all songs",
    words: "Spotify streams in the year",
  },
  "monthly-listeners-peak": {
    group: "spotify-streams",
    title: "Most monthly listeners at their peak",
    counts: "The highest number of listeners in a month the artist has had",
    words: "monthly listeners on Spotify at the peak",
    note: "A peak, not today’s number: listeners rise and fall with each release.",
  },
  "biggest-spotify-debut": {
    group: "spotify-streams",
    title: "Biggest first week for an album",
    counts: "Streams of the album’s songs in its first week",
    words: "first-week streams for an album",
    note: "No source we could check publishes the order below these two.",
  },
  "most-200m-stream-songs": {
    group: "spotify-streams",
    title: "Most songs past 200 million streams",
    counts: "Every song the artist is credited on",
    words: "songs past 200 million streams",
  },
  "most-500m-stream-songs": {
    group: "spotify-streams",
    title: "Most songs past 500 million streams",
    counts: "Every song the artist is credited on",
    words: "songs past 500 million streams",
    note: "Versions of a song count apart, as Spotify lists them.",
  },
  "most-followed-spotify": {
    group: "spotify-streams",
    title: "Most followers",
    counts: "Followers on Spotify",
    words: "followers on Spotify",
  },
  "highest-spotify-global-peak": {
    group: "spotify-charts",
    title: "Highest song on Spotify’s global daily chart",
    counts: "The best place a song by or with the artist has reached since January 2017",
    words: "on Spotify’s global daily chart",
    note: `Counted from ${proseDate(SPOTIFY_ARCHIVE_START)}, where Spotify’s own chart archive starts. Before it, in 2016, “One Dance” had ${ONE_DANCE_2016_DAYS_AT_NO1} days at No. 1.`,
  },
  "spotify-global-album-peak": {
    group: "spotify-charts",
    title: "Highest album on Spotify’s global weekly chart",
    counts: "The best place one of the artist’s own albums has reached",
    words: "on Spotify’s global weekly albums chart",
  },
  "spotify-top-artists-peak": {
    group: "spotify-charts",
    title: "Highest on Spotify’s global daily artists chart",
    counts: "The best place the artist has reached since the chart began in October 2021",
    words: "on Spotify’s global daily artists chart",
  },
  "spotify-top-artists-days": {
    group: "spotify-charts",
    title: "Most days on Spotify’s global daily artists chart",
    counts: "Days on the chart since October 2021",
    words: "days on Spotify’s global daily artists chart",
    note: "A total, not one unbroken run.",
  },
  "youtube-music-audience": {
    group: "youtube",
    title: "Biggest monthly audience on YouTube",
    counts: "The monthly audience YouTube Music shows on each artist’s page",
    words: "monthly audience on YouTube",
    note: "Today’s figure, not a peak: the audience rises and falls with each release.",
  },
  "apple-music-global-no1": {
    group: "apple-music",
    title: "No. 1 on Apple Music’s global chart",
    counts: "The songs by or with an African artist that led it",
    words: "on Apple Music’s global chart",
  },
  "best-selling-african-artist-eas": {
    group: "sales",
    title: "Best-selling African artists",
    counts: "Albums, downloads and streams turned into one figure by ChartMasters",
    words: "sales",
    note: "ChartMasters turns albums, downloads and streams into one figure.",
  },
  "most-reported-box-office": {
    group: "sales",
    title: "Biggest reported box office",
    counts: "Every reported gross added up, single nights and multi-night runs alike: Billboard Boxscore and Pollstar figures, as TouringData publishes them",
    words: "reported box office",
    note: "Only shows with a reported gross count, and many shows never report one.",
  },
  "biggest-reported-show": {
    group: "sales",
    title: "Biggest single show",
    counts: "Each artist’s highest reported gross for one night: Billboard Boxscore and Pollstar figures, as TouringData publishes them",
    words: "biggest single show",
    note: "One night only: a multi-night run reported as one figure is left out.",
  },
  "most-grammy-wins": {
    group: "awards",
    title: "Most Grammy Awards",
    counts: "Every competitive Grammy Award won, as the Recording Academy credits it",
    words: "Grammy Awards",
    note: "A group counts as itself. Producer, engineer and songwriter credits don’t count, and neither do honours like the Lifetime Achievement Award.",
  },
  "most-bet-wins": {
    group: "awards",
    title: "Most BET Awards",
    counts: "Every BET Award won, in any category, the international awards included",
    words: "BET Awards",
    note: "The BET Hip Hop Awards are a separate show and don’t count.",
  },
  "most-vma-wins": {
    group: "awards",
    title: "Most MTV Video Music Awards",
    counts: "Every MTV Video Music Award won, in any category",
    words: "MTV Video Music Awards",
    note: "A video award counts for each artist the show credits on the video.",
  },
  "most-ama-wins": {
    group: "awards",
    title: "Most American Music Awards",
    counts: "Every American Music Award won, in any category",
    words: "American Music Awards",
  },
  "most-ema-wins": {
    group: "awards",
    title: "Most MTV Europe Music Awards",
    counts: "Every MTV Europe Music Award won, regional awards included",
    words: "MTV Europe Music Awards",
    note: "Best African Act, Best Middle East Act and the 2015–17 Best Worldwide Act winners by region count.",
  },
  "most-afrima-wins": {
    group: "awards",
    title: "Most All Africa Music Awards",
    counts: "Every All Africa Music Award (AFRIMA) won, in any category",
    words: "All Africa Music Awards",
    note: "A video award counts for each artist the show credits on the video.",
  },
};

/** How many rows a leaderboard of the page's own shows. */
const SHOWN = { list: 5, songs: 10 } as const;

const box = (id: string): LeaderboardBox => {
  const b = statBoxes.find((x) => x.id === id);
  if (!b) throw new Error(`Africa's Biggest: no leaderboard ${id}`);
  return b;
};
const sourceOf = (b: LeaderboardBox): string => b.sources.map((s) => s.name).join(", ");

function fromBox(id: string): AbBoard {
  const b = box(id);
  const spec = SPECS[id];
  const base = { id, group: spec.group, title: spec.title, counts: spec.counts, words: spec.words, source: sourceOf(b), date: dateOf(b.sources[0].date) };
  if (b.layout === "year") {
    const years: AbYear[] = (b.rows ?? []).map((y) => {
      const figures = y.entries.every((e) => Boolean(e.value));
      const rows = figures
        ? ranked(y.entries.map((e) => ({ name: e.name, line: null, value: e.value as string })))
        : y.entries.map((e, i): AbRow => {
            const flag = flagOf(e.name);
            return { rank: i + 1, tie: false, name: e.name, country: countryOfFlag(flag), flag, board: boardOf(e.name), line: null, value: null, figure: null, unit: null, amount: null };
          });
      return { year: y.label ?? "", soFar: Boolean(y.inProgress), figures, rows };
    });
    const running = years.filter((y) => y.soFar).map((y) => y.year);
    const orderOnly = years.filter((y) => !y.figures).map((y) => y.year).sort();
    const note = [
      running.length ? `${andList(running)} is still running.` : "",
      orderOnly.length ? `For ${andList(orderOnly)} we have the order, not the figures.` : "",
    ]
      .filter(Boolean)
      .join(" ");
    return { ...base, kind: "years", note: note || null, rows: [], years };
  }
  const rows = ranked(rowsOfEntries(b.entries ?? []));
  return { ...base, kind: kindOf(rows), note: spec.note ?? null, rows, years: null };
}

/** The most streamed artists, from ChartMasters' lead and featured streams. */
function streamsBoard(id: "most-streamed-every-song" | "most-streamed-own-songs"): AbBoard {
  const spec = SPECS[id];
  const figures = spotifyLeadStreams
    .map((r) => ({ name: r.name, flag: r.flag, n: id === "most-streamed-every-song" ? r.lead + r.feat : r.lead }))
    .sort((a, b) => b.n - a.n);
  const rows = ranked(figures.map((r) => ({ name: r.name, line: null, value: `${(r.n / 1e9).toFixed(1)}B`, flag: r.flag })));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: "ChartMasters", date: readOn(SPOTIFY_LEAD_STREAMS_READ_ON), rows, years: null };
}

/** Lines for the songs that need more than their title: who leads a song an
 *  artist is featured on, and who else is on it. A song not listed here
 *  prints its title as Spotify lists it. */
const SONG_LINES: Readonly<Record<string, string>> = {
  "1zi7xx7UVEFkmKfv06H8x0": "featured on “One Dance” (Drake, with Kyla)",
  "1s7oOCT8vauUh01PbJD6ps": "“Calm Down” (with Selena Gomez)",
  "59nOXPmaKlBfGMDeOVGrIK": "“Wait for U” (with Future & Drake)",
  "3XyCSaEvFQeflTqlF8FAjL": "featured on “Waka Waka (This Time for Africa)” (Shakira)",
  "6a9Z1jUms915w4O7N1PxjY": "“Santa” (with Rvssian & Rauw Alejandro)",
  "6KFWubocLBhrLs31RpEdR9": "featured on “Location” (Dave)",
  "0kosUz0jePvjiz4ctmR6wL": "“Dai Dai” (with Shakira)",
  "0ABKtkw5dRWJwHH5Q3dbws": "“Sad Girlz Luv Money” remix (with Kali Uchis & Moliy)",
  "1FwdSer9A8vAi4BV3MJutu": "“Jerusalema” (with Nomcebo Zikode)",
};

/** Each artist's biggest song on Spotify, from kworb's pages the 500M board reads. */
function songsBoard(): AbBoard {
  const id = "most-streamed-song";
  const spec = SPECS[id];
  const best = roster500.artists
    .map((a) => {
      const page = snapshot500.pages[a.spotifyId];
      const song = page?.songs.reduce((x, y) => (y.streams > x.streams ? y : x));
      return song ? { a, song, updated: page.updated } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((x, y) => y.song.streams - x.song.streams)
    .slice(0, SHOWN.songs);
  const line = (x: (typeof best)[number]) =>
    SONG_LINES[x.song.id] ?? `${x.a.roles?.[x.song.title] === "featured" ? "featured on " : ""}“${songTitle500(x.song.title)}”`;
  const rows = ranked(best.map((x) => ({ name: x.a.name, flag: x.a.flag, line: line(x), value: streams500(x.song.streams) })));
  const day = best.reduce((d, x) => (x.updated > d ? x.updated : d), "");
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: "kworb", date: readOn(day), rows, years: null };
}

/** Each artist's biggest song of their own on Spotify: the most streamed song
 *  leaderboard with features left out, each song filed as the 500M board's
 *  roster files it (ChartMasters' rule), else by kworb's mark. One of three
 *  leaderboards added 23 Dec 2026 (Paul: "we need more leaderboards"), each
 *  built from rows the feed already reads. */
function ownSongBoard(): AbBoard {
  const id = "most-streamed-own-song";
  const spec = SPECS[id];
  const best = roster500.artists
    .map((a) => {
      const page = snapshot500.pages[a.spotifyId];
      const own = (page?.songs ?? []).filter((s) => roleOf(a, s).role === "lead");
      const song = own.length ? own.reduce((x, y) => (y.streams > x.streams ? y : x)) : undefined;
      return song && page ? { a, song, updated: page.updated } : null;
    })
    .filter((x): x is NonNullable<typeof x> => x !== null)
    .sort((x, y) => y.song.streams - x.song.streams)
    .slice(0, SHOWN.songs);
  const rows = ranked(best.map((x) => ({ name: x.a.name, flag: x.a.flag, line: SONG_LINES[x.song.id] ?? `“${songTitle500(x.song.title)}”`, value: streams500(x.song.streams) })));
  const day = best.reduce((d, x) => (x.updated > d ? x.updated : d), "");
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: "kworb", date: readOn(day), rows, years: null };
}

/** The acts the Hot 100 leaderboards read: every one with a readable chart history. */
const hot100Acts = (): Hot100Artist[] => hot100Artists.filter((a) => a.read !== "unreadable" && a.songs.length > 0);

/** "“Calm Down” (with Selena Gomez)": a Hot 100 song as the lines spell it,
 *  with the other acts its Billboard credit names. */
function hot100Line(s: Hot100Song, name: string): string {
  const others = coCreditsOf(s, name);
  const amp = others.length <= 1 ? others.join("") : `${others.slice(0, -1).join(", ")} & ${others[others.length - 1]}`;
  return spelledSong(curly(`“${shortTitle(s.title)}”${others.length ? ` (with ${amp})` : ""}`));
}

/** Down to fifth place, every artist tied at fifth included. */
const toFifth = (rows: AbRow[]): AbRow[] => rows.filter((r) => r.rank <= SHOWN.list);

/** Songs by or with the artist that reached the Hot 100's top ten, from the
 *  Billboard rows of "Most weeks on the Billboard Hot 100". Level counts are
 *  listed in the order the artists first reached the top ten. Added 23 Dec 2026. */
function hot100TopTensBoard(): AbBoard {
  const id = "most-hot-100-top-10s";
  const spec = SPECS[id];
  const weeks = fromBox("most-hot-100-weeks");
  const all = hot100Acts()
    .map((a) => ({ a, songs: a.songs.filter((s) => s.peak <= 10).sort((x, y) => peakReachedOn(x).localeCompare(peakReachedOn(y))) }))
    .filter((x) => x.songs.length > 0)
    .sort((x, y) => y.songs.length - x.songs.length || peakReachedOn(x.songs[0]).localeCompare(peakReachedOn(y.songs[0])) || x.a.name.localeCompare(y.a.name));
  const rows = toFifth(
    ranked(all.map((x) => ({ name: x.a.name, flag: HOT100_COUNTRIES[x.a.country].flag, line: x.songs.map((s) => hot100Line(s, x.a.name)).join(" · "), value: `${x.songs.length}` }))),
  );
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: weeks.source, date: weeks.date, rows, years: null };
}

/** Each artist's longest stay on the Hot 100 with one song, from the same
 *  Billboard rows; a level run is listed by the song that debuted first.
 *  Added 23 Dec 2026. */
function hot100LongestRunBoard(): AbBoard {
  const id = "hot-100-longest-run";
  const spec = SPECS[id];
  const weeks = fromBox("most-hot-100-weeks");
  const all = hot100Acts()
    .map((a) => ({ a, s: [...a.songs].sort((x, y) => y.weeks - x.weeks || x.debut.localeCompare(y.debut))[0] }))
    .sort((x, y) => y.s.weeks - x.s.weeks || x.s.debut.localeCompare(y.s.debut) || x.a.name.localeCompare(y.a.name));
  const rows = toFifth(ranked(all.map((x) => ({ name: x.a.name, flag: HOT100_COUNTRIES[x.a.country].flag, line: hot100Line(x.s, x.a.name), value: `${x.s.weeks} weeks` }))));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: weeks.source, date: weeks.date, rows, years: null };
}

/** Weeks on the Billboard Global 200: each artist's songs added up, from
 *  Billboard's chart-history pages (app/data/global200Weeks.ts). Added 30 Dec
 *  2026, on Paul's word: "Can we track the top 5 here". */
function global200WeeksBoard(): AbBoard {
  const id = "most-global-200-weeks";
  const spec = SPECS[id];
  const all = GLOBAL_200_WEEKS.map((a) => ({ a, weeks: a.songs.reduce((n, [, w]) => n + w, 0) })).sort(
    (x, y) => y.weeks - x.weeks || x.a.name.localeCompare(y.a.name, "en"),
  );
  const rows = toFifth(ranked(all.map(({ a, weeks }) => ({ name: a.name, flag: a.flag, line: `${a.songs.length} ${a.songs.length === 1 ? "song" : "songs"}`, value: `${weeks} weeks` }))));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: GLOBAL_200_SOURCE, date: readOn(GLOBAL_200_READ_ON), rows, years: null };
}

/** Weeks on the UK's Official Singles Chart: each artist's entries added up,
 *  from the Official Charts Company's pages (app/data/ukSinglesChartWeeks.ts).
 *  Added 30 Dec 2026. */
function ukWeeksBoard(): AbBoard {
  const id = "most-uk-singles-weeks";
  const spec = SPECS[id];
  // "Songs", unless an artist has two entries of one title (a version that charted on its own).
  const repeats = UK_SINGLES_CHART_WEEKS.some((a) => new Set(a.entries.map(([title]) => title)).size !== a.entries.length);
  const [one, many] = repeats ? ["chart entry", "chart entries"] : ["song", "songs"];
  const all = UK_SINGLES_CHART_WEEKS.map((a) => ({ a, weeks: a.entries.reduce((n, [, w]) => n + w, 0) })).sort(
    (x, y) => y.weeks - x.weeks || x.a.name.localeCompare(y.a.name, "en"),
  );
  const rows = toFifth(ranked(all.map(({ a, weeks }) => ({ name: a.name, flag: a.flag, line: `${a.entries.length} ${a.entries.length === 1 ? one : many}`, value: `${weeks} weeks` }))));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: UK_CHART_SOURCE, date: readOn(UK_CHART_READ_ON), rows, years: null };
}

/** The biggest first weeks, as HypeTribe reports them. */
function firstWeekBoard(): AbBoard {
  const id = "biggest-spotify-debut";
  const spec = SPECS[id];
  const rows = ranked(FIRST_WEEK_READING.rows.map((r) => ({ name: r.name, line: r.album, value: `${+(r.streams / 1e6).toFixed(2)}M` })));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: FIRST_WEEK_READING.source, date: readOn(FIRST_WEEK_READING.readOn), rows, years: null };
}

/** The highest song on Spotify's global daily chart: the rows of the data,
 *  each checked on Spotify Charts and kworb's totals of it. */
function songPeakBoard(): AbBoard {
  const b = fromBox("highest-spotify-global-peak");
  return { ...b, source: "Spotify Charts, kworb", date: readOn(SPOTIFY_SONG_PEAKS_READ_ON) };
}

/** The best place on Spotify's daily artists chart, for every African artist
 *  the reading of the chart found. */
function artistsPeakBoard(): AbBoard {
  const id = "spotify-top-artists-peak";
  const spec = SPECS[id];
  const d = SPOTIFY_TOP_ARTISTS_DAILY;
  const all = [{ name: "Burna Boy", flag: "🇳🇬", peak: d.peak }, ...d.field.map((f) => ({ name: f.name, flag: f.flag, peak: f.peak }))].sort(
    (x, y) => x.peak - y.peak,
  );
  const rows = ranked(all.slice(0, SHOWN.list).map((r) => ({ name: r.name, flag: r.flag, line: null, value: `No. ${r.peak}` })));
  return {
    id,
    ...spec,
    kind: "place",
    note: spec.note ?? null,
    source: "Spotify Charts",
    date: { label: "Chart dated", iso: d.chartDate, long: longDate(d.chartDate) },
    rows,
    years: null,
  };
}

/** Today's monthly audience on YouTube Music. */
function audienceBoard(): AbBoard {
  const id = "youtube-music-audience";
  const spec = SPECS[id];
  const top = [...YOUTUBE_AUDIENCE_READING.rows].sort((a, b) => b.audience - a.audience).slice(0, SHOWN.list);
  const short = (n: number) => (n >= 1e9 ? `${+(n / 1e9).toFixed(2)}B` : `${+(n / 1e6).toFixed(2)}M`);
  const rows = ranked(top.map((r) => ({ name: r.name, flag: r.flag, line: null, value: short(r.audience) })));
  // Today's figures, then his peak as the press reported it from YouTube Music's
  // own count (27 Dec 2026). Nobody else's peak has a source past chart-tracking
  // and fan accounts, so the board itself stays today's figures.
  const peak = `Burna Boy’s peak was ${BURNA_YT_AUDIENCE_WORDS}, in ${BURNA_YT_AUDIENCE_SET_IN}, as ${BURNA_YT_AUDIENCE_REPORTED_BY} reported.`;
  const note = spec.note ? `${spec.note} ${peak}` : peak;
  return { id, ...spec, kind: "amount", note, source: YOUTUBE_AUDIENCE_READING.source, date: readOn(YOUTUBE_AUDIENCE_READING.readOn), rows, years: null };
}

/** Every reported show gross by an African artist, added up per artist: the
 *  single nights and the multi-night stands of the Box office page's data
 *  (app/data/tourRevenue.ts), each read at TouringData, which republishes
 *  Billboard Boxscore and Pollstar. A stand is one reported figure for every
 *  night in it. Added 30 Dec 2026 on Paul's word: a top five of each
 *  artist's total reported gross. */
function grossBoard(): AbBoard {
  const id = "most-reported-box-office";
  const spec = SPECS[id];
  const totals = new Map<string, { usd: number; shows: number }>();
  const add = (artist: string, usd: number, shows: number) => {
    const t = totals.get(artist) ?? { usd: 0, shows: 0 };
    totals.set(artist, { usd: t.usd + usd, shows: t.shows + shows });
  };
  for (const s of revenueShows) add(s.artist, s.revenue, 1);
  for (const s of revenueStands) add(s.artist, s.revenue, s.shows);
  const top = [...totals.entries()].sort(([a, x], [b, y]) => y.usd - x.usd || a.localeCompare(b, "en")).slice(0, SHOWN.list);
  const values = grossValues(top.map(([, t]) => t.usd));
  const rows = ranked(top.map(([name, t], i) => ({ name, line: `${t.shows} reported ${t.shows === 1 ? "show" : "shows"}`, value: values[i] })));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: `${REVENUE_BODY}, from ${REVENUE_REPORTS}`, date: readOn(REVENUE_READ_ON), rows, years: null };
}

/** Grosses as the rows print them: two places ("$5.92M", "$917K"), or the
 *  Box office page's three ("$5.915M") where two would read the same and
 *  make a tie that isn't one. */
export function grossValues(usd: readonly number[]): string[] {
  const falseTie = usd.some((a, i) => usd.some((b, j) => j > i && a !== b && shortGross(a) === shortGross(b)));
  return usd.map(falseTie ? compactGross : shortGross);
}

/** Each artist's biggest single reported night, from the Box office page's
 *  single shows; a multi-night run, reported as one figure, is no one night.
 *  Added with the box-office total on 30 Dec 2026. */
function bestShowBoard(): AbBoard {
  const id = "biggest-reported-show";
  const spec = SPECS[id];
  const best = new Map<string, (typeof revenueShows)[number]>();
  for (const s of revenueShows) if (s.revenue > (best.get(s.artist)?.revenue ?? 0)) best.set(s.artist, s);
  const top = [...best.values()].sort((a, b) => b.revenue - a.revenue || a.artist.localeCompare(b.artist, "en")).slice(0, SHOWN.list);
  const values = grossValues(top.map((s) => s.revenue));
  const rows = ranked(top.map((s, i) => ({ name: s.artist, line: `${s.venue}, ${s.city}, ${s.year}`, value: values[i] })));
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source: `${REVENUE_BODY}, from ${REVENUE_REPORTS}`, date: readOn(REVENUE_READ_ON), rows, years: null };
}

/** The leaderboards of wins at one award show, and the show they count. */
const AWARD_BOARDS: Readonly<Record<string, AwardShowId>> = {
  "most-grammy-wins": "grammys",
  "most-bet-wins": "bet",
  "most-vma-wins": "vmas",
  "most-ama-wins": "amas",
  "most-ema-wins": "emas",
  "most-afrima-wins": "afrima",
};

/** How many places an award leaderboard shows, every artist level with the last of them included. */
const AWARD_PLACES = 3;

/** Wins at one award show: the Board's artists' from their Career pages, each
 *  row there with its source; anyone else's from the wins the data lists for
 *  them (app/data/awardShowWins.ts). The first three places, through ties. */
function awardsBoard(id: string): AbBoard {
  const spec = SPECS[id];
  const show = AWARD_BOARDS[id];
  const { ceremonies, readOn: readDay } = AWARD_SHOWS[show];
  const wins = new Map<string, { n: number; flag?: string }>();
  for (const [name, slug] of BOARD_SLUGS) {
    const n = (careerFor(slug)?.awards ?? [])
      .filter((a) => ceremonies.includes(a.ceremony))
      .flatMap((a) => a.results)
      .filter((r) => r.won).length;
    if (n > 0) wins.set(name, { n });
  }
  const offBoard = OFF_BOARD_AWARD_WINS.filter((w) => w.show === show);
  for (const w of offBoard) {
    if (BOARD_SLUGS.has(w.name)) throw new Error(`Africa's Biggest: ${w.name} is on the Board, so their wins come from their Career page`);
    const had = wins.get(w.name);
    wins.set(w.name, { n: (had?.n ?? 0) + 1, flag: w.flag });
  }
  const sorted = [...wins.entries()].sort(([a, x], [b, y]) => y.n - x.n || a.localeCompare(b, "en"));
  const placeOf = (n: number) => sorted.findIndex(([, w]) => w.n === n) + 1;
  const shown = sorted.filter(([, w]) => placeOf(w.n) <= AWARD_PLACES);
  const rows = ranked(shown.map(([name, w]) => ({ name, flag: w.flag, line: null, value: String(w.n) })));
  const named = new Set(shown.map(([name]) => name));
  const source = ["Career Records", ...new Set(offBoard.filter((w) => named.has(w.name)).map((w) => w.source[0]))].join(", ");
  return { id, ...spec, kind: "amount", note: spec.note ?? null, source, date: readOn(readDay), rows, years: null };
}

/** All thirty-three, in the page's order (three added 23 Dec 2026, on Paul's
 *  word: "we need more leaderboards", the four of awards that night, on his
 *  "Yes, add them", the two of the box office on 30 Dec 2026, and that day
 *  the UK singles chart's weeks, the Grammy and BET Awards and the Billboard
 *  Global 200's weeks). An empty leaderboard is left out. */
export function africasBiggestBoards(): AbBoard[] {
  const boards: AbBoard[] = [
    fromBox("billboard-global-200-peak"),
    fromBox("billboard-hot-100-peak"),
    fromBox("most-hot-100-entries"),
    fromBox("most-hot-100-weeks"),
    global200WeeksBoard(),
    hot100TopTensBoard(),
    hot100LongestRunBoard(),
    ukWeeksBoard(),
    streamsBoard("most-streamed-every-song"),
    streamsBoard("most-streamed-own-songs"),
    songsBoard(),
    ownSongBoard(),
    fromBox("most-streamed-african-artist"),
    fromBox("monthly-listeners-peak"),
    firstWeekBoard(),
    fromBox("most-200m-stream-songs"),
    fromBox("most-500m-stream-songs"),
    fromBox("most-followed-spotify"),
    songPeakBoard(),
    fromBox("spotify-global-album-peak"),
    artistsPeakBoard(),
    fromBox("spotify-top-artists-days"),
    audienceBoard(),
    fromBox("apple-music-global-no1"),
    fromBox("best-selling-african-artist-eas"),
    grossBoard(),
    bestShowBoard(),
    awardsBoard("most-grammy-wins"),
    awardsBoard("most-bet-wins"),
    awardsBoard("most-vma-wins"),
    awardsBoard("most-ama-wins"),
    awardsBoard("most-ema-wins"),
    awardsBoard("most-afrima-wins"),
  ];
  return boards.filter((b) => b.rows.length > 0 || (b.years ?? []).some((y) => y.rows.length > 0));
}

// ── The answer and its measures ─────────────────────────────────────────────

/** The measures under the answer, whoever leads them: the table's words and
 *  the answer's phrase for a sole leader. The answer reads them in this order,
 *  sales and box office late, as its closing sentence names those leaders
 *  anyway; the table shows them in the page's order (inPageOrder). */
const MEASURES: readonly { id: string; measure: string; phrase: string }[] = [
  { id: "billboard-global-200-peak", measure: "Highest on the Billboard Global 200", phrase: "has gone highest on the Billboard Global 200" },
  { id: "billboard-hot-100-peak", measure: "Highest on the Billboard Hot 100", phrase: "has gone highest on the Billboard Hot 100" },
  { id: "most-hot-100-entries", measure: "Most songs on the Billboard Hot 100", phrase: "has the most songs on the Billboard Hot 100" },
  { id: "most-hot-100-weeks", measure: "Most weeks on the Billboard Hot 100", phrase: "has the most weeks on the Hot 100" },
  { id: "most-global-200-weeks", measure: "Most weeks on the Billboard Global 200", phrase: "has the most weeks on the Billboard Global 200" },
  { id: "most-hot-100-top-10s", measure: "Most top 10s on the Billboard Hot 100", phrase: "has the most top 10s on the Billboard Hot 100" },
  { id: "hot-100-longest-run", measure: "Longest run on the Billboard Hot 100", phrase: "has had the longest run on the Billboard Hot 100" },
  { id: "most-uk-singles-weeks", measure: "Most weeks on the UK singles chart", phrase: "has the most weeks on the UK singles chart" },
  { id: "most-streamed-every-song", measure: "Most Spotify streams, every song", phrase: "has the most Spotify streams" },
  { id: "most-streamed-own-songs", measure: "Most Spotify streams, as lead", phrase: "has the most Spotify streams as a lead artist" },
  { id: "most-streamed-song", measure: "Most streamed song on Spotify", phrase: "is on the most streamed song on Spotify" },
  { id: "most-streamed-own-song", measure: "Most streamed song of their own", phrase: "has the most streamed song of their own" },
  { id: "most-streamed-african-artist", measure: "Most Spotify streams in {year}", phrase: "had the most Spotify streams in {year}" },
  { id: "monthly-listeners-peak", measure: "Most monthly listeners at their peak", phrase: "has had the most monthly listeners on Spotify" },
  { id: "biggest-spotify-debut", measure: "Biggest first week for an album", phrase: "has the biggest first week for an album" },
  { id: "most-500m-stream-songs", measure: "Most songs past 500 million streams", phrase: "has the most songs past 500 million streams" },
  { id: "most-followed-spotify", measure: "Most followers on Spotify", phrase: "has the most followers on Spotify" },
  { id: "youtube-music-audience", measure: "Biggest monthly audience on YouTube", phrase: "has the biggest monthly audience on YouTube" },
  { id: "best-selling-african-artist-eas", measure: "Best-selling", phrase: "has sold the most, by ChartMasters’ count" },
  { id: "most-reported-box-office", measure: "Biggest reported box office", phrase: "has the biggest reported box office" },
  { id: "biggest-reported-show", measure: "Biggest single show", phrase: "has the biggest reported single show" },
  { id: "most-grammy-wins", measure: "Most Grammy Awards", phrase: "has won the most Grammy Awards" },
  { id: "most-bet-wins", measure: "Most BET Awards", phrase: "has won the most BET Awards" },
  { id: "most-vma-wins", measure: "Most MTV Video Music Awards", phrase: "has won the most MTV Video Music Awards" },
  { id: "most-ama-wins", measure: "Most American Music Awards", phrase: "has won the most American Music Awards" },
  { id: "most-ema-wins", measure: "Most MTV Europe Music Awards", phrase: "has won the most MTV Europe Music Awards" },
  { id: "most-afrima-wins", measure: "Most All Africa Music Awards", phrase: "has won the most All Africa Music Awards" },
];

export interface AbMeasure {
  /** The leaderboard it links to. */
  board: string;
  measure: string;
  leader: string;
  figure: string;
  next: string | null;
}

/** The rows a measure reads: a year-by-year leaderboard's last full year. */
function measureRows(b: AbBoard): { rows: AbRow[]; year: string | null } {
  if (b.kind !== "years") return { rows: b.rows, year: null };
  const y = (b.years ?? []).find((x) => x.figures && !x.soFar);
  return { rows: y?.rows ?? [], year: y?.year ?? null };
}

function measuresOf(boards: readonly AbBoard[]) {
  const out: (AbMeasure & { phrase: string; sole: string | null })[] = [];
  for (const m of MEASURES) {
    const b = boards.find((x) => x.id === m.id);
    if (!b) continue;
    const { rows, year } = measureRows(b);
    if (!rows.length) continue;
    const firsts = rows.filter((r) => r.rank === 1);
    const nextRank = rows.find((r) => r.rank > 1)?.rank;
    const nexts = rows.filter((r) => r.rank === nextRank);
    const names = (rs: AbRow[]) => (rs.length > 3 ? `${countWord(rs.length)} artists` : andList(rs.map((r) => r.name)));
    const fill = (s: string) => s.replace("{year}", year ?? "");
    out.push({
      board: b.id,
      measure: fill(m.measure),
      leader: names(firsts),
      figure: firsts[0].figure ?? "",
      next: nexts.length ? `${names(nexts)}, ${nexts[0].figure}` : null,
      phrase: fill(m.phrase),
      sole: firsts.length === 1 ? firsts[0].name : null,
    });
  }
  return out;
}

/** The measures table in the page's order: each measure under its board's
 *  group, the groups in AB_GROUPS's order, and within a group MEASURES's. */
function inPageOrder<T extends { board: string }>(ms: readonly T[], boards: readonly AbBoard[]): T[] {
  const groupOf = new Map<string, string>(boards.map((b): [string, string] => [b.id, b.group]));
  const place = new Map<string, number>(AB_GROUPS.map((g, i): [string, number] => [g.id, i]));
  const at = (m: T) => place.get(groupOf.get(m.board) ?? "") ?? AB_GROUPS.length;
  return [...ms].sort((a, b) => at(a) - at(b));
}

/** "It depends on what you count. Asake has …, Burna Boy has …, and Wizkid
 *  has …." One line for each artist who leads a measure alone (the first
 *  such measure in MEASURES's order, not the table's: sales and box office
 *  come late there, as the closing sentence names those leaders), the artists
 *  in alphabetical order.
 *  Then, always, who has the highest reported show grosses and who is the
 *  best-selling African artist, each with the figure (Paul, 30 Dec 2026:
 *  the tour gross and the best-selling artist belong in this answer too). */
function answerOf(ms: ReturnType<typeof measuresOf>, boards: readonly AbBoard[]): string {
  const lines = new Map<string, string>();
  for (const m of ms) if (m.sole && !lines.has(m.sole)) lines.set(m.sole, `${m.sole} ${m.phrase}`);
  const parts = [...lines.entries()].sort(([a], [b]) => a.localeCompare(b, "en")).map(([, l]) => l);
  const joined = parts.length <= 2 ? parts.join(" and ") : `${parts.slice(0, -1).join(", ")}, and ${parts[parts.length - 1]}`;
  const rowsOf = (id: string) => boards.find((b) => b.id === id)?.rows ?? [];
  const closing = grossAndSalesLine(rowsOf("most-reported-box-office"), rowsOf("best-selling-african-artist-eas"), new Set(lines.keys()));
  return ["It depends on what you count.", joined && `${joined}.`, closing].filter(Boolean).join(" ");
}

/** The answer's closing sentence, from the first places of the box-office and
 *  best-selling leaderboards, in their own questions' words: "Burna Boy also
 *  has the highest reported show grosses, at $50.95 million, and is the
 *  best-selling African artist by ChartMasters’ count of equivalent album
 *  sales, at 16.14 million." "Also" only for artists the answer has named
 *  already; a tie names everyone level at the top. Null with neither board. */
export function grossAndSalesLine(
  gross: readonly Pick<AbRow, "rank" | "name" | "figure">[],
  sales: readonly Pick<AbRow, "rank" | "name" | "figure">[],
  named: ReadonlySet<string>,
): string | null {
  const g = gross.filter((r) => r.rank === 1);
  const s = sales.filter((r) => r.rank === 1);
  const also = (rows: typeof g) => (rows.every((r) => named.has(r.name)) ? " also" : "");
  const who = (rows: typeof g) => andList(rows.map((r) => r.name));
  const at = (rows: typeof g) => `at ${spelled(rows[0].figure ?? "")}${rows.length > 1 ? " each" : ""}`;
  const count = "by ChartMasters’ count of equivalent album sales";
  if (g.length === 1 && s.length === 1 && g[0].name === s[0].name)
    return `${g[0].name}${also(g)} has the highest reported show grosses, ${at(g)}, and is the best-selling African artist ${count}, ${at(s)}.`;
  const grossPart = g.length ? `${who(g)}${also(g)} ${g.length > 1 ? "share" : "has"} the highest reported show grosses, ${at(g)}` : null;
  const salesPart = s.length ? `${who(s)} ${s.length > 1 ? "are" : "is"}${also(s)} the best-selling African ${s.length > 1 ? "artists" : "artist"} ${count}, ${at(s)}` : null;
  const both = [grossPart, salesPart].filter((x): x is string => x !== null);
  return both.length ? `${both.join(", and ")}.` : null;
}

// ── Questions ───────────────────────────────────────────────────────────────

/** The year each Hot 100 No. 1 reached the top, by its line on the leaderboard. */
const HOT100_NO1_YEAR: Readonly<Record<string, number>> = {
  "“Grazing In The Grass”": 1968,
  "“One Dance” (with Drake & Kyla)": 2016,
  "“Wait for U” (with Future & Drake)": 2022,
};

/** An award leaderboard's answer, from its shown rows: "Burna Boy, Tems and
 *  Wizkid, with four BET Awards each." Then the next place, where it shows
 *  one: "Ali Farka Touré, Soweto Gospel Choir and Wouter Kellerman have three
 *  each." */
function winsAnswer(rows: readonly AbRow[], award: string): string {
  const words = (n: number) => countWord(n).toLowerCase();
  const firsts = rows.filter((r) => r.rank === 1);
  const n = Number(firsts[0].figure);
  const lead = `${andList(firsts.map((r) => r.name))}, with ${words(n)} ${award}${n === 1 ? "" : "s"}${firsts.length > 1 ? " each" : ""}.`;
  const nextRank = rows.find((r) => r.rank > 1)?.rank;
  const nexts = rows.filter((r) => r.rank === nextRank);
  if (!nexts.length) return lead;
  const m = Number(nexts[0].figure);
  return nexts.length > 1 ? `${lead} ${andList(nexts.map((r) => r.name))} have ${words(m)} each.` : `${lead} ${nexts[0].name} is next with ${words(m)}.`;
}

/** The question the page opens on; its search description starts with it too. */
const BIGGEST_QUESTION = "Who is the biggest artist in Africa?";

function questionsOf(boards: readonly AbBoard[], answer: string): { q: string; a: string }[] {
  const of = (id: string) => boards.find((b) => b.id === id);
  const lead = (id: string) => of(id)?.rows.filter((r) => r.rank === 1) ?? [];
  const out: { q: string; a: string }[] = [{ q: BIGGEST_QUESTION, a: answer }];

  // The questions follow the page's groups: sales and box office first (Paul,
  // 30 Dec 2026: "the sales and box office should come first").
  const sales = of("best-selling-african-artist-eas")?.rows ?? [];
  if (sales.length) {
    const [a1] = sales;
    const a2 = sales.find((r) => r.rank > 1);
    out.push({
      q: "Who is the best-selling African artist of all time?",
      a: `${a1.name}, by ChartMasters’ count of equivalent album sales${a2 ? `: ${a1.figure} to ${possessive(a2.name)} ${a2.figure}` : ""}.`,
    });
  }

  const gross = of("most-reported-box-office")?.rows ?? [];
  if (gross.length) {
    const [g1] = gross;
    const g2 = gross.find((r) => r.rank > 1);
    const shows = g1.line?.match(/^(\d+) reported shows?$/)?.[1];
    out.push({
      q: "Who is the highest-grossing African artist?",
      a: `${andList(gross.filter((r) => r.rank === 1).map((r) => r.name))}, with ${spelled(g1.figure ?? "")} in reported show grosses${shows ? ` from ${shows} ${shows === "1" ? "show" : "shows"}` : ""}.${g2 ? ` ${g2.name} is next with ${spelled(g2.figure ?? "")}.` : ""}`,
    });
  }

  const no1 = of("billboard-hot-100-peak")?.rows.filter((r) => r.figure === "No. 1") ?? [];
  if (no1.length) {
    const each = no1.map((r) => {
      const y = r.line ? HOT100_NO1_YEAR[r.line] : undefined;
      return `${r.name} on ${r.line ?? "a song"}${y ? ` in ${y}` : ""}`;
    });
    out.push({
      q: "Which African artists have reached No. 1 on the Billboard Hot 100?",
      a: `${no1.length === 1 ? "One" : countWord(no1.length)}: ${andList(each)}.`,
    });
  }

  /** "Tems, with 148 weeks over six songs. Wizkid is next with 137." */
  const weeksAnswer = (rows: readonly AbRow[]): string => {
    const [w1] = rows;
    const songs = w1.line?.match(/^(\d+) songs?/)?.[1];
    const w2 = rows.find((r) => r.rank > 1);
    return `${andList(rows.filter((r) => r.rank === 1).map((r) => r.name))}, with ${w1.value}${songs ? ` over ${countWord(Number(songs)).toLowerCase()} songs` : ""}.${w2 ? ` ${w2.name} is next with ${w2.figure}.` : ""}`;
  };

  const weeks = of("most-hot-100-weeks")?.rows ?? [];
  if (weeks.length) out.push({ q: "Which African artist has the most weeks on the Billboard Hot 100?", a: weeksAnswer(weeks) });

  const globalWeeks = of("most-global-200-weeks")?.rows ?? [];
  if (globalWeeks.length) out.push({ q: "Which African artist has the most weeks on the Billboard Global 200?", a: weeksAnswer(globalWeeks) });

  const g200 = lead("billboard-global-200-peak");
  if (g200.length)
    out.push({
      q: "What is the highest-charting African song on the Billboard Global 200?",
      a: g200.map((r) => `${r.line ?? "A song"}, by ${r.name}, at ${r.figure}.`).join(" "),
    });

  const every = lead("most-streamed-every-song");
  const own = lead("most-streamed-own-songs");
  if (every.length && own.length) {
    const e = every[0];
    const o = own[0];
    out.push({
      q: "Who is the most streamed African artist on Spotify?",
      a:
        e.name === o.name
          ? `${e.name}, with ${spelled(e.figure ?? "")} streams counting every song the artist is on, and ${spelled(o.figure ?? "")} counting only ChartMasters’ lead streams.`
          : `${e.name}, with ${spelled(e.figure ?? "")} streams counting every song the artist is on. Counting only ChartMasters’ lead streams, it is ${o.name}, with ${spelled(o.figure ?? "")}.`,
    });
  }

  const songs = of("most-streamed-song")?.rows ?? [];
  if (songs.length) {
    const [s1] = songs;
    const ledBy = songs.find((r) => !r.line?.startsWith("featured on "));
    const first = s1.line?.startsWith("featured on ")
      ? `${s1.name} is ${s1.line}: ${spelled(s1.figure ?? "")} streams on Spotify.`
      : `${possessive(s1.name)} ${s1.line}: ${spelled(s1.figure ?? "")} streams on Spotify.`;
    const led = ledBy && ledBy !== s1 ? ` The most streamed song led by an African artist is ${possessive(ledBy.name)} ${ledBy.line}: ${spelled(ledBy.figure ?? "")}.` : "";
    out.push({ q: "What is the most streamed song by an African artist?", a: `${first}${led}` });
  }

  const debut = lead("biggest-spotify-debut");
  if (debut.length)
    out.push({
      q: "Which African album had the biggest first week on Spotify?",
      a: `${possessive(debut[0].name)} ${debut[0].line}, with ${spelled(debut[0].figure ?? "")} streams.`,
    });

  const grammys = of("most-grammy-wins")?.rows ?? [];
  if (grammys.length) out.push({ q: "Which African artist has won the most Grammy Awards?", a: winsAnswer(grammys, "Grammy Award") });

  const bet = of("most-bet-wins")?.rows ?? [];
  if (bet.length) out.push({ q: "Which African artist has won the most BET Awards?", a: winsAnswer(bet, "BET Award") });

  out.push({
    q: "Who counts as an African artist here?",
    a: "An artist who is a national of an African country, whichever kind of music they make and wherever they live.",
  });
  return out;
}

const HOW_COUNTED = [
  "“African” goes by nationality. That is why Akon, an American artist, isn’t here.",
  "A song counts for every artist it credits, lead or featured, unless a leaderboard says otherwise.",
  "An award counts for every artist the show credits with the win, shared and featured credits included; nominations don’t count.",
  "A box-office total adds up only the shows whose gross was reported.",
  "Artists with the same figure share a place.",
  "Every figure is read at its source, and the date is under it.",
] as const;

// ── The feed ────────────────────────────────────────────────────────────────

export function africasBiggestFeed() {
  const boards = africasBiggestBoards();
  const measures = measuresOf(boards);
  const answer = answerOf(measures, boards);
  const names = new Set(boards.flatMap((b) => [...b.rows, ...(b.years ?? []).flatMap((y) => y.rows)]).map((r) => r.name));
  const reads = boards.map((b) => b.date).filter((d): d is AbDate => d?.label === "Read" && d.iso.length === 10);
  const lastRead = reads.reduce((a, d) => (d.iso > a.iso ? d : a));
  const n = boards.length;
  // The page's own words (its intro, its title and description in search, and
  // its share card's line) name what it ranks, in the page's order: album
  // sales and box office first, then Billboard and the UK chart, Spotify,
  // YouTube and Apple Music, and the award shows. Paul, 30 Dec 2026, when box
  // office and the UK chart, Grammy and BET boards had gone live under words
  // that named only Billboard, Spotify, YouTube and Apple Music: "The
  // description here and seo has to match all new additions like gross, eas
  // etc"; and that day, "the sales and box office should come first".
  // tests/africasBiggestWords.test.ts fails when a group goes unnamed, or a
  // name has no leaderboard behind it; tests/africasBiggestOrder.test.ts when
  // sales and box office stop leading.
  return {
    dataAsOf: lastRead.iso,
    data: {
      seo: {
        title: "Africa’s Biggest Artists: Sales, Box Office, Streams, Awards",
        description: `${BIGGEST_QUESTION} ${n} leaderboards: album sales, box office, Billboard, UK charts, Spotify, YouTube, Grammys, BET Awards and more.`,
      },
      eyebrow: "All of Africa",
      title: "Africa’s Biggest",
      lead: "Who leads Africa in album sales and at the box office, on Billboard, the UK charts, Spotify, YouTube and Apple Music, and at the Grammys, the BET Awards and more. Every leaderboard says what it counts, where it was read and when.",
      figures: { leaderboards: n, artists: names.size, lastRead },
      answer: { question: BIGGEST_QUESTION, text: answer },
      measures: inPageOrder(measures, boards).map(({ board, measure, leader, figure, next }) => ({ board, measure, leader, figure, next })),
      groups: AB_GROUPS.map((g) => ({ id: g.id, name: g.name, boards: boards.filter((b) => b.group === g.id) })).filter((g) => g.boards.length > 0),
      questions: questionsOf(boards, answer),
      howCounted: [...HOW_COUNTED],
      strip: { heading: "Beyond Afrobeats", line: `${n} leaderboards for the whole of Africa.`, button: "Africa’s biggest" },
      share: { line: `${n} leaderboards: sales, box office, charts, streams, awards` },
    },
  };
}

export type AfricasBiggestData = ReturnType<typeof africasBiggestFeed>["data"];
