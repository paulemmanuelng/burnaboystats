import { spotifyFollowersRead, followersCompact, SPOTIFY_FOLLOWERS_READ_ON, spotifyGlobalRank } from "./spotify";
import { monthlyListenersSeries } from "./trends";
import {
  hot100Top,
  hot100Standings,
  hot100PeakStandings,
  HOT100_TOP,
  HOT100_COUNTRIES,
  HOT100_METHOD,
  HOT100_SOURCE,
  HOT100_CHART_DATE,
  HOT100_CHART_DATE_LONG,
  HOT100_PUBLISHED_ON_LONG,
  HOT100_READ_ON,
  HOT100_READ_ON_LONG,
  hot100StillChartingLine,
  coCreditsOf,
  peakReachedOn,
  shortTitle,
} from "./hot100Weeks";
import { count, plural, cardinalWord } from "../lib/plural";
import { standings500, songLine500, readingsUsed500, AS_OF_500M, BOARD_AS_OF_500M_LONG, NOTE_500M, SOURCE_500M, tierGroups500, ORDER_500M, NEXT_500M, type NextBlock500 } from "./african500m";
import type { P2Source, P2Spec } from "../lib/provenance";

// His peak Spotify monthly listeners, in one place. The note under the
// leaderboard used to spell the milestone out ("past 56 million") while the
// value beside it had already climbed past it — so the threshold is derived
// from this string rather than written twice.
//
// This constant is also the stats bot's write target for `spotify-peak-listeners`,
// which anchors on the NAME below rather than on the leaderboard's id — see
// scripts/watched-metrics.json. An id-anchored find/replace matched the first
// literal after the board's id, and because this cell holds a constant rather
// than a literal, that was the next artist's value instead of his.
export const BURNA_PEAK_LISTENERS = "60.13M";

/**
 * The day that peak was set — DERIVED, never typed.
 *
 * The board used to call the figure "still climbing" and its source line said
 * it was "his current peak and still rising". Neither was true: the peak is
 * monotonic by construction (`kind: "peak"` in watched-metrics.json, so it can
 * only ever move up), it had not moved for 25 days when this was found, and
 * Spotify's own artist page read 52,813,789 on 4 Sep 2026 — 7.3 million BELOW
 * the published peak. A peak that has stopped moving is still a peak; calling
 * it a climb turns an all-time high into a claim about right now.
 *
 * The bot appends a dated point to `monthlyListenersSeries` on every new high
 * (the `trendSeries` block of the same metric), so the newest point in that
 * series IS the day the peak was set. Reading it from there means the date
 * moves itself the next time the peak does, and cannot drift from the figure
 * beside it the way a hand-typed date would.
 */
const peakPoint = monthlyListenersSeries.reduce((best, p) =>
  p.value > best.value || (p.value === best.value && p.date > best.date) ? p : best
);
export const BURNA_PEAK_LISTENERS_SET_ON = peakPoint.date;

const monthYear = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });
/** "August 2026": a month on file, the way the boards' source lines write it. */
const monthLong = (ym: string) =>
  new Date(`${ym}-15T12:00:00Z`).toLocaleDateString("en-GB", { month: "long", year: "numeric", timeZone: "UTC" });

/**
 * "10 August 2026" — one spelling of that day, for every mention of it.
 *
 * The leaderboard note lower down /records/africas-biggest already dated the
 * peak; the hero at the top of the SAME page did not, and said the opposite.
 * Both read this now, so the page cannot print two different accounts of one
 * figure again.
 */
export const BURNA_PEAK_LISTENERS_SET_ON_LONG = monthYear(BURNA_PEAK_LISTENERS_SET_ON);

/**
 * The rise the hero on /records/africas-biggest draws, WITH the two readings it
 * is measured between.
 *
 * That hero printed "▲ +26.9% this month". The percentage was real; the label
 * was not. It is measured 1 Jul → 10 Aug — a 40-day window that had closed 25
 * days before the page was being read — and "this month" was a hardcoded string
 * that knew nothing about either endpoint, so it would have gone on saying
 * "this month" however old the window got. Beside it the prose read "Climbing
 * fast on the “Dai Dai” World Cup run" while the peak had not moved since 10
 * August and Spotify's own artist page read 52,813,789 on 4 Sep 2026 — 7.3
 * million BELOW the figure the hero was calling a climb.
 *
 * So the window travels with the number: both endpoints are real logged points
 * and the label is formatted from them, which means the next time the bot
 * appends a new high the label moves with it. There is no sentence left that can
 * go stale on its own.
 *
 * `to` is the PEAK point, not simply the newest one. The figure beside it is the
 * peak, so a percentage measured to some later, lower reading would not be the
 * change the displayed number represents. They are the same point today; they
 * stop being the same point the moment monthly listeners fall and the series
 * keeps logging.
 */
export const BURNA_PEAK_LISTENERS_RISE = {
  from: monthlyListenersSeries[0],
  to: peakPoint,
  pct:
    ((peakPoint.value - monthlyListenersSeries[0].value) / monthlyListenersSeries[0].value) * 100,
};

/** His monthly audience on YouTube (YouTube for Artists), at its peak.
 *  Exported because four files quoted this figure by hand — it sat at 840M in
 *  eight places while the platform itself showed 844M. One home, imported
 *  everywhere, and one name: "YouTube", as the board's source says. */
export const BURNA_YT_AUDIENCE = "929M";
export const BURNA_YT_AUDIENCE_WORDS = "929 million";
/** The day the peak was set — TYPED, because no trendSeries tracks the YouTube
 *  Music audience the way peakPoint tracks Spotify listeners. Bump it in the
 *  same edit as BURNA_YT_AUDIENCE, never one without the other; the feed entry
 *  of 12 Aug 2026 is where the 929M was read. */
export const BURNA_YT_AUDIENCE_SET_ON = "2026-08-12";
export const BURNA_YT_AUDIENCE_SET_ON_LONG = monthYear(BURNA_YT_AUDIENCE_SET_ON);
/** The month the peak was set, the way a board's note writes it ("August 2026"). */
export const BURNA_YT_AUDIENCE_SET_IN = monthLong(BURNA_YT_AUDIENCE_SET_ON.slice(0, 7));
/** Who reported the peak, from YouTube Music's own count: HypeTribe on 12 Aug
 *  2026 and tooXclusive on 13 Aug 2026, both re-read 27 Dec 2026. Chart-tracking
 *  accounts carried it too; a note names the press.
 *  docs/sourcing/BOARD-READINGS-2026-12-27.md. */
export const BURNA_YT_AUDIENCE_REPORTED_BY = "HypeTribe and tooXclusive";

/** His career Billboard Hot 100 entries — the record for any African artist.
 *
 *  Exported for the same reason as the YouTube figure above: this one number
 *  was published in eight places across five files, in three spellings ("9",
 *  "nine", "Nine"), with nothing holding them together. The next entry would
 *  have had to be found and changed eight times by hand, and the miss would
 *  have shown as two answers to one question on pages that link to each other.
 *
 *  It is a hand-maintained figure, NOT derived from data/charts.ts, and must
 *  stay that way: that file is a per-release table of peak positions for the
 *  releases this site tracks, and it carries three US singles entries. The 9
 *  is Billboard's career total for him, features and older entries included.
 *  Deriving it from the peak table would publish 3. Update it here when
 *  Billboard adds an entry; tests/hotHundredEntryHomes.test.ts holds every
 *  published mention to this constant. */
export const BURNA_HOT_100_ENTRIES = 9;
/** The day the Billboard chart histories behind the entries were last read
 *  (data/hot100Weeks.ts HOT100_READ_ON), for /records/by-the-numbers' date
 *  line (fix 23). Passed on from here so that page needs no import of the
 *  weeks board's module, which has one home (tests/hot100Weeks.test.tsx). */
export const BURNA_HOT_100_ENTRIES_READ_ON = HOT100_READ_ON;
/** Capitalised, like `numberWord` — call `.toLowerCase()` mid-sentence. */
export const BURNA_HOT_100_ENTRIES_WORD = "Nine";

// "Africa's Biggest" — leaderboard-style stat boxes comparing African artists.
// Two box layouts:
//   • "year" — a ranked Top-5 per year (e.g. most-streamed artist by year).
//     Mostly rankings only; a year may carry stream totals where they're
//     reliably sourced (e.g. 2025).
//   • "list" — a single ranked list, optionally with a value per entry
//     (e.g. peak monthly listeners, which ARE visible on Spotify).

export interface RankEntry {
  name: string;
  sub?: string; // optional secondary label, e.g. an album title ("list" boxes)
  value?: string; // e.g. "46.58M" (only used in "list" boxes)
  /** Shares the rank of the entry above it — "Despacito" at 97 days beside
   *  "Shape of You" at 97. Both renderers and the badge read rankOf(). */
  tie?: true;
  /** The artist's own page on the site, when there is one: both layouts link
   *  the name. Set only where the board knows it (the 500M board). */
  href?: string;
  /** The artist's flag, printed beside the name on both layouts (the 500M
   *  board, fix 98): the detail line under it then holds the songs only. */
  flag?: string;
}

/** Competition ranking: a run of ties takes the rank of its first member. */
export function rankOf(entries: RankEntry[], i: number): number {
  let j = i;
  while (j > 0 && entries[j].tie) j--;
  return j + 1;
}

/** The rank shares its number with another entry: "=2" on a board that marks
 *  joint ranks (fix 100), on every tied row, the first included. */
export function isJointRank(entries: RankEntry[], i: number): boolean {
  return Boolean(entries[i]?.tie || entries[i + 1]?.tie);
}

export interface RankRow {
  label?: string; // usually a year ("year" layout)
  entries: RankEntry[];
  inProgress?: boolean;
  /** ISO date the row's live figures are read at — the source's own stamp,
   *  written by the stats bot beside the values it belongs to. */
  asOf?: string;
  note?: string;
}

/** Who a board ranks (design review 8 Oct 2026, fix 22): African artists,
 *  Nigerian artists only (the source publishes no African cut), or every
 *  artist worldwide. */
export const BOARD_SCOPES = ["AFRICA", "NIGERIA", "WORLD"] as const;
export type BoardScope = (typeof BOARD_SCOPES)[number];

export interface LeaderboardBox {
  id: string;
  title: string;
  meta: string; // metric + source descriptor
  /** Printed as the tag above the title on both layouts (J1-8), so a national
   *  or a world board is never read as the pan-African comparison the rest of
   *  the page makes. */
  scope: BoardScope;
  /** The board's P2 (J1-9; fixes 12 and 22): one or two short source names,
   *  each with its date and the date's kind, built from named constants and
   *  never typed. "Method ▾" opens `source`, word for word. */
  sources: P2Spec["sources"];
  layout: "year" | "list";
  rows?: RankRow[]; // for layout "year"
  entries?: RankEntry[]; // for layout "list"
  note?: string; // box-level highlight / record callout
  source: string;
  /** Desktop only: the box takes the whole row of its two-column grid (>= 1240px)
   *  instead of one cell. For a board far taller than any it could sit beside —
   *  the 500M board's fourteen rows of song lines stood 1,234px tall next to a
   *  followers board of ~490px, leaving a 745px empty cell (review of 7 Oct
   *  2026). A wide box must start a row; tests/liveDebug1001.test.tsx places
   *  every grid the way the browser does and fails on a hole. No board uses it
   *  since 8 Oct 2026: cut to the artists with two or more songs, the 500M
   *  board stood 763px in one cell beside the followers board's 569px at 1440,
   *  and the streaming grid 678px shorter than with the board across the row.
   *  Re-measured 14 Oct 2026 with J5-3's tier heads, order line and Next
   *  block (and Job 1's P2): 983px beside 629px at 1440, 1,001px at 1240 — a
   *  354/372px hole, under the 745px of 7 Oct, so it stays in one cell. */
  wide?: true;
  /** Tier heads (J5-3): a head row before the entry at `from`, both layouts. */
  groups?: { from: number; label: string }[];
  /** The stated in-tier order, under the meta line (fix 98). */
  order?: string;
  /** A rank shared by more than one row prints "=n" on every tied row (fix
   *  100); a lone rank prints as it always has. */
  jointMarks?: true;
  /** "Next to cross" (fix 99), between the rows and the note: the label, the
   *  side figure, the sentence and the bar's fill (a share of the line), or
   *  the empty sentence alone. */
  next?: NextBlock500;
}

// Name highlighted across every box (the site's subject).
export const HIGHLIGHT = "Burna Boy";

/** An act's Hot 100 entries — one per song its credit line names — off the
 *  Billboard rows the weeks board is built from (data/hot100Weeks.ts). The
 *  entries board typed these and stamped them "As of July 2026" beside a
 *  30 Sep 2026 read that confirms every one (5 Oct 2026, crossSite-13). */
const hot100SongsOf = (name: string): number => {
  const s = hot100Standings.find((x) => x.name === name);
  if (!s) throw new Error(`${name} has no Hot 100 rows in data/hot100Weeks.ts`);
  return s.songs;
};

/** The one figure a shared row prints for acts tied on Hot 100 entries. The
 *  entries board's "Tyla & Hugh Masekela · tied" row and its note's "tied on
 *  N" read one count for two acts, so this throws at load the day their
 *  counts part, rather than print a tie that no longer holds. */
export const tiedHot100Count = (...names: string[]): number => {
  const counts = names.map(hot100SongsOf);
  if (counts.some((n) => n !== counts[0]))
    throw new Error(
      `Hot 100 entries: ${names.map((n, i) => `${n} ${counts[i]}`).join(", ")} are no longer tied — give each act its own row`,
    );
  return counts[0];
};
const TYLA_MASEKELA_HOT100 = tiedHot100Count("Tyla", "Hugh Masekela");

/**
 * The rows of "Most weeks on the Billboard Hot 100". Every figure is computed
 * in data/hot100Weeks.ts from Billboard's own rows, one per credited song; this
 * only formats them the way the page's other boards read — flag and detail
 * under the name, the figure on the right. A tie shares its rank.
 */
const hot100WeeksEntries: RankEntry[] = hot100Top.map((s, i) => ({
  name: s.name,
  sub: `${HOT100_COUNTRIES[s.country].flag} ${count(s.songs, "song", "songs")} · best No. ${s.bestPeak}`,
  value: `${s.weeks} weeks`,
  ...(i > 0 && s.rank === hot100Top[i - 1].rank ? { tie: true as const } : {}),
}));

/**
 * The rows of "Most 500M-stream songs on Spotify" — every one read off
 * data/african500m.ts, which counts them from the stats bot's kworb snapshot.
 * The flag beside the name, then each qualifying song with its streams
 * ("featured on" marks a featured credit) on the detail line; the count on
 * the right. A tie shares its rank.
 */
const fiveHundredEntries: RankEntry[] = standings500.map((r, i) => ({
  name: r.name,
  flag: r.flag,
  sub: r.songs.map(songLine500).join(" · "),
  value: `${r.count}`,
  ...(i > 0 && r.rank === standings500[i - 1].rank ? { tie: true as const } : {}),
  ...(r.href ? { href: r.href } : {}),
}));

/**
 * The followers board, written from one day's reading (app/data/spotify.ts).
 *
 * Its note and source line used to be typed beside five typed values, and the
 * next re-read had to find and change every copy by hand — the note's "next"
 * pair and the source line's order both went stale that way (Ruger, Seyi Vibez
 * and Kizz Daniel, each past six million on the 27 Sep read, were not in a line
 * that had Fireboy DML, on 5.7 million, following Ayra Starr). Now the rows, the
 * gaps and the counts are all read off the list, so a re-read is one edit.
 */
const withCommas = (n: number) => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
const andList = (xs: string[]) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs[xs.length - 1]}`;
/** A gap between two follower counts, the way the note says it. */
const followerGap = (n: number) =>
  n >= 1e6 ? `${(n / 1e6).toFixed(2)} million` : `about ${withCommas(Math.round(n / 1000) * 1000)}`;

const followers = [...spotifyFollowersRead].sort((a, b) => b.followers - a.followers);
const followersTop = followers.slice(0, 5);
const followersNote = (() => {
  const [f1, f2, f3, f4, f5, f6, f7] = followers;
  return (
    `${f1.name} is the most-followed African artist on Spotify — ${followerGap(f1.followers - f2.followers)} clear of ${f2.name} in second. ` +
    `${f3.name} and ${f4.name} sit ${followerGap(f3.followers - f4.followers)} apart for third, ` +
    `and ${f5.name} is past ${cardinalWord(Math.floor(f5.followers / 1e6))} million too; ` +
    `${f6.name} (${followersCompact(f6.followers)}) and ${f7.name} (${followersCompact(f7.followers)}) are next.`
  );
})();
const followersSource = (() => {
  const counted = (xs: typeof followers) => xs.map((r) => `${r.name} ${withCommas(r.followers)}`);
  const rest = followers.slice(7);
  const over = rest.filter((r) => r.followers >= 2e6);
  const under = rest.filter((r) => r.followers < 2e6).map((r) => r.name);
  return (
    `Spotify follower counts, read directly from each artist's own Spotify page (the About panel prints the exact count) rather than a tracker, all on ${monthYear(SPOTIFY_FOLLOWERS_READ_ON)} — ` +
    `${counted(followersTop).join(", ")} (then ${andList(counted(followers.slice(5, 7)))}; ` +
    `${andList(counted(over))} follow, and ${andList(under)} are under 2 million). ` +
    // The previous reading, typed: it is a fixed, dated fact about the past.
    "The 27 September reading had the five at 17,954,252 / 12,891,692 / 12,053,961 / 11,970,673 / 10,832,377."
  );
})();

/**
 * The rows of "Highest Billboard Hot 100 peak", read off the same Billboard
 * rows as the weeks board (data/hot100Weeks.ts), so the two cannot disagree.
 *
 * They were typed until 30 Sep 2026, and wrong by omission. They left out Hugh
 * Masekela, who topped the chart as the lead act in 1968 (the entries board on
 * this same page said so), and Miriam Makeba, whose "Pata Pata" peaked above
 * his best, so Burna Boy's row printed fifth when he is seventh; and Tems' No. 1
 * carried no tie mark, so she printed second. The "biggest artist in Africa"
 * answer, read off this board, then called Wizkid and Tems the joint holders.
 *
 * The top five, ties included, then every act down to his row when he sits
 * below it: a row with a gap above it would print a rank he does not hold.
 */
const hot100PeakRows = (() => {
  const his = hot100PeakStandings.findIndex((s) => s.name === HIGHLIGHT);
  return hot100PeakStandings.filter((s, i) => s.rank <= HOT100_TOP || i <= his);
})();
/** "Drake & Kyla", "A, B & C" — how the page's subs join a credit. */
const ampList = (xs: string[]) =>
  xs.length <= 1 ? xs.join("") : `${xs.slice(0, -1).join(", ")} & ${xs[xs.length - 1]}`;
const hot100PeakEntries: RankEntry[] = hot100PeakRows.map((s, i) => {
  const others = coCreditsOf(s.song, s.name);
  return {
    name: s.name,
    sub: `${HOT100_COUNTRIES[s.country].flag} “${shortTitle(s.song.title)}”${others.length ? ` (with ${ampList(others)})` : ""}`,
    value: `No. ${s.peak}`,
    ...(i > 0 && s.peak === hot100PeakRows[i - 1].peak ? { tie: true as const } : {}),
  };
});
const hot100PeakNote = (() => {
  const no1s = hot100PeakStandings.filter((s) => s.peak === 1);
  const him = hot100PeakStandings.find((s) => s.name === HIGHLIGHT);
  const [first] = no1s;
  const firstHit = first
    ? `“${shortTitle(first.song.title)}” in ${peakReachedOn(first.song).slice(0, 4)}`
    : "";
  const no1Line = !first
    ? ""
    : no1s.length === 1
      ? `${first.name} is the only African act to reach No. 1, with ${firstHit}. `
      : `${andList(no1s.map((s) => s.name))} have all reached No. 1, ${first.name} first, with ${firstHit}. `;
  const hisLine = him
    ? `${HIGHLIGHT}'s best is “${shortTitle(him.song.title)}” at No. ${him.peak} (his real Hot 100 record is entries, where he leads all African acts with ${BURNA_HOT_100_ENTRIES_WORD.toLowerCase()}).`
    : "";
  return `The highest any African artist has charted on the Billboard Hot 100, counting lead and featured credits. ${no1Line}${hisLine}`.trim();
})();
const hot100PeakSource = (() => {
  const extended = hot100PeakRows.some((s) => s.rank > HOT100_TOP);
  return (
    `Best Billboard Hot 100 peak, lead or featured credit, from the same rows the weeks board is summed from: ` +
    `each act's Hot 100 chart history on billboard.com, read ${HOT100_READ_ON_LONG}, as of the chart dated ${HOT100_CHART_DATE_LONG} (published ${HOT100_PUBLISHED_ON_LONG}). ` +
    `African artists by nationality. Acts on the same peak share a rank and are listed in the order they reached it.` +
    (extended
      ? ` The top ${cardinalWord(HOT100_TOP)}, then every act down to ${HIGHLIGHT}'s row, so his row prints the rank he holds.`
      : "")
  );
})();

/**
 * ChartMasters' Best-Selling Artists of All-Time board
 * (chartmasters.org/best-selling-artists-of-all-time/, "daily update"): ONE
 * dated reading. The best-selling board's rows, the lead its note states and
 * its source line are all read from this constant, so a re-read is one edit
 * here. Until 8 Oct 2026 the reading was typed four times over: rounded values
 * in the rows, the lead ("some 339,000") and the board size in the note, and
 * the exact figures and ranks in the source line.
 *
 * `african` is every artist from an African country on the board, by
 * nationality, in board order; the board shows the first `shown`. `eas` is the
 * Total EAS column as printed (to the thousand), `rank` the g# column, and
 * `stamped` the date printed under the artist's streams (MM/DD/YY on the
 * page). `streamingOnly`: every sales column (studio albums, other LPs,
 * physical and digital singles) reads 0 and Total EAS equals the streams figure
 * to the digit, so ChartMasters has no CSPC sales study for the artist. Names
 * are the site's spellings; the board prints "WizKid" (and printed "DaVido"
 * while he was on it, 8 Oct 2026).
 *
 * Re-read the whole board on one day, never one row. How it was read, and the
 * readings before this one, are in the comment on the board below.
 */
interface EasRow {
  name: string;
  country: string;
  flag: string;
  eas: number;
  rank: number;
  stamped: string;
  streamingOnly: boolean;
}
export const EAS_READING = {
  /** Re-read 23 Dec 2026 (Paul: "also update eas from chartmaster"); docs/sourcing/eas-board-2026-12-23.md. */
  readOn: "2026-12-23",
  boardSize: 738,
  /** Paul, 12 Dec 2026: "also update eas units top 5". */
  shown: 5,
  african: [
    { name: "Burna Boy", country: "Nigeria", flag: "🇳🇬", eas: 16_142_000, rank: 527, stamped: "2026-12-21", streamingOnly: true },
    { name: "Wizkid", country: "Nigeria", flag: "🇳🇬", eas: 15_654_000, rank: 537, stamped: "2026-12-21", streamingOnly: true },
    { name: "Asake", country: "Nigeria", flag: "🇳🇬", eas: 11_516_000, rank: 660, stamped: "2026-12-21", streamingOnly: true },
    { name: "Tems", country: "Nigeria", flag: "🇳🇬", eas: 11_450_000, rank: 663, stamped: "2026-12-21", streamingOnly: true },
    { name: "Rema", country: "Nigeria", flag: "🇳🇬", eas: 10_463_000, rank: 713, stamped: "2026-12-21", streamingOnly: true },
  ] as EasRow[],
  /** On the board above Burna Boy, and American: ChartMasters tags him United States. */
  akon: { rank: 502, eas: 17_409_000 },
  /** Tagged Afrobeats by the board, and Colombian. */
  afrobeatsTagged: { name: "Beéle", country: "Colombia", eas: 11_528_000 },
};

/**
 * The day the best-selling board's top two are counted to: the date
 * ChartMasters stamps the leader's streams with. The board's source line prints
 * it, and so does the "best-selling African artist" answer on
 * /records/africas-biggest, which says both artists' streams are counted to it,
 * so the top two must be a same-date pair (tests/easBoard1008.test.tsx holds
 * that). Read from the reading, never typed beside it.
 */
export const EAS_STREAMS_COUNTED_TO = EAS_READING.african[0].stamped;

/**
 * Spotify streams as a LEAD artist, African artists by nationality: the measure
 * the "most-streamed African artist on Spotify" answer leads with (Paul, 30 Sep
 * 2026). Read 23 Dec 2026 from each artist's ChartMasters page
 * (chartmasters.org/artist/<slug>/, "Spotify statistics": Lead streams and
 * Feat streams), as the page prints them, from Paul's screenshots of the pages,
 * as the pages now answer automated requests with a Cloudflare check. Seether
 * (South Africa) and Soolking (Algeria), above CKay on kworb's artist totals and
 * on neither board before, were first read at 00:10 UK on 24 Dec. Since 4 Nov
 * ChartMasters has moved songs from its feat column to its lead column, some of
 * them features on other artists' records (by the 20 Nov note's arithmetic,
 * Tems' lead holds Future's "Wait for U"). Paul ruled on 24 Dec 2026 to print
 * the lead column as ChartMasters prints it ("use chartmasters lead figures as
 * they are now"), which ended the hold on the 20 Nov re-read, so the boards and
 * the answer say "as ChartMasters counts lead streams", not "own songs only".
 * Seether's page prints no feat figure ("NA"), and kworb files every one of the
 * band's streams as lead. Fireboy DML, the nearest name below CKay, read 2.8b
 * and 100.0m. Table: docs/sourcing/spotify-lead-streams-2026-12-23.md (earlier
 * reads in the same folder: 2026-11-20, held; 2026-11-04; 2026-10-21;
 * 2026-09-30). Re-read the whole list in one sitting; never one row.
 */
export const SPOTIFY_LEAD_STREAMS_READ_ON = "2026-12-23";
export const SPOTIFY_LEAD_STREAMS_READ_ON_LONG = new Date(`${SPOTIFY_LEAD_STREAMS_READ_ON}T00:00:00Z`).toLocaleDateString("en-GB", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});
export interface LeadStreamsReading {
  name: string;
  /** Streams as lead, at the precision ChartMasters prints. */
  lead: number;
  /** Streams as a featured artist, likewise. */
  feat: number;
  /** The artist's flag, where no other board on the page flags the name. */
  flag?: string;
}
export const spotifyLeadStreams: LeadStreamsReading[] = [
  { name: "Burna Boy", lead: 10.1e9, feat: 1.6e9 },
  { name: "Rema", lead: 6.8e9, feat: 346.2e6 },
  { name: "Tems", lead: 6.4e9, feat: 304.8e6 },
  { name: "Wizkid", lead: 5.9e9, feat: 6.5e9 },
  { name: "Tyla", lead: 5.0e9, feat: 90.8e6 },
  { name: "Asake", lead: 4.7e9, feat: 204.6e6 },
  { name: "Ayra Starr", lead: 4.3e9, feat: 220.5e6 },
  { name: "Davido", lead: 3.8e9, feat: 608.3e6 },
  { name: "Seether", lead: 3.7e9, feat: 0 },
  { name: "Omah Lay", lead: 3.6e9, feat: 375.8e6 },
  { name: "Soolking", lead: 3.3e9, feat: 573.5e6, flag: "🇩🇿" },
  { name: "CKay", lead: 3.2e9, feat: 20.4e6 },
];
/** "8.0B" / "407.7M", the precision the source prints. */
export const streamsShort = (n: number) => (n >= 1e9 ? `${(n / 1e9).toFixed(1)}B` : `${(n / 1e6).toFixed(1)}M`);
/** "28 September" — how the source line has always written the stamp. */
const dayMonth = (iso: string) =>
  new Date(`${iso}T12:00:00Z`).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    timeZone: "UTC",
  });

// ── The best-selling board, read off EAS_READING ─────────────────────────────
const easShown = EAS_READING.african.slice(0, EAS_READING.shown);
const easBelow = EAS_READING.african.slice(EAS_READING.shown);
/** "15.41M": the rows' precision, rounded half up on whole thousands. */
const easShort = (n: number) => {
  const k = Math.round(n / 10_000);
  return `${Math.floor(k / 100)}.${String(k % 100).padStart(2, "0")}M`;
};
const daysBetween = (from: string, to: string) =>
  Math.round((Date.parse(`${to}T00:00:00Z`) - Date.parse(`${from}T00:00:00Z`)) / 86_400_000);
const easEntries: RankEntry[] = easShown.map((r) => ({ name: r.name, sub: `${r.flag} ${r.country}`, value: easShort(r.eas) }));
const easNote = (() => {
  const [first, second, third] = easShown;
  const countries = [...new Set(EAS_READING.african.map((r) => r.country))];
  const { afrobeatsTagged: tagged } = EAS_READING;
  const scope = easBelow.length
    ? `${cardinalWord(EAS_READING.african.length)} artists from African countries are on it, ` +
      (countries.length === 1 ? `all of them from ${countries[0]}` : `from ${andList(countries)}`) +
      `, with ${andList(easBelow.map((r) => r.name))} below these ${cardinalWord(easShown.length)}`
    : `these ${cardinalWord(easShown.length)} are the only artists from any African country on it`;
  return (
    // "about 30,000" is the July reading (14.46M to 14.43M, the board's values
    // before 4f23462e), a fixed fact about the past.
    `${first.name} is the best-selling African artist of all time, and his lead over ${second.name}, ` +
    `now past ${Math.floor(second.eas / 1e6)} million equivalent album sales himself, has stretched from about 30,000 ` +
    `to some ${withCommas(first.eas - second.eas)} across the “Dai Dai” run. ` +
    `${third.name} is the third African artist on ChartMasters' ${withCommas(EAS_READING.boardSize)}-name board. ` +
    `Read the scope with the figure: ${scope} (the board also tags ${tagged.country}'s ${tagged.name}, ${easShort(tagged.eas)}, as Afrobeats).`
  );
})();
const easSource = (() => {
  const row = (r: EasRow) => `${r.name} ${withCommas(r.eas)} (rank ${r.rank})`;
  const [first, second] = easShown;
  const pair =
    first.stamped === second.stamped
      ? `${first.name}'s and ${second.name}'s streams are both stamped ${dayMonth(first.stamped)}, a same-date pair`
      : `${first.name}'s streams are stamped ${dayMonth(first.stamped)} and ${second.name}'s ${dayMonth(second.stamped)}, not a same-date pair`;
  const behind = easShown
    .slice(2)
    .filter((r) => r.stamped < first.stamped)
    .map(
      (r) =>
        `${r.name}'s are stamped ${dayMonth(r.stamped)}, so his figure trails his real total by some ` +
        `${daysBetween(r.stamped, first.stamped)} days of streams`,
    );
  const all = EAS_READING.african;
  const noStudy = all.filter((r) => r.streamingOnly);
  const cspc =
    noStudy.length === all.length
      ? `ChartMasters has not completed a CSPC sales study for any of the ${cardinalWord(all.length)}, so all ` +
        `${cardinalWord(all.length)} totals are streaming-only estimates that would understate a full sales count.`
      : `ChartMasters has not completed a CSPC sales study for ${andList(noStudy.map((r) => r.name))}, so their totals ` +
        `are streaming-only estimates that would understate a full sales count.`;
  const { akon } = EAS_READING;
  return (
    `Total equivalent album sales (EAS) on ChartMasters' daily Best-Selling Artists of All-Time board, ` +
    `all ${withCommas(EAS_READING.boardSize)} rows read ${monthYear(EAS_READING.readOn)}: ${easShown.map(row).join(", ")}. ` +
    (easBelow.length ? `The board's other African artists: ${andList(easBelow.map(row))}. ` : "") +
    `${[pair, ...behind].join("; ")}. ${cspc} ` +
    `Artists are counted by nationality: Akon (rank ${akon.rank}, ${withCommas(akon.eas)}) is on the board, but he is ` +
    `an American artist, as ChartMasters also lists him, so he is not in this comparison.`
  );
})();

/**
 * Spotify's Daily Top Artists: Global chart (the top 200 artists of
 * each day, charts.spotify.com/charts/view/artist-global-daily/<date>): ONE
 * dated reading, approved for the page on 7 Oct 2026. The board, its note and
 * its source print nothing typed: every figure is read from this constant, so
 * a re-read is one edit here.
 *
 * What the number counts: TOTAL days on the chart since Spotify's archive of it
 * begins (21 Oct 2021). It is the chart's own `appearancesOnChart` field on the
 * artist's latest appearance, which already includes every earlier day. It is
 * NOT a continuous run. `streak` is the run, and is printed separately. (Two
 * August feed entries called the total "the longest run"; the guard in
 * tests/spotifyTopArtistsDays.test.ts holds the board to the right word.)
 *
 * How the field was read, 7 Oct 2026, from the chart page's own JSON (no
 * screenshots): 552 of the 1,812 chart dates. One date a week from the chart
 * dated 6 Oct 2026 back to the archive's start, a second weekly set three days
 * off the first, and every day after each artist's last sighting to fix their
 * exact last day, so no unread stretch is longer than three days. What that
 * cannot rule out: a return of three days or fewer that fell wholly between
 * dates read after an artist's last sighting. Rema would need 75 such days to
 * pass Burna Boy, so the top is not in doubt; the small totals (Wizkid, Davido,
 * Seyi Vibez, Omah Lay) could be a few days short. Fireboy DML and Black Sherif
 * were on no date read, so neither has a run longer than three days there.
 * CKay's first date is the archive's first day, so his total counts from it.
 *
 * Carried to the chart dated 2 Nov 2026 on 4 Nov 2026, in the desktop app's
 * browser pane: every chart from 7 Oct to 2 Nov read (27 dates; 579 of the
 * 1,839 now), the table's own rows. Burna Boy is on all 27 (Streak 140 on the
 * 7 Oct chart to 166 on 2 Nov), and his expanded row on the 2 Nov chart reads
 * "First entry date Jul 8, 2022 · First entry position 40 · Total days on
 * chart 429" (402 + 27), No. 179, Peak 40. No other African artist by
 * nationality is on any of the 27 charts, so the field's rows stand as read.
 * docs/sourcing/BOARD-READINGS-2026-11-04.md.
 *
 * Carried to the chart dated 23 Dec 2026 on 27 Dec 2026, in the same pane:
 * every chart from 3 Nov to 25 Dec read (53 dates; 630 of the 1,890 to
 * 23 Dec), the table's own rows, one page every ten seconds (a faster pace
 * draws a 429). Burna Boy is on 44 of the 51 to 23 Dec: off on 18 and 19 Nov,
 * 8 to 10 Dec, 20 Dec and 22 Dec, so the 2 Nov run ended at 181 days on
 * 17 Nov, and he was back on 23 Dec at No. 200, a re-entry. His expanded row
 * reads "Total days on chart" 446 on 21 Nov, 470 on 18 Dec and 473 on 23 Dec,
 * 429 plus the 44. Rema was on 20 Nov (No. 121) and 21 Nov (No. 184), 330 on
 * his 21 Nov row; Seyi Vibez on 18 Dec (No. 198), 5 on his row. No other
 * African artist by nationality is on any of the 53 (Alleh, new to it, is
 * Venezuelan), and none at all is on the 24 and 25 Dec charts, the latest
 * when read, so the totals stand to 25 Dec. Wizkid's 15 (27 Jan 2026) and
 * Tems' 189 (30 Jun 2026) re-read on their rows the same day.
 * docs/sourcing/BOARD-READINGS-2026-12-27.md.
 *
 * African by nationality (17 Sep 2026): GIMS (French, born in DR Congo), Dave
 * (British), Stromae and Damso (Belgian) appeared and are not compared.
 *
 * Re-read the whole field on one day, never his row alone. Platform data: never
 * copy any of it into charts.ts.
 */
export interface TopArtistsDaysRow {
  name: string;
  country: string;
  flag: string;
  /** Total days on the chart, as of `lastOn`. */
  days: number;
  /** Their latest chart date: the reading's own chart date if still on it. */
  lastOn: string;
  /** Their position on `lastOn`. */
  lastRank: number;
  /** Best daily position, and the chart date it was first reached. */
  peak: number;
  peakOn: string;
}
export const SPOTIFY_TOP_ARTISTS_DAILY = {
  source: "charts.spotify.com Daily Top Artists: Global",
  /** Positions on each day's chart. */
  chartSize: 200,
  /** The first chart date in Spotify's archive of it. */
  archiveStart: "2021-10-21",
  /** The chart the reading is as of, and the day it was read. */
  chartDate: "2026-12-23",
  readOn: "2026-12-27",
  // Burna Boy, on the chart dated `chartDate`.
  totalDays: 473,
  streak: 1,
  rank: 200,
  peak: 40,
  peakDate: "2022-07-08",
  firstEntry: "2022-07-08",
  // The method: chart dates read, and the longest unread stretch between them.
  datesRead: 630,
  maxGap: 3,
  /** Every other African artist found on the chart, as of their last day on it. */
  field: [
    { name: "Rema", country: "Nigeria", flag: "🇳🇬", days: 330, lastOn: "2026-11-21", lastRank: 184, peak: 110, peakOn: "2023-04-29" },
    { name: "Tems", country: "Nigeria", flag: "🇳🇬", days: 189, lastOn: "2026-06-30", lastRank: 180, peak: 100, peakOn: "2026-02-07" },
    { name: "Tyla", country: "South Africa", flag: "🇿🇦", days: 126, lastOn: "2026-02-02", lastRank: 189, peak: 106, peakOn: "2025-12-31" },
    { name: "CKay", country: "Nigeria", flag: "🇳🇬", days: 115, lastOn: "2022-02-13", lastRank: 198, peak: 53, peakOn: "2021-10-23" },
    { name: "Asake", country: "Nigeria", flag: "🇳🇬", days: 65, lastOn: "2026-08-04", lastRank: 200, peak: 28, peakOn: "2026-05-01" },
    { name: "Ayra Starr", country: "Nigeria", flag: "🇳🇬", days: 60, lastOn: "2024-06-27", lastRank: 197, peak: 124, peakOn: "2024-05-31" },
    { name: "Wizkid", country: "Nigeria", flag: "🇳🇬", days: 15, lastOn: "2026-01-27", lastRank: 191, peak: 33, peakOn: "2024-11-22" },
    { name: "Davido", country: "Nigeria", flag: "🇳🇬", days: 13, lastOn: "2026-08-02", lastRank: 183, peak: 34, peakOn: "2025-04-18" },
    { name: "Seyi Vibez", country: "Nigeria", flag: "🇳🇬", days: 5, lastOn: "2026-12-18", lastRank: 198, peak: 76, peakOn: "2026-09-18" },
    { name: "Omah Lay", country: "Nigeria", flag: "🇳🇬", days: 3, lastOn: "2026-04-05", lastRank: 175, peak: 139, peakOn: "2026-04-03" },
  ],
  /** On the archive's first chart already, so their totals count from it. */
  onFirstChart: ["CKay"],
  /** Looked for, and on no chart date read. */
  notFound: ["Fireboy DML", "Black Sherif"],
  /** On the chart, but not African artists by nationality. */
  notAfrican: [
    { name: "Dave", nationality: "British", days: 389 },
    { name: "GIMS", nationality: "French", days: 312 },
    { name: "Stromae", nationality: "Belgian", days: 32 },
    { name: "Damso", nationality: "Belgian", days: 11 },
  ],
} as const;

const TOP_ARTISTS = SPOTIFY_TOP_ARTISTS_DAILY;
const dayNumber = (iso: string) => Date.parse(`${iso}T00:00:00Z`) / 86_400_000;
/** A chart date's place in the archive: its first chart is day 1. */
export const topArtistsArchiveDay = (iso: string) => dayNumber(iso) - dayNumber(TOP_ARTISTS.archiveStart) + 1;
/** The reading's chart as a day of the archive: "day 1,812". */
export const SPOTIFY_TOP_ARTISTS_CHART_DAY = topArtistsArchiveDay(TOP_ARTISTS.chartDate);
/** His run on the reading's chart, in words. A run of one is a re-entry: the
 *  first day of a new run, not "a current run of 1 straight day". */
export const currentRun = (streak: number): string =>
  streak === 1 ? "on the first day of a new run" : `on a current run of ${withCommas(streak)} straight days`;

/** The African field ranked by total days, his row built from the constant. */
export const spotifyTopArtistsDays: TopArtistsDaysRow[] = [
  {
    name: HIGHLIGHT,
    country: "Nigeria",
    flag: "🇳🇬",
    days: TOP_ARTISTS.totalDays,
    lastOn: TOP_ARTISTS.chartDate,
    lastRank: TOP_ARTISTS.rank,
    peak: TOP_ARTISTS.peak,
    peakOn: TOP_ARTISTS.peakDate,
  },
  ...TOP_ARTISTS.field,
].sort((a, b) => b.days - a.days);

/** The board's rows: the top five, as the page's other boards show. */
const TOP_ARTISTS_SHOWN = 5;
const topArtistsDaysEntries: RankEntry[] = spotifyTopArtistsDays.slice(0, TOP_ARTISTS_SHOWN).map((r, i, rows) => ({
  name: r.name,
  sub: `${r.flag} ${r.country} · best No. ${r.peak}`,
  value: `${withCommas(r.days)} days`,
  ...(i > 0 && r.days === rows[i - 1].days ? { tie: true as const } : {}),
}));

/**
 * The board's note, from the ranked rows. A function of the rows so the tests
 * can hand it a re-read's shape (a runner-up still on the chart, say) and see
 * the sentence the page would print.
 */
export function spotifyTopArtistsDaysNote(rows: readonly TopArtistsDaysRow[]): string {
  const [first, second] = rows;
  const him = rows.find((r) => r.name === HIGHLIGHT)!;
  const chart = "Spotify's Global Daily Top Artists chart";
  const archive = `since Spotify's archive of it began on ${monthYear(TOP_ARTISTS.archiveStart)}`;
  // He is on the reading's own chart, so his total runs to that day; every
  // other row is as of the artist's last day on it.
  const onThatDay = rows.filter((r) => r.lastOn === TOP_ARTISTS.chartDate);
  const alone = onThatDay.length === 1 && onThatDay[0] === him;
  const lead =
    first === him
      ? `${HIGHLIGHT} has spent more days on ${chart} than any other African artist: ${withCommas(him.days)} in all, counted across every daily chart ${archive}. That is a total, not one unbroken run. `
      : `${first.name} has spent the most days on ${chart} of any African artist, ${withCommas(first.days)} ${archive}; ${HIGHLIGHT} has ${withCommas(him.days)}, a total rather than one unbroken run. `;
  // A runner-up still on the reading's chart is not "last on the chart" on it.
  const next =
    first === him && second
      ? `${second.name} is next on ${withCommas(second.days)}, ${count(first.days - second.days, "day", "days")} behind, ` +
        (second.lastOn === TOP_ARTISTS.chartDate
          ? "and is still on the chart. "
          : `and was last on the chart on ${monthYear(second.lastOn)}. `)
      : "";
  const firstDay = TOP_ARTISTS.peakDate === TOP_ARTISTS.firstEntry ? ", his first day on the chart" : "";
  return (
    lead +
    next +
    `On the chart dated ${monthYear(TOP_ARTISTS.chartDate)} ${HIGHLIGHT} was No. ${TOP_ARTISTS.rank}, ${currentRun(TOP_ARTISTS.streak)}` +
    (alone ? ", and the only African artist on it" : "") +
    `. His best placing is No. ${TOP_ARTISTS.peak}, on ${monthYear(TOP_ARTISTS.peakDate)}${firstDay}.`
  );
}
const topArtistsDaysNote = spotifyTopArtistsDaysNote(spotifyTopArtistsDays);

const topArtistsDaysSource = (() => {
  const rest = spotifyTopArtistsDays.slice(TOP_ARTISTS_SHOWN);
  const offChart = spotifyTopArtistsDays
    .slice(0, TOP_ARTISTS_SHOWN)
    .filter((r) => r.lastOn !== TOP_ARTISTS.chartDate)
    .map((r) => `${r.name} ${monthYear(r.lastOn)}`);
  const byNationality = TOP_ARTISTS.notAfrican.map((r) => `${r.name} (${r.nationality}, ${withCommas(r.days)} days)`);
  const gap = `${cardinalWord(TOP_ARTISTS.maxGap)} ${plural(TOP_ARTISTS.maxGap, "day", "days")}`;
  const early = [...TOP_ARTISTS.onFirstChart];
  return (
    `Total days on Spotify's Daily Top Artists: Global chart (the top ${TOP_ARTISTS.chartSize} artists each day), from the chart's own data on Spotify Charts (charts.spotify.com), ` +
    `read ${monthYear(TOP_ARTISTS.readOn)} as of the chart dated ${monthYear(TOP_ARTISTS.chartDate)}, day ${withCommas(SPOTIFY_TOP_ARTISTS_CHART_DAY)} of an archive that begins on ${monthYear(TOP_ARTISTS.archiveStart)}. ` +
    `Each total is the chart's own count of an artist's days on it, taken at their latest appearance, so it includes every earlier day. ` +
    (offChart.length ? `Last on the chart: ${andList(offChart)}. ` : "") +
    (rest.length ? `The ranking continues ${andList(rest.map((r) => `${r.name} (${withCommas(r.days)})`))}. ` : "") +
    `African artists are counted by nationality: ${andList(byNationality)} appeared on the chart but are not in the comparison. ${andList([...TOP_ARTISTS.notFound])} were on none of the dates read. ` +
    `${withCommas(TOP_ARTISTS.datesRead)} of the ${withCommas(SPOTIFY_TOP_ARTISTS_CHART_DAY)} chart dates were read — one a week, a second weekly set ${gap} off the first, and every day after each artist's last sighting — so no unread stretch is longer than ${gap}. ` +
    `A return of ${gap} or fewer falling wholly between dates read would be missed, so the total of an artist no longer on the chart could be a few days short.` +
    (early.length
      ? ` ${andList(early)} ${early.length === 1 ? "was" : "were"} already on the archive's first chart, so ${andList(early.map((n) => `${n}'s`))} ${early.length === 1 ? "count starts" : "counts start"} there, on ${monthYear(TOP_ARTISTS.archiveStart)}.`
      : "")
  );
})();

/** What the days board's figure counts, and as of which chart: the
 *  description of its ItemList on /records/africas-biggest, as HOT100_METHOD
 *  is the weeks board's. Built from the reading, so it dates itself. */
export const SPOTIFY_TOP_ARTISTS_DAYS_METHOD =
  `Total days on Spotify's Daily Top Artists: Global chart (the top ${TOP_ARTISTS.chartSize} artists each day), ` +
  `counted across every daily chart since its archive began on ${monthYear(TOP_ARTISTS.archiveStart)}: a total, not one unbroken run. ` +
  `African artists by nationality. As of the chart dated ${monthYear(TOP_ARTISTS.chartDate)}.`;

/**
 * His best placing on Spotify's Weekly Top Artists: Global chart, re-read on
 * Spotify Charts itself (charts.spotify.com/charts/view/artist-global-weekly/
 * 2026-07-23) on 7 Oct 2026. `chartDate` is the Thursday that closes the
 * Friday-to-Thursday week. The board's other four peaks are as chart-tracking
 * accounts published them in July 2026 and were not re-read.
 */
export const SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK = {
  rank: 64,
  chartDate: "2026-07-23",
  readOn: "2026-10-07",
} as const;
/** "17–23 July 2026": the Friday-to-Thursday week a weekly chart date closes,
 *  spelled as the album board's source spells its weeks ("28 April–4 May 2023"). */
export const spotifyWeekOf = (thursday: string): string => {
  const end = new Date(`${thursday}T12:00:00Z`);
  const start = new Date(end.getTime() - 6 * 86_400_000);
  const month = (d: Date) => d.toLocaleDateString("en-GB", { month: "long", timeZone: "UTC" });
  const y = end.getUTCFullYear();
  if (start.getUTCFullYear() !== y) return `${monthYear(start.toISOString().slice(0, 10))}–${monthYear(thursday)}`;
  return start.getUTCMonth() === end.getUTCMonth()
    ? `${start.getUTCDate()}–${end.getUTCDate()} ${month(end)} ${y}`
    : `${start.getUTCDate()} ${month(start)}–${end.getUTCDate()} ${month(end)} ${y}`;
};
const WEEKLY_PEAK_WEEK = spotifyWeekOf(SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK.chartDate);
/** The weekly board's rows, ranked by peak: his from the reading above, the
 *  other four as chart-tracking accounts published them in July 2026. Sorted,
 *  so a re-read that moves his peak moves his row, and the badge, with it. */
export const spotifyWeeklyPeakEntries = (hisPeak: number): RankEntry[] =>
  [
    { name: "CKay", peak: 56 },
    { name: "Asake", peak: 63 },
    { name: HIGHLIGHT, peak: hisPeak },
    { name: "Wizkid", peak: 96 },
    { name: "Tems", peak: 105 },
  ]
    .sort((a, b) => a.peak - b.peak)
    .map((r, i, rows) => ({
      name: r.name,
      sub: "🇳🇬 Nigeria",
      value: `No. ${r.peak}`,
      ...(i > 0 && r.peak === rows[i - 1].peak ? { tie: true as const } : {}),
    }));
const weeklyPeakEntries = spotifyWeeklyPeakEntries(SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK.rank);

// ── The boards' read dates (J1-9; fixes 12 and 22, Paul decides (a)) ───────
// Each board's P2 prints a source name and a date with its kind, read from the
// constants here or from the reading the board is built on; where a board's
// source sentence prints the same date, it is built from the same constant, in
// the same words it always used. A month means only the month is on file, and
// prints "as of"; a board with no recorded read says so rather than borrow one.

/** Global 200: the peaks were re-read at Billboard's own chart histories in
 *  this month. Billboard answers AI tools with a 402 (TollBit), so the read is
 *  by hand and the month is what is on file. */
export const GLOBAL_200_REREAD = "2026-09";
/** Monthly-listener peaks: Burna Boy's, Tyla's, Tems' and Rema's re-read on
 *  kworb.net/spotify/listeners.html (the PkListeners column) on this day, at
 *  60,131,126, 46,584,665, 45,584,120 and 40,010,586: the board's figures.
 *  21 Oct 2026: the same four, to the digit (14 Oct before that). 27 Dec
 *  2026: the same four again, to the digit; Ayra Starr's peak there (32.19M)
 *  is below CKay's, so the five stand. docs/sourcing/BOARD-READINGS-2026-12-27.md. */
export const LISTENERS_PEAKS_READ_ON = "2026-12-27";
/** The month the board's source line dates its peaks to, which CKay's keeps:
 *  his is a Spotify peak from before kworb watched him (kworb's column shows
 *  15.50M), so it cannot be re-read there. */
export const LISTENERS_PEAKS_AS_OF = "2026-08";
/** 200M-stream songs: counted from kworb.net on this day. Recounted 21 Oct
 *  2026 off each artist's kworb page (stamped 19–20 Oct): Rema's seventh,
 *  "Dumebi" (200,184,252), had crossed since the 28 Sep count, which broke
 *  his tie with Tyla; every other count stood.
 *  docs/sourcing/BOARD-READINGS-2026-10-21.md. Recounted 4 Nov 2026 off the
 *  same pages (stamped 24 Oct to 3 Nov): every count stood, and the two
 *  near-the-line songs the source line quotes read 209M and 210M.
 *  docs/sourcing/BOARD-READINGS-2026-11-04.md. Recounted 11 Nov 2026 off the
 *  same pages (the board's six stamped 8 to 10 Nov): Rema's eighth, "Secondhand (feat.
 *  Rema)" (204,783,009), had crossed since the 4 Nov count, which ties him
 *  with Tems on eight; and Tems' "Higher" (300,831,976) took her to six past
 *  300M, level with Tyla. docs/sourcing/BOARD-READINGS-2026-11-11.md.
 *  Recounted 20 Nov 2026 off the same pages (the board's six stamped 16 to
 *  19 Nov): every count stood, and of the two near-the-line songs the source
 *  line quotes, CKay's North African remix now reads 211M.
 *  docs/sourcing/BOARD-READINGS-2026-11-20.md. Recounted 27 Dec 2026 off the
 *  same pages (the board's six stamped 25 to 26 Dec): every count on the board
 *  stood; Burna Boy's "City Boys" (301,731,673) and "Gbona" (300,220,271) took
 *  him to eleven past 300M; Davido reached two ("KANTE", 204,229,919); and the
 *  two near-the-line songs the source line quotes read 214M and 215M.
 *  docs/sourcing/BOARD-READINGS-2026-12-27.md. */
export const STREAMS_200M_READ_ON = "2026-12-27";
/** Spotify Global song peaks, as the chart-tracking accounts published them.
 *  kworb's global totals (14 Oct 2026) agree on six of the seven, but its
 *  mirror starts in 2014, before Spotify's own chart, so it cannot re-read
 *  "One Dance"'s peak on that chart (Paul, 24 Sep 2026). */
export const SPOTIFY_SONG_PEAKS_AS_OF = "2026-08";
/** Spotify Global album peaks: read on charts.spotify.com on this day. 27 Dec
 *  2026: every weekly chart from 18–24 Sep to 18–24 Dec read; the only African
 *  album on any is Seyi Vibez's SWAGUU (No. 40 on 18–24 Sep, back at No. 143
 *  as the deluxe on 18–24 Dec), so the six stand.
 *  docs/sourcing/BOARD-READINGS-2026-12-27.md. */
export const ALBUM_PEAKS_READ_ON = "2026-12-27";
/** Biggest single day: the chart-tracking accounts' figures, as of this day. */
export const DAILY_PEAK_NG_ON = "2026-08-22";
/** YouTube monthly-audience peaks, Africa and worldwide: all-time highs a live
 *  page no longer shows, so the month on file stands. */
export const YT_AUDIENCE_AS_OF = "2026-08";
/** Fastest to a billion: Chart Data's and Pop Core's lists, read on this day. */
export const FASTEST_BILLION_READ_ON = "2026-09-11";
/** Apple Music Global No. 1s: a historical No. 1 cannot be read off today's
 *  playlist, so the month on file stands. */
export const APPLE_NO1_AS_OF = "2026-07";
/** The weekly top-artists board's other four peaks, as chart-tracking accounts
 *  published them; Spotify's weekly archive sits behind a login. */
export const WEEKLY_PEAK_PEERS_AS_OF = "2026-07";

const p2Read = (name: string, day: string): P2Source => ({ name, date: { label: "Read", day } });
const p2AsOf = (name: string, month: string): P2Source => ({ name, date: { label: "As of", month } });
const p2ChartDated = (name: string, day: string): P2Source => ({ name, date: { label: "Chart dated", day } });

/** The 500M board, fix 12's own two-source case: kworb's newest page, and
 *  Spotify's own count while a reading of it is ahead of kworb's (the newest,
 *  when there are several). When kworb catches up the reading drops, and so
 *  does the second source. */
const sources500 = (): P2Spec["sources"] => {
  const kworb: P2Source = AS_OF_500M ? p2Read("kworb", AS_OF_500M) : { name: "kworb", date: { label: "Read", unrecorded: true } };
  const [newest] = readingsUsed500(standings500)
    .map((u) => u.song.reading)
    .sort((a, b) => b.read.localeCompare(a.read));
  return newest ? [kworb, p2Read(newest.source, newest.read)] : [kworb];
};

export const statBoxes: LeaderboardBox[] = [
  {
    id: "billboard-global-200-peak",
    title: "Highest Billboard Global 200 peak",
    meta: "Billboard Global 200 · African artists · best peak",
    scope: "AFRICA",
    sources: [p2AsOf("Billboard", GLOBAL_200_REREAD)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 “Dai Dai” (with Shakira)", value: "No. 1" },
      { name: "CKay", sub: "🇳🇬 “Love Nwantiti”", value: "No. 2" },
      { name: "Tems", sub: "🇳🇬 “Wait for U” (Future & Drake)", value: "No. 2", tie: true },
      { name: "Rema", sub: "🇳🇬 “Calm Down” (with Selena Gomez)", value: "No. 3" },
      { name: "Tyla", sub: "🇿🇦 “Water”", value: "No. 6" },
    ],
    note: "“Dai Dai” made Burna Boy the first African artist ever to top Billboard's US-inclusive Global 200 — leading the five biggest African crossover hits on the chart. (Libianca's “People” sits just outside, at No. 20.)",
    source: `Best peak on Billboard's Global 200 chart (US-inclusive), lead or featured credit, per Billboard and each song's Wikipedia-cited chart history. Rema's “Calm Down” peaked higher still on the separate Global 200 Excl. US chart, at No. 1. Re-read at Billboard's own chart histories, ${monthLong(GLOBAL_200_REREAD)}.`,
  },
  {
    id: "billboard-hot-100-peak",
    title: "Highest Billboard Hot 100 peak",
    meta: "Billboard Hot 100 · African artists · best peak",
    scope: "AFRICA",
    sources: [p2ChartDated("Billboard", HOT100_CHART_DATE)],
    layout: "list",
    // Nothing here is typed: see hot100PeakEntries above.
    entries: hot100PeakEntries,
    note: hot100PeakNote,
    source: hot100PeakSource,
  },
  {
    id: "most-streamed-african-artist",
    title: "Most-streamed African artist",
    meta: "Total Spotify streams · global · per year",
    scope: "AFRICA",
    // The running year's read: the 2026 row's own `asOf`, which the stats bot
    // writes beside its values. Read lazily, so the row stays where the bot's
    // markers expect it.
    get sources(): P2Spec["sources"] {
      const running = this.rows?.find((r) => r.inProgress);
      return [running?.asOf ? p2Read("kworb", running.asOf) : { name: "kworb", date: { label: "Read", unrecorded: true } }];
    },
    layout: "year",
    rows: [
      {
        label: "2026",
        // The /* live:… */ markers are the stats bot's anchors. Its anchored
        // replace resolves with indexOf, and `{ name: "Burna Boy", value: "`
        // occurs three times in this file — here, in the 2025 row below, and on
        // the daily-peak board. It hit the right row only because this block
        // happens to come first; adding a `sub:` field to these entries to match
        // the other boards' styling would have silently redirected the daily
        // write into the 2025 historical row. Keep a marker on every row the bot
        // writes, and keep them unique. tests/watchedMetrics.test.ts enforces it.
        //
        // All five are live, and all five are one reading: a chart tracker's
        // published count carried forward with kworb's per-artist dailies under
        // the date each page is stamped with, through the day in `asOf` — the
        // newest day every one of the five ledgers covers. Until 12 Sep 2026 the
        // top three were summed once per calendar day of the bot's own clock,
        // which counted three days twice and missed three; the bottom two were
        // typed and never moved. The bot keeps the rows sorted. From 12 to
        // 17 Sep 2026 a row within ten million of the row above was marked
        // `tie: true` and shown joint; Paul retired that on 17 Sep — the board
        // calls the lead the count gives, as the trackers do — so no row
        // carries the mark now, though the loader below still honours one.
        entries: [
          /* live:streams-2026-burna */ { name: "Burna Boy", value: "2.547B" },
          /* live:streams-2026-wizkid */ { name: "Wizkid", value: "2.449B" },
          /* live:streams-2026-tems */ { name: "Tems", value: "2.342B" },
          /* live:streams-2026-asake */ { name: "Asake", value: "2.041B" },
          /* live:streams-2026-tyla */ { name: "Tyla", value: "1.516B" },
        ],
        /* live:streams-2026-asof */ asOf: "2026-12-30",
        inProgress: true,
        // {{billions2026}} and {{asOf2026}} are filled from the row itself at
        // load (see billionsSentence below), so the sentence follows the
        // numbers when the order changes — "Burna Boy third behind Tems and
        // Wizkid" was typed, and stayed typed the day the board (wrongly, as it
        // turned out) had him pass Wizkid. The counts are derived for the same
        // reason: "three are past a billion and a half" was typed, and was
        // still printed on 26 Sep 2026 with Asake at 1.516B — four.
        // {{marks2026}} is empty until a row passes the 2025 record or two
        // billion, and then says so from the rows (see runningYearMarks): with
        // Burna Boy days short of both on 8 Oct 2026, a typed line would have
        // to be written early or remembered late.
        note: "{{billions2026}} {{marks2026}}All five totals are read together, as of {{asOf2026}}, so the gaps stay comparable; they move together, never one without the others.",
      },
      {
        label: "2025",
        entries: [
          { name: "Burna Boy", value: "1.986B" },
          { name: "Wizkid", value: "1.947B" },
          { name: "Tyla", value: "1.798B" },
          { name: "Rema", value: "1.267B" },
          { name: "Tems", value: "1.195B" },
        ],
        // "ever" holds only while no later row has passed this one, so the
        // sentence is built from the rows at load (see recordNote2025).
        note: "{{record2025}}",
      },
      {
        label: "2024",
        entries: [
          { name: "Burna Boy" },
          { name: "Tyla" },
          { name: "Ayra Starr" },
          { name: "Rema" },
          { name: "Tems" },
        ],
      },
      {
        label: "2023",
        entries: [
          { name: "Rema" },
          { name: "Burna Boy" },
          { name: "Wizkid" },
          { name: "Tems" },
          { name: "Ayra Starr" },
        ],
      },
      {
        label: "2022",
        entries: [
          { name: "Burna Boy" },
          { name: "Wizkid" },
          { name: "Rema" },
          { name: "Tems" },
          { name: "Asake" },
        ],
      },
    ],
    source:
      "Ranked by total Spotify streams each year (2022–2026), sourced from streaming trackers. The 2026 row is the five artists' running totals as read together on one day, stated in the note: a chart tracker's published count, carried forward day by day from kworb's per-artist daily streams under the date each page is stamped with — not an official Spotify report and not projected forward from a daily average. The order is the count's: the leader is named, and a lead of a few million is a lead of a few million — the note prints the spread. 2026 is still running, so both the totals and the order will change.",
  },
  {
    // Verified against kworb's PkListeners column, which agrees to the digit on
    // Burna Boy (60.13M), Tyla (46.58M) and Rema (40.01M), and to the decimal
    // on Tems once unrounded (45.58M).
    //
    // CKay is the exception and must NOT be "corrected" from kworb: it lists
    // his peak as 15.50M against the 34.78M here. That column records the peak
    // since kworb began watching an artist, not an all-time high, and CKay
    // peaked during the 2021 “Love Nwantiti” run — before that coverage. The
    // 34.78M is his verified Spotify peak and stands.
    id: "monthly-listeners-peak",
    title: "Highest monthly-listeners peak",
    meta: "Spotify · African artists · all-time peak",
    scope: "AFRICA",
    sources: [p2Read("kworb", LISTENERS_PEAKS_READ_ON), p2AsOf("Spotify", LISTENERS_PEAKS_AS_OF)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: BURNA_PEAK_LISTENERS },
      { name: "Tyla", sub: "🇿🇦 South Africa", value: "46.58M" },
      { name: "Tems", sub: "🇳🇬 Nigeria", value: "45.58M" },
      { name: "Rema", sub: "🇳🇬 Nigeria", value: "40.01M" },
      { name: "CKay", sub: "🇳🇬 Nigeria", value: "34.78M" },
    ],
    note: `Burna Boy is the first African artist ever to reach 50 million Spotify monthly listeners — and the first past ${Math.floor(parseFloat(BURNA_PEAK_LISTENERS))} million, a milestone no African act had crossed before. That ${BURNA_PEAK_LISTENERS} is an all-time high set on ${BURNA_PEAK_LISTENERS_SET_ON_LONG}, not a reading of today: monthly listeners rise and fall with a release cycle, and this board records each artist at their highest.`,
    source: `Peak Spotify monthly listeners, as of ${monthLong(LISTENERS_PEAKS_AS_OF)}. Burna Boy, Tyla, Tems and Rema are kworb's recorded peaks; CKay's is his Spotify peak from the “Love Nwantiti” run, which predates kworb's coverage of him. Burna Boy's peak was last raised on ${BURNA_PEAK_LISTENERS_SET_ON_LONG} and moves only when he sets a new high. Where he sits today is another figure: No. ${spotifyGlobalRank} among all artists worldwide by current monthly listeners, on kworb's live listener chart.`,
  },
  {
    id: "biggest-spotify-debut",
    title: "Biggest Spotify debut",
    meta: "African albums · global · first-week streams",
    scope: "AFRICA",
    // The trackers are unnamed and no read was recorded (Paul decides (a)).
    sources: [{ name: "streaming trackers", date: { label: "Read", unrecorded: true } }],
    layout: "list",
    entries: [
      { name: "Asake", sub: "🇳🇬 M$NEY", value: "55.98M" },
      { name: "Wizkid", sub: "🇳🇬 Morayo", value: "52.8M" },
      { name: "Davido", sub: "🇳🇬 5ive", value: "51.95M" },
      { name: "Tyla", sub: "🇿🇦 Tyla", value: "46.4M" },
      { name: "Burna Boy", sub: "🇳🇬 I Told Them…", value: "37.6M" },
    ],
    note: "Burna Boy's I Told Them… is one of the five biggest first-week debuts ever for an African album on Spotify — the record belongs to Asake's M$NEY (55.98M).",
    source: "Biggest opening-week streams for African albums on Spotify (global), sourced from streaming trackers.",
  },
  {
    id: "most-hot-100-entries",
    title: "Most Billboard Hot 100 entries",
    meta: "African artists · career · US Billboard Hot 100",
    scope: "AFRICA",
    sources: [p2ChartDated("Billboard", HOT100_CHART_DATE)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: `${BURNA_HOT_100_ENTRIES}` },
      { name: "Tems", sub: "🇳🇬 Nigeria", value: `${hot100SongsOf("Tems")}` },
      { name: "Seether", sub: "🇿🇦 South Africa", value: `${hot100SongsOf("Seether")}` },
      { name: "Wizkid", sub: "🇳🇬 Nigeria", value: `${hot100SongsOf("Wizkid")}` },
      { name: "Tyla & Hugh Masekela", sub: "🇿🇦 South Africa · tied", value: `${TYLA_MASEKELA_HOT100}` },
    ],
    note: `Burna Boy has the most Billboard Hot 100 entries of any African artist in history — ${BURNA_HOT_100_ENTRIES}, extended by “Dai Dai” with Shakira. Tems is next with ${hot100SongsOf("Tems")} — the most ever by an African woman. Hugh Masekela and Tyla are tied on ${TYLA_MASEKELA_HOT100}; Masekela was the first African act to top the chart (“Grazing in the Grass,” No. 1, 1968).`,
    source:
      `Career Billboard Hot 100 entries by African artists — one per song whose credit line names the artist, lead or featured — counted from the Billboard chart-history rows the weeks board on this page is built from: Burna Boy (${BURNA_HOT_100_ENTRIES}), Tems (${hot100SongsOf("Tems")}), Seether (${hot100SongsOf("Seether")}), Wizkid (${hot100SongsOf("Wizkid")}), Tyla (${hot100SongsOf("Tyla")}) and Hugh Masekela (${hot100SongsOf("Hugh Masekela")}). Read ${HOT100_READ_ON_LONG}, as of the chart dated ${HOT100_CHART_DATE_LONG}.`,
  },
  {
    // Paul, 27 Sep 2026: this board lives here and nowhere else. Scope is every
    // African artist, by nationality (the site's rule of 17 Sep 2026). Nothing
    // in it is typed: the rows, note and source are all built in
    // data/hot100Weeks.ts, where the read and its nationality calls are kept.
    id: "most-hot-100-weeks",
    title: "Most weeks on the Billboard Hot 100",
    meta: `Top ${HOT100_TOP} · African artists`,
    scope: "AFRICA",
    sources: [p2ChartDated("Billboard", HOT100_CHART_DATE)],
    layout: "list",
    entries: hot100WeeksEntries,
    note: [HOT100_METHOD, hot100StillChartingLine()].filter(Boolean).join(" "),
    source: HOT100_SOURCE,
  },
  {
    id: "most-200m-stream-songs",
    title: "Most songs over 200M Spotify streams",
    meta: "African artists · all credits · Spotify",
    scope: "AFRICA",
    sources: [p2Read("kworb", STREAMS_200M_READ_ON)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "15" },
      { name: "Tems", sub: "🇳🇬 Nigeria · tied", value: "8" },
      { name: "Rema", sub: "🇳🇬 Nigeria · tied", value: "8", tie: true },
      { name: "Tyla", sub: "🇿🇦 South Africa", value: "6" },
      { name: "CKay & Seether", sub: "🇳🇬 Nigeria · 🇿🇦 South Africa · tied", value: "4" },
    ],
    note: "Burna Boy has the most songs past 200 million Spotify streams of any African artist — 15, well clear of the field. He owns the 300M tier too, and is now eleven deep in it: “Dai Dai” crossed in August 2026 as his eighth, Gunna’s “WGFT” became the ninth on 1 September, and “City Boys” and “Gbona” have crossed since. The next-deepest are Tyla and Tems, with six each. Counts include lead and featured credits, and separate song versions are counted individually (as trackers list them).",
    source:
      `Songs with 200M+ Spotify streams (all credits), counted from kworb.net stream totals, read ${monthYear(STREAMS_200M_READ_ON)} — figures shift as songs cross the threshold. CKay’s fourth is the North African remix of “love nwantiti” (214M), a separate version the rule above counts on its own; Tyla’s sixth is WizTheMc’s “Show Me Love (with Tyla)”. Seether’s four are “Fake It”, “Remedy”, “Fine Again” and their “Careless Whisper” (215M).`,
  },
  {
    // Paul, 7 Oct 2026: "build a leaderboard for the 500m, tie others, put
    // flags"; 8 Oct: "too long, remove the ones with one song, burna goes top
    // and others stay". The artists with two or more songs past 500M (the
    // roster's listFrom), ties sharing a rank. Nothing here is typed — rows,
    // note, date and source come from data/african500m.ts, and
    // scripts/build-african-500m.mjs refreshes the counts on every Stats live
    // run.
    id: "most-500m-stream-songs",
    title: "Most 500M-stream songs on Spotify",
    meta: `Spotify · African artists · as of ${BOARD_AS_OF_500M_LONG}`,
    scope: "AFRICA",
    sources: sources500(),
    layout: "list",
    entries: fiveHundredEntries,
    // J5-3 (design review 8 Oct 2026, fixes 98-100): grouped by song count,
    // the in-tier order stated, ties marked "=n", and the next song to cross.
    groups: tierGroups500(standings500),
    order: ORDER_500M,
    jointMarks: true,
    next: NEXT_500M,
    note: NOTE_500M,
    source: SOURCE_500M,
  },
  {
    id: "most-followed-spotify",
    title: "Most-followed African artist on Spotify",
    meta: "Spotify followers · African artists · current",
    scope: "AFRICA",
    sources: [p2Read("Spotify", SPOTIFY_FOLLOWERS_READ_ON)],
    layout: "list",
    entries: followersTop.map((r) => ({ name: r.name, sub: r.sub, value: followersCompact(r.followers) })),
    note: followersNote,
    source: followersSource,
  },
  {
    id: "highest-spotify-global-peak",
    title: "Highest-charting song on Spotify Global",
    meta: "Spotify Daily Top Songs Global · peak position · all credits",
    scope: "AFRICA",
    sources: [p2AsOf("chart-tracking accounts", SPOTIFY_SONG_PEAKS_AS_OF)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 “Dai Dai” (with Shakira)", value: "#1" },
      { name: "Wizkid & Tems", sub: "🇳🇬 “One Dance” / “Raindance” · tied", value: "#5" },
      { name: "Rema & Tyla", sub: "🇳🇬🇿🇦 “Calm Down” (Remix) / “Water” & “Chanel” · tied", value: "#8" },
      { name: "CKay", sub: "🇳🇬 “love nwantiti (ah ah ah)”", value: "#9" },
    ],
    note: `Burna Boy is the first and only African artist to reach No. 1 on Spotify's Global Daily Top Songs chart — no other African artist has ever cracked the top 4. “Dai Dai” has now held that No. 1 for 37 days in total.`,
    source:
      `Peak positions on Spotify's Daily Top Songs Global chart, each artist's best-charting song across all credits, from chart-tracking accounts. As of ${monthLong(SPOTIFY_SONG_PEAKS_AS_OF)}.`,
  },
  {
    // Paul asked for this board on 25 Sep 2026 ("build top 5 leaderboard for
    // that spotify page"). Every row was read on Spotify's own chart page,
    // charts.spotify.com/charts/view/album-global-weekly/<Thursday>, that day:
    // Love, Damini #17 NEW (2022-07-14; #31 the week after), M$NEY #18 NEW
    // (2026-05-07), Morayo #22 NEW (2024-11-28), Rave & Roses #24
    // (2023-05-04; #32 the week before, then #26, #30, #37), TYLA #29 NEW
    // (2024-03-28), 5ive #29 NEW (2025-04-24). Checked and lower: I Told Them…
    // #30, The Year I Turned 21 #37, SWAGUU #40, Lungu Boy #45, No Sign of
    // Weakness #50, Timeless #54 NEW (2023-04-06), Born in the Wild #81 NEW,
    // Work of Art #135 NEW, Made in Lagos #190 NEW (Nov 2020; the deluxe was
    // off the chart in Aug 2021). One row per artist, his or her best album,
    // as the song board beside it; a tie is one row, earlier peak named first.
    // Platform data: never copy these into charts.ts or an album page's
    // official-chart peaks. tests/africaBoards.test.ts holds the note to the rows.
    id: "spotify-global-album-peak",
    title: "Highest-charting African album on Spotify Global",
    meta: "Spotify Weekly Top Albums Global · peak position · African artists' own albums",
    scope: "AFRICA",
    sources: [p2Read("Spotify Charts", ALBUM_PEAKS_READ_ON)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 Love, Damini", value: "#17" },
      { name: "Asake", sub: "🇳🇬 M$NEY", value: "#18" },
      { name: "Wizkid", sub: "🇳🇬 Morayo", value: "#22" },
      { name: "Rema", sub: "🇳🇬 Rave & Roses", value: "#24" },
      { name: "Tyla & Davido", sub: "🇿🇦🇳🇬 TYLA / 5ive · tied", value: "#29" },
    ],
    note: "Burna Boy's Love, Damini is the highest-charting African album on Spotify's Weekly Top Albums Global chart: No. 17 in its first week, in July 2022, one place above Asake's M$NEY. Tyla's TYLA is the best from outside Nigeria, level with Davido's 5ive at No. 29.",
    source:
      `Peak positions on Spotify's Weekly Top Albums Global chart (Friday-to-Thursday weeks), each artist's highest-charting album of their own; nationality decides who counts. Soundtracks and compilations are left out: Black Panther: Wakanda Forever – Music From and Inspired By, which Spotify credits to Rihanna and Tems, reached No. 7 on 11–17 November 2022. The chart's archive begins in October 2020. The week each peak was set: Love, Damini No. 17, 8–14 July 2022; M$NEY No. 18, 1–7 May 2026; Morayo No. 22, 22–28 November 2024; Rave & Roses No. 24, 28 April–4 May 2023; TYLA No. 29, 22–28 March 2024; 5ive No. 29, 18–24 April 2025. All but Rave & Roses peaked in their first week (it entered at No. 32 the week before). Checked and lower: I Told Them… No. 30, The Year I Turned 21 No. 37, SWAGUU No. 40, Lungu Boy No. 45, No Sign of Weakness No. 50, Timeless No. 54, Born in the Wild No. 81, Work of Art No. 135 and Made in Lagos No. 190. The six peaks above were read on charts.spotify.com, ${monthYear(ALBUM_PEAKS_READ_ON)}; the lower checks there and in kworb's archived copies of the chart.`,
  },
  {
    id: "daily-peak-streams-ng",
    title: "Biggest single day on Spotify",
    meta: "Spotify · Nigerian artists · best day on record",
    scope: "NIGERIA",
    // A day, so "read" (fix 10: "as of" takes a month only); the sentence
    // keeps its own words.
    sources: [p2Read("chart-tracking accounts", DAILY_PEAK_NG_ON)],
    layout: "list",
    // Flags like every other board on the page (Paul, 14 Oct 2026: the one list
    // without them). Every row is Nigerian by the board's own scope.
    entries: [
      { name: "Wizkid", sub: "🇳🇬 Nigeria", value: "21.6M" },
      { name: "Asake", sub: "🇳🇬 Nigeria", value: "18M" },
      { name: "Davido", sub: "🇳🇬 Nigeria", value: "17.3M" },
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: "14.3M" },
      { name: "Tems", sub: "🇳🇬 Nigeria", value: "10.6M" },
    ],
    note: "Burna Boy does not lead this board, and it is here for that reason. It counts one day's streams across an artist's entire catalogue, which peaks hardest the day an album lands — so it rewards the size of a release week rather than the length of a run. His best day is 14.3 million, fourth behind Wizkid, Asake and Davido.",
    source:
      `Highest single-day Spotify streams across an artist's full catalogue, from chart-tracking accounts, as of ${monthYear(DAILY_PEAK_NG_ON)}. Nigerian artists only — a national list, not the pan-African comparison the rest of this page makes. Top five shown; the ranking continues CKay (8.2M), Ayra Starr (7.8M), Omah Lay (7.7M), ODUMODUBLVCK (7.5M) and Olamide (7.4M).`,
  },
  {
    id: "youtube-music-audience-peak",
    title: "Highest monthly audience peak on YouTube",
    meta: "YouTube · African artists · all-time peak",
    scope: "AFRICA",
    sources: [p2AsOf("chart-tracking accounts", YT_AUDIENCE_AS_OF)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: BURNA_YT_AUDIENCE },
      { name: "Tyla", sub: "🇿🇦 South Africa", value: "654M" },
      { name: "MOLIY", sub: "🇬🇭 Ghana", value: "602M" },
      { name: "Rema", sub: "🇳🇬 Nigeria", value: "471M" },
    ],
    note: `Burna Boy's monthly-audience peak on YouTube has climbed to ${BURNA_YT_AUDIENCE_WORDS} — the first African artist ever past 700 million, and now past 900 million too, by some distance the highest of any African artist — the next-highest African peak is Tyla's 654 million. Worldwide it is the sixth-biggest audience ever recorded, above Lady Gaga (862M) and Michael Jackson (741M).`,
    source:
      `Peak monthly audience on YouTube (YouTube for Artists), from chart-tracking accounts. As of ${monthLong(YT_AUDIENCE_AS_OF)} — figures update as they climb.`,
  },
  {
    id: "youtube-audience-world",
    // Six deep: the top five plus Burna Boy, who closes the list on merit —
    // he passed Lady Gaga (862M) on 8 Aug 2026, so the Gaga and Michael
    // Jackson scaffolding rows are gone. At 929M the next target is Rosé
    // (959M). Shakira set a new all-time peak of 1.04B on 11 Aug 2026, taking
    // the record from Bruno Mars — hence her row moving above his.
    title: "Biggest monthly audience on YouTube — worldwide",
    meta: "YouTube · all artists · all-time peak",
    scope: "WORLD",
    sources: [p2AsOf("chart-tracking accounts", YT_AUDIENCE_AS_OF)],
    layout: "list",
    entries: [
      { name: "Alan Walker", sub: "🇳🇴 Norway", value: "1.12B" },
      { name: "Alok", sub: "🇧🇷 Brazil", value: "1.11B" },
      { name: "Shakira", sub: "🇨🇴 Colombia", value: "1.04B" },
      { name: "Bruno Mars", sub: "🇺🇸 United States", value: "1.02B" },
      { name: "Rosé", sub: "🇰🇷 South Korea", value: "959M" },
      { name: "Burna Boy", sub: "🇳🇬 Nigeria", value: BURNA_YT_AUDIENCE },
    ],
    note: `Not an African leaderboard — a world one. At ${BURNA_YT_AUDIENCE_WORDS}, Burna Boy has the sixth-biggest YouTube monthly audience ever recorded, and the only one belonging to an African artist — now ahead of Lady Gaga (862M) and Michael Jackson (741M), heights no African act had reached before.`,
    source:
      `Highest monthly audience peaks on YouTube for any artist worldwide (YouTube for Artists), from chart-tracking accounts. As of ${monthLong(YT_AUDIENCE_AS_OF)} — live figures, so the order can change as they climb.`,
  },
  {
    id: "fastest-to-a-billion-youtube",
    title: "Fastest music video to a billion YouTube views",
    meta: "YouTube · all artists · days from premiere to 1,000,000,000 views",
    scope: "WORLD",
    sources: [p2Read("Chart Data and Pop Core", FASTEST_BILLION_READ_ON)],
    layout: "list",
    // The top five, ties included — six rows. Lower is better, so this is the
    // one list on the page whose values rise down the board; the ordering test
    // reads "N days" as a placing. Read from Chart Data's and Pop Core's
    // published lists on 11 Sep 2026, which agree row for row.
    entries: [
      { name: "Adele", sub: "🇬🇧 “Hello”", value: "88 days" },
      { name: "Ed Sheeran", sub: "🇬🇧 “Shape of You”", value: "97 days" },
      { name: "Luis Fonsi", sub: "🇵🇷 “Despacito” (feat. Daddy Yankee)", value: "97 days", tie: true },
      { name: "J Balvin", sub: "🇨🇴 “Mi Gente” (with Willy William)", value: "103 days" },
      { name: "ROSÉ", sub: "🇰🇷 “APT.” (with Bruno Mars)", value: "105 days" },
      { name: "Burna Boy", sub: "🇳🇬 “Dai Dai” (with Shakira)", value: "105 days", tie: true },
    ],
    note: "A world board, not an African one: the “Dai Dai” video reached a billion views in 105 days — joint fifth-fastest music video in YouTube history, level with “APT.”, the first 2026 video to a billion, and the only African record on the list.",
    source:
      `Days from each video's premiere to its billionth view, as published by Chart Data and Pop Core, read ${monthYear(FASTEST_BILLION_READ_ON)}. A tie shares its rank.`,
  },
  {
    id: "apple-music-global-no1",
    title: "African No. 1s on the Apple Music Global chart",
    meta: "Apple Music Global Top 100 · African No. 1 songs",
    scope: "AFRICA",
    sources: [p2AsOf("Apple Music", APPLE_NO1_AS_OF)],
    layout: "list",
    entries: [
      { name: "Burna Boy", sub: "🇳🇬 “Dai Dai” (with Shakira)", value: "No. 1" },
      // Level with Burna Boy, so it shares rank 1 (the page's rule: a tie
      // shares its rank). It read "2" until 5 Oct 2026 (records-18).
      { name: "Tems", sub: "🇳🇬 “Wait for U” (with Future & Drake)", value: "No. 1", tie: true },
    ],
    note: "Only two African artists have ever sent a song to No. 1 on Apple Music's Global Top 100 — Burna Boy with “Dai Dai” (the first and only male African artist to do it) and Tems with “Wait for U”. Burna Boy is also the only African artist with two songs peaking inside the global top two: “Dai Dai” at No. 1 and “WGFT” (with Gunna) at No. 2.",
    source: `Songs by African artists to reach No. 1 on the Apple Music Global Top 100. As of ${monthLong(APPLE_NO1_AS_OF)}.`,
  },
  {
    id: "best-selling-african-artist-eas",
    title: "Best-selling African artist of all time",
    meta: "Equivalent album sales · global · ChartMasters",
    scope: "AFRICA",
    sources: [p2Read("ChartMasters", EAS_READING.readOn)],
    layout: "list",
    // Rows, note and source are all read off EAS_READING above: a re-read is
    // one edit there, never here.
    entries: easEntries,
    note: easNote,
    /* Re-reading this board (moved out of the public source line on 1 Oct 2026,
       live debug: these were instructions to whoever re-reads the data, and
       the dropdown printed them to visitors).
       - How it is read (8 Oct 2026, again 21 Oct, 4 Nov, 12 Dec and 23 Dec): the page's table is the
         chartmasters-data-table plugin (data-table="artist_top_cspc",
         server-side, 25 rows a page). Page it the way the page's own script
         does, POST /wp-admin/admin-ajax.php with action=cm_data_table and
         table=artist_top_cspc, and read every page: on 8 Oct, 41 pages, every
         response reporting total 1014; on 21 Oct, 29 pages, every response
         reporting total 706; on 4 Nov, 29 pages, every response reporting
         total 708; on 12 Dec, 30 pages, every response reporting total 733;
         on 23 Dec, 30 pages, every response reporting total 738.
         robots.txt allows that path for "*".
         The 25 Sep Wayback snapshot carries the same table (695 rows).
         Sourcing note for the 21 Oct read:
         docs/sourcing/eas-board-2026-10-21.md; for the 4 Nov read,
         docs/sourcing/BOARD-READINGS-2026-11-04.md; for the 12 Dec read,
         docs/sourcing/eas-board-2026-12-12.md; for the 23 Dec read,
         docs/sourcing/eas-board-2026-12-23.md.
       - Read the rank from the g# column, not the # column. The leading # is a
         client-side row counter that resets to 1 under any search or filter,
         so a re-read that searches for a name and copies the first number will
         publish a rank of 1. g# is the real position; sorting all rows by
         Total EAS reproduces it exactly (8 Oct: 1 to 1014, no gaps, 0
         mismatches; 21 Oct: 1 to 706, likewise).
       - The board no longer prints a country column. Read the country with its
         own search: on 21 Oct "country:nigeria" returned exactly the four in
         EAS_READING, and every other African country (66 searches, spelling
         variants and "africa" included) returned no African rows (only
         "country:south" returns any: South Korea's 18). "country:niger"
         returns the same four, because the search matches substrings, so a
         hit there is Nigeria, not Niger. On 8 Oct it had returned seven, and
         on 30 Sep three (Burna Boy, WizKid and Asake). Rema, Davido, Omah Lay
         and Fireboy DML arrived when the board grew from 696 names to 1,014,
         some time between the 30 Sep and 8 Oct reads. It then shrank to 706:
         the Wayback snapshot of 12 Oct 2026 09:21 UTC already has 703 rows
         (19 Oct: 705), so between the 8 Oct read and that morning. On 21 Oct
         every row is at or above 10,000,000 (the last, Rema, 10,005,000), and
         all 309 names that left were below 10,000,000 on 8 Oct, Davido, Omah
         Lay and Fireboy DML among them; the page states no floor and gives no
         reason. Whether the board shows more than three rows is Paul's call;
         `shown` holds it. On 12 Dec he asked for the top five ("also update
         eas units top 5"), and that day the board had exactly five African
         artists, so all five show.
       - Check each row's identity by the Spotify id in its edit link against
         app/data/spotify.ts (8 Oct: all seven match; 21 Oct: all four match,
         and no other id in that file is on the board).
       - CSPC check, against a negative control rather than assumed: for all
         four, the studio-album, other-LP, physical-single and digital-single
         columns read 0 and Total EAS equals the streaming figure to the digit.
         Neighbours who DO have studies render non-zero in the same read (21
         Oct: Jung Kook, rank 536, 3,075,000 studio; Carly Rae Jepsen, rank 542,
         1,812,000 studio and 31,940,000 digital singles). Board-wide on 21 Oct,
         209 of the 706 had all-zero sales columns and 497 a completed study
         (8 Oct: 544 of 1,014, and 470; 30 Sep: 236 of 696, and 460).
         ChartMasters makes no claim about African artists on that page.
       - Previous readings. 24 Sep: 15,280,000 (534) to 14,956,000 (538). 30
         Sep: 15,341,000 (532) to 15,002,000 (538), streams stamped 28 Sep,
         Asake 11,445,000 (638). 8 Oct: 15,414,000 (533) to 15,060,000 (538),
         stamped 6 Oct, lead 354,000; Asake 11,445,000 (638), Rema 9,921,000
         (704), Davido 9,307,000 (718), Omah Lay 7,423,000 (775), Fireboy DML
         5,445,000 (854); Akon 16,777,000 (502); Beéle 11,071,000 (657). By the
         21 Oct read Burna gained 125,000 and Wizkid 99,000. Burna's g# went
         from 533 to 530: he passed X JAPAN, Melanie Martinez, Martin Garrix and
         Pharrell Williams (X JAPAN by 2,000, on 15,537,000), and Jay Chou,
         whose total went from 1,900,000 to 21,452,000 with a completed study,
         went above him. Wizkid stays 538 (he passed SPEED; Jay Chou went
         above). Asake's stamp has not moved from 18 Sep since the 24 Sep read,
         and neither has his 11,445,000, so ten rows passed him (g# 638 to
         648): eight that were just below him on 8 Oct, Jay Chou, and Uttam
         Singh, a new row. Rema's 704 to 706 is Jay Chou, Uttam Singh and
         Laufey going above him and Lost Frequencies falling below.
         21 Oct: 15,539,000 (530) to 15,159,000 (538), stamped 19 Oct, lead
         380,000; Asake 11,445,000 (648), Rema 10,005,000 (706); Akon
         16,887,000 (502); Beéle 11,153,000 (659); 706 rows. By the 4 Nov read
         (the board's dateModified 2026-11-04T01:56:43, streams stamped 2 Nov)
         Burna gained 133,000 and Wizkid 107,000, so the lead is 406,000;
         "country:nigeria" again returns exactly the four, and of the 50 other
         searches run that day only "country:niger" (a substring of Nigeria)
         returns an African row, the same four. Asake's stamp
         and total still have not moved (g# 648 to 652). The board grew by two
         names, Lost Frequencies and Yandel.
         4 Nov: 15,672,000 (530) to 15,266,000 (539), stamped 2 Nov, lead
         406,000; Asake 11,445,000 (652), Rema 10,091,000 (706); Akon
         17,007,000 (500); Beéle 11,241,000; 708 rows. By the 12 Dec read (the
         board's dateModified 2026-12-12T21:09:16, streams stamped 10 Dec)
         Burna gained 356,000 and Wizkid 299,000, so the lead is 463,000, and
         Burna Boy is past 16,000,000. The board grew from 708 names to 733,
         and "country:nigeria" now returns five: Tems arrived at 664, on
         11,357,000, stamped 10 Dec, streaming-only (her Spotify id matches
         app/data/spotify.ts). Of the 70 other searches run that day only
         "country:niger" (a substring of Nigeria) returns an African row, the
         same five. Asake's stamp and total still have not moved (g# 652 to
         662). "genre:afrobeats" now returns Burna Boy, Beéle, Asake, Tems and
         Rema: WizKid is no longer tagged Afrobeats.
       - Nationality decides who counts (Paul, 17 Sep 2026): an artist's
         nationality and where the career sits, not parentage or birthplace.
         Akon (rank 502, ahead of Burna Boy) is tagged United States by
         ChartMasters and is an American artist, as GIMS is French (tagged
         France on the board; Aya Nakamura, also French, was on it on 8 Oct
         and is not on the 21 Oct board). French Montana (United States), Sade
         and Dido (United Kingdom) and DJ Khaled (United States) are on the
         board and are not African artists either (each re-checked by country
         search on 21 Oct). Beéle, tagged Afrobeats, is tagged Colombia. The
         two leaders have traded this lead before, so re-read it rather than
         assume. */
    source: easSource,
  },
  {
    id: "spotify-top-artists-peak",
    title: "Highest peak on Spotify's Global Weekly Top Artists chart",
    meta: "Spotify Weekly Top Artists · Nigerian artists · all-time peak",
    scope: "NIGERIA",
    sources: [p2Read("Spotify Charts", SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK.readOn), p2AsOf("chart-tracking accounts", WEEKLY_PEAK_PEERS_AS_OF)],
    layout: "list",
    entries: weeklyPeakEntries,
    note: `Burna Boy hit a new career peak of No. ${SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK.rank} on Spotify's Global Weekly Top Artists chart in the week of ${WEEKLY_PEAK_WEEK}, on the back of the “Dai Dai” run. Note the scope: this is a NIGERIAN ranking, not an African one — Tyla is absent from it, and her peak monthly-listeners figure (46.58M) is higher than Tems' (45.58M), who places No. 105 here, so a full African list would very likely include her.`,
    source: `Best all-time peak on Spotify's Weekly Top Artists: Global chart. Burna Boy's No. ${SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK.rank}, on the chart for the week of ${WEEKLY_PEAK_WEEK}, is read on Spotify Charts itself (charts.spotify.com), last on ${monthYear(SPOTIFY_TOP_ARTISTS_WEEKLY_PEAK.readOn)}; the other four peaks are as chart-tracking accounts published them in ${monthLong(WEEKLY_PEAK_PEERS_AS_OF)}. Nigerian artists only — the underlying list does not cover the rest of Africa.`,
  },
  {
    // Approved 7 Oct 2026. Nothing here is typed: rows, note and source are
    // built from SPOTIFY_TOP_ARTISTS_DAILY above, where the read, its method
    // and its nationality calls are kept. It sits beside the weekly-peak board
    // it complements; tests/spotifyTopArtistsDays.test.ts holds both.
    id: "spotify-top-artists-days",
    title: "Most days on Spotify's Global Daily Top Artists chart",
    meta: "Spotify Daily Top Artists Global · African artists · total days",
    scope: "AFRICA",
    sources: [p2ChartDated("Spotify Charts", SPOTIFY_TOP_ARTISTS_DAILY.chartDate)],
    layout: "list",
    entries: topArtistsDaysEntries,
    note: topArtistsDaysNote,
    source: topArtistsDaysSource,
  },
];

/**
 * The 2026 streaming row quotes the spread between its top three, and the stats
 * bot rewrites those three values most days — so a typed spread is wrong within
 * a day of being written. It said "about 53 million" against an actual 38.
 *
 * Resolved here rather than in the literal above because the bot finds each row
 * by the `/* live:… *\/` marker that must sit immediately before it; hoisting
 * the entries into consts to make them readable would move those markers and
 * silently redirect the daily write into the 2025 historical row. The note
 * carries a token instead, and nothing about the array shape changes.
 */
/** "2026-09-22" → "22 September 2026". Exported because the phone's year
 *  board prints the same stamp beside the running year's figures, and a
 *  second copy of this would be a second way to write a date. */
export const asOfLabel = (iso: string): string => {
  const [y, m, d] = iso.split("-").map(Number);
  return `${d} ${["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"][m - 1]} ${y}`;
};

/** "1.886B" → 1,886,000,000 and "998M" → 998,000,000; NaN for anything else.
 *  The bot writes these rows in billions today, but a row that slips under a
 *  billion is written in millions, and a bare parseFloat would read "998M" as
 *  998 billion. */
export const streamsOf = (value?: string): number => {
  const m = /^(\d+(?:\.\d+)?)([BM])$/.exec(value ?? "");
  return m ? parseFloat(m[1]) * (m[2] === "B" ? 1e9 : 1e6) : NaN;
};

const capitalise = (s: string) => s.charAt(0).toUpperCase() + s.slice(1);

/**
 * The 2026 row's opening sentence, counted from the row's own values.
 *
 * Both counts are thresholds on the five figures the bot writes each day, so
 * both are derived: the note said "three are past a billion and a half" and was
 * still saying it with four rows past 1.5B. The billion count can only speak for
 * the board's own five — the top five, so if the fifth is past a billion, "five"
 * is what the board can vouch for.
 *
 * `order` is the "with Burna Boy ahead of …" phrase and `spread` the top three's
 * gap in millions; both are computed by the loop below.
 */
export function billionsSentence(values: number[], order: string, spread: number): string {
  const pastBillion = values.filter((v) => v >= 1e9).length;
  const pastHalf = values.filter((v) => v >= 1.5e9).length;
  const lead =
    pastBillion === 0
      ? "No African artist has passed a billion Spotify streams in 2026 yet"
      : pastBillion === 1
        ? "One African artist has passed a billion Spotify streams in 2026 so far"
        : `${capitalise(cardinalWord(pastBillion))} African artists have passed a billion Spotify streams in 2026 so far`;
  // Exactly the three the order names: one clause carries both.
  if (pastHalf === 3) {
    return `${lead} — and three are past a billion and a half, ${order}, the three of them separated by about ${spread} million.`;
  }
  const half =
    pastHalf === 0
      ? ""
      : pastHalf === 1
        ? " — and one is past a billion and a half"
        : pastHalf === values.length
          ? ` — and all ${cardinalWord(pastHalf)} are past a billion and a half`
          : ` — and ${cardinalWord(pastHalf)} are past a billion and a half`;
  return `${lead}${half}. The top three are separated by about ${spread} million, ${order}.`;
}

/**
 * Who on a board is past a mark, at the precision the board prints. The rows
 * are the bot's three-decimal strings, ROUNDED (toFixed), so two equal strings
 * can hide either order and "2.000B" can be 1,999.5 million: only a strictly
 * larger printed figure is past. A crossing is called up to half a million —
 * well under a day's streams — late, and never early.
 */
export function pastMark(entries: RankEntry[], mark: number): string[] {
  return entries.filter((e) => streamsOf(e.value) > mark).map((e) => e.name);
}

/** "A", "A and B", "A, B and C". */
const listNames = (names: string[]): string =>
  names.length < 2 ? names.join("") : `${names.slice(0, -1).join(", ")} and ${names[names.length - 1]}`;

/** "1.986B" → "1.986 billion". */
const inWords = (value?: string): string => (value ?? "").replace(/B$/, " billion").replace(/M$/, " million");

/** The year a record row holds, and who on a later row is past it. */
export interface StreamsRecord {
  name: string;
  value: string;
  year: string;
  /** Names on the first later row with anyone past the record, and that row. */
  passedBy: string[];
  passedIn?: string;
  passedInProgress?: boolean;
}

/** The record the 2025 row holds — the biggest streaming year by an African
 *  artist on Spotify, as its note says — against every later row. */
export function streamsRecordOf(rows: RankRow[], year = "2025"): StreamsRecord | null {
  const row = rows.find((r) => r.label === year);
  const top = row?.entries[0];
  if (!top?.value) return null;
  const mark = streamsOf(top.value);
  const later = rows
    .filter((r) => Number(r.label) > Number(year))
    .sort((a, b) => Number(a.label) - Number(b.label))
    .find((r) => pastMark(r.entries, mark).length > 0);
  return {
    name: top.name,
    value: top.value,
    year,
    passedBy: later ? pastMark(later.entries, mark) : [],
    passedIn: later?.label,
    passedInProgress: later?.inProgress,
  };
}

/** The 2025 row's note: the record, and — once a later row is past it, never
 *  before — who passed it. */
export function recordNote2025(rec: StreamsRecord): string {
  const set = `${rec.name}'s ${inWords(rec.value)} streams set`;
  if (!rec.passedBy.length) return `${set} a record for the biggest streaming year ever by an African artist on Spotify.`;
  return `${set} the record for the biggest streaming year by an African artist on Spotify — passed in ${rec.passedIn} by ${listNames(rec.passedBy)}${rec.passedInProgress ? ", with the year still running" : ""}.`;
}

/**
 * The running row's marks, from its own rows: empty until a row is past the
 * record year or two billion, and then a sentence (with a trailing space, so
 * the note's template reads the same either way). Burna Boy stood 32 million
 * short of the first and 46 million short of the second on 8 Oct 2026 — a
 * typed line would have been written early or remembered late.
 */
export function runningYearMarks(entries: RankEntry[], rec: StreamsRecord | null, runningYear: string): string {
  if (!rec) return "";
  const pastRecord = pastMark(entries, streamsOf(rec.value));
  const pastTwo = pastMark(entries, 2e9);
  const has = (n: string[]) => (n.length === 1 ? "has" : "have");
  const record = `${rec.year}'s ${inWords(rec.value)}, the biggest streaming year by an African artist on Spotify before ${runningYear}`;
  if (pastTwo.length && pastTwo.length === pastRecord.length && pastTwo.every((n) => pastRecord.includes(n))) {
    return `${listNames(pastTwo)} ${has(pastTwo)} already passed two billion, and with it ${record}. `;
  }
  const out: string[] = [];
  if (pastRecord.length) out.push(`${listNames(pastRecord)} ${has(pastRecord)} already passed ${record}.`);
  if (pastTwo.length) out.push(`${listNames(pastTwo)} ${pastTwo.length === 1 ? "is" : "are"} past two billion.`);
  return out.length ? `${out.join(" ")} ` : "";
}

const streamsBox = statBoxes.find((b) => b.id === "most-streamed-african-artist");
/** The 2025 record and who, if anyone, has passed it — read by this page's
 *  intro and /records/visualized, so no page decides it on its own. */
export const streamsRecord2025 = streamsRecordOf(streamsBox?.rows ?? []);

for (const box of statBoxes) {
  for (const row of box.rows ?? []) {
    if (!row.note || !/\{\{(billions|asOf)2026\}\}/.test(row.note)) continue;
    // The date the bot last wrote beside the values; the note never carries a
    // typed one, because a typed date is stale the morning after it is typed.
    row.note = row.note.replace("{{asOf2026}}", row.asOf ? asOfLabel(row.asOf) : "the latest reading");
    const m = row.entries.map((e) => streamsOf(e.value)).filter((n) => !Number.isNaN(n));
    const spread = Math.round((Math.max(...m.slice(0, 3)) - Math.min(...m.slice(0, 3))) / 1e6);
    // The order sentence follows the rows, which the bot keeps sorted by value
    // and marks joint where a gap is inside the method's resolution — a joint
    // row is never called a lead, in either direction.
    const top = row.entries.slice(0, 3);
    const [first, second, third] = top.map((e) => e.name);
    const t1 = Boolean(top[1]?.tie);
    const t2 = Boolean(top[2]?.tie);
    const order = t1 && t2
      ? `with ${first}, ${second} and ${third} joint first`
      : t1
        ? `with ${first} and ${second} joint first and ${third} third`
        : t2
          ? `with ${first} first and ${second} and ${third} joint second`
          : third === "Burna Boy"
            ? `with Burna Boy third behind ${first} and ${second}`
            : second === "Burna Boy"
              ? `with Burna Boy second behind ${first} and ahead of ${third}`
              : `with Burna Boy ahead of ${second} and ${third}`;
    row.note = row.note.replace("{{billions2026}}", billionsSentence(m, order, spread));
    row.note = row.note.replace("{{marks2026}}", runningYearMarks(row.entries, streamsRecord2025, row.label ?? "this year"));
  }
  for (const row of box.rows ?? []) {
    if (row.note?.includes("{{record2025}}")) {
      row.note = streamsRecord2025 ? recordNote2025(streamsRecord2025) : "";
    }
  }
}
