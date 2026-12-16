import {
  allChartItems,
  albumCharts,
  CHART_COUNTRIES,
  numberOnes,
  numberOneCountryCount,
  chartCountryCount,
} from "../data/charts";
import {
  allItems,
  albums as certAlbums,
  totalAwards,
  countryCount as certCountries,
  COUNTRIES as CERT_COUNTRIES,
} from "../data/certifications";
import { songs, songBySlug, daiDaiStoryPage } from "../data/songs";
import { awardRank, platinumsWord, plusWord } from "./awardName";
import { headlineAward } from "./headlineAward";
import { albums as studioAlbums } from "../data/albums";
import { revenueShows } from "../data/tourRevenue";
import { firstGroups } from "../data/firsts";
import { liveCharts } from "../data/liveCharts";
import { tours } from "../data/tours";
import { sameTitle, titleKey } from "./titleKey";
import { albumPagePath } from "./releasePages";
import { isRecentNumberOne, recentNumberOneTitle } from "./recentNumberOnes";
import { coverFor } from "./covers";
import { spotifyImage } from "./spotifyImage";
import { count } from "./plural";

/**
 * Everything the homepage sections need, derived.
 *
 * The prototype carries literal values so it could render standalone — "221",
 * "24 certs", "UK No. 5". Those are a snapshot to check against, never a source
 * to copy, so each is computed from app/data here.
 */

// ── The certifications ledger ──────────────────────────────────────────────
const TIER_ORDER = ["Diamond", "Platinum", "Gold", "Silver"] as const;
export type Tier = (typeof TIER_ORDER)[number];

export interface LedgerRow {
  rank: string;
  title: string;
  credit: string;
  /** The highest award with its multiplier, e.g. "4× Platinum". */
  award: string;
  year: string;
  top: Tier;
  countries: number;
  /** The country holding the row's highest tier (fix 103): its flag and the
   *  site's code for it. A register's plaque before a label's (the 7 Oct
   *  ruling, headlineAward); the first met wins a tie. */
  topMarket: { code: string; flag: string };
  certs: number;
  levels: Tier[];
}

const albumTitles = new Set(certAlbums.map((a) => titleKey(a.title)));

/**
 * The second line under each title. Albums say so; a release another artist
 * leads keeps that artist's billing; his own singles name the album they came
 * from, which is the fact a reader actually wants there.
 */
/** A track list's title without its guest: "Gum Body (feat. Jorja Smith)" is
 *  "Gum Body", "Killin Dem (with Zlatan)" is "Killin Dem". */
const bareTrack = (t: string) => t.replace(/\s*\((?:feat|with)\.?[^)]*\)\s*$/i, "");
/** A ledger title its album's track list spells another way:
 *  certifications.ts and charts.ts say "Onyeka (Baby)", Twice as Tall's track
 *  list "Onyeka", so the row read a bare "Burna Boy". */
const TRACK_LIST_TITLE: Record<string, string> = { "Onyeka (Baby)": "Onyeka" };
/** The studio album whose standard track list holds the title. */
const studioAlbumOf = (title: string) => {
  const listed = TRACK_LIST_TITLE[title] ?? title;
  return studioAlbums.find((a) => a.tracks.some((t) => sameTitle(bareTrack(t), listed)))?.title;
};

const creditFor = (item: (typeof allItems)[number]) => {
  if (albumTitles.has(titleKey(item.title))) return "Album";
  if (item.credit) return /^feat\./i.test(item.credit) ? `Burna Boy ${item.credit}` : item.credit;
  // The song page's album first; else the album whose track list holds it.
  // Only songs with a page were looked up, so "Gbona" and 33 more album
  // tracks read a bare "Burna Boy" beside "On the Low · African Giant"
  // (5 Oct 2026, core-16).
  const song = songs.find((sg) => sameTitle(sg.title, item.title));
  const album = song?.album ?? studioAlbumOf(item.title);
  return album ? `Burna Boy · ${album}` : "Burna Boy";
};

/** "4× Platinum" where a release is certified past 1×; plain tier otherwise;
 *  "4× Platinum + Gold" where the biggest one carries a half step on top
 *  (AMPROFON's combined notation — lib/awardName), and "Diamond (11×
 *  Platinum)" where it is a US Diamond. Ranked by awardRank. */
const topAward = (item: (typeof allItems)[number], top: Tier) => {
  const held = item.certs.filter((c) => c.level === top);
  if (!held.length) return top;
  const best = held.reduce((a, c) => (awardRank(c) > awardRank(a) ? c : a));
  return `${(best.x ?? 1) > 1 ? `${best.x}× ` : ""}${top}${platinumsWord({ platinums: best.platinums })}${plusWord({ plus: best.plus })}`;
};

/** Where a release's highest tier was awarded: among its plaques at that tier,
 *  the register's highest (headlineAward); every one a label's, the first. */
const topMarketOf = (item: (typeof allItems)[number], top: Tier) => {
  const atTop = item.certs.filter((c) => c.level === top);
  const pick = headlineAward(atTop, (c) => CERT_COUNTRIES[c.c]?.body) ?? atTop[0];
  return { code: pick.c, flag: CERT_COUNTRIES[pick.c]?.flag ?? "" };
};

export const ledgerRows: LedgerRow[] = [...allItems]
  .map((item) => {
    const levels = [...new Set(item.certs.map((c) => c.level))] as Tier[];
    const top = TIER_ORDER.find((t) => levels.includes(t)) ?? "Silver";
    return {
      title: item.title,
      credit: creditFor(item),
      award: topAward(item, top),
      year: item.year ? String(item.year) : "—",
      top,
      countries: new Set(item.certs.map((c) => c.c)).size,
      topMarket: topMarketOf(item, top),
      certs: item.certs.length,
      levels,
    };
  })
  .sort((a, b) => b.certs - a.certs || a.title.localeCompare(b.title))
  .map((r, i) => ({ ...r, rank: String(i + 1).padStart(2, "0") }));

export const certifiedReleaseTotal = allItems.length;
export const certTotal = totalAwards();
export const certCountryTotal = certCountries;

/** Tier totals for the "full picture" bars, largest first. */
export const tierTotals = TIER_ORDER.map((name) => {
  const count = allItems.reduce(
    (n, item) => n + item.certs.filter((c) => c.level === name).length,
    0
  );
  return { name, count, pct: Math.round((count / certTotal) * 100) };
});
export const largestTier = Math.max(...tierTotals.map((t) => t.count));

/**
 * Which releases hold a Diamond award, and from whom — the tier note in the
 * breakdown panel names them, so it must never drift from the data.
 */
const diamondItems = allItems.filter((i) => i.certs.some((c) => c.level === "Diamond"));
const diamondBodies = [
  ...new Set(
    diamondItems.flatMap((i) =>
      i.certs.filter((c) => c.level === "Diamond").map((c) => c.body ?? CERT_COUNTRIES[c.c].body)
    )
  ),
];
const diamondCountries = [
  ...new Set(
    diamondItems.flatMap((i) =>
      i.certs.filter((c) => c.level === "Diamond").map((c) => CERT_COUNTRIES[c.c].name)
    )
  ),
];
const listOf = (xs: string[]) =>
  xs.length < 2 ? xs.join("") : `${xs.slice(0, -1).join(", ")} and ${xs.at(-1)}`;

export const diamondCount = tierTotals.find((t) => t.name === "Diamond")?.count ?? 0;
export const diamondNote =
  diamondCount === 0
    ? ""
    : `All ${diamondCount === 1 ? "" : `${diamondCount} `}Diamond certification${
        diamondCount === 1 ? "" : "s"
      } come${diamondCount === 1 ? "s" : ""} from ${listOf(diamondBodies)}${
        diamondCountries.length === 1 ? ` (${diamondCountries[0]})` : ""
      } — ${listOf(diamondItems.map((i) => `\u201C${i.title}\u201D`))}.`;

// ── The No. 1 board ────────────────────────────────────────────────────────
// Official national charts ONLY — a country appears because a release reached
// No. 1 on that country's own chart, and the cell names the chart body.
//
// This used to blend in countries topping Spotify daily. The cells never
// actually showed one (there are more official No. 1 countries than the 24 the
// board holds), but the count underneath was the Spotify figure, so the board
// read "24 of 63" against a 29-country dataset and credited "Spotify daily"
// for rows that were all official. Platform positions belong on /live-charts,
// which is a different claim: charting now, versus having reached No. 1.
export interface BoardCell {
  code: string;
  flag: string;
  name: string;
  chart: string;
  isNew: boolean;
  /** NEW cells only: the cover of the song the feed reported topping here. */
  cover?: string;
  /** Its title, for the image's alt text. */
  coverTitle?: string;
}

const officialOnes: string[] = [];
for (const release of allChartItems) {
  for (const e of release.entries) {
    if (e.peak !== 1 || e.c === "GLB" || e.c === "GLBX") continue;
    if (!officialOnes.includes(e.c)) officialOnes.push(e.c);
  }
}

/** The release that most recently topped a country's official chart — the
 *  song a board cell should credit. Countries with several No. 1s (Nigeria
 *  has five) show the newest; countries only one song ever topped show that
 *  song, which is the only truthful choice. */
export function numberOneTitleFor(code: string): string | undefined {
  // Songs only: a No. 1 ALBUM belongs on the board solely through the curated
  // cells (the UK pair below). Without this filter, adding No Sign of
  // Weakness's Nigerian albums-chart No. 1 displaced "Love" from the Nigeria
  // cell — an album quietly stealing a song's spot the day its data arrived.
  const albumTitles = new Set(albumCharts.map((a) => a.title));
  const toppers = allChartItems.filter(
    (r) =>
      !albumTitles.has(r.title) &&
      r.entries.some((e) => e.c === code && e.peak === 1)
  );
  if (toppers.length === 0) return undefined;
  toppers.sort((a, b) => b.year - a.year);
  return toppers[0].title;
}

/** Countries at No. 1 right now on any tracked platform. Live charts only. */
export const liveNumberOneCountries = (() => {
  const seen = new Set<string>();
  for (const release of liveCharts) {
    for (const p of release.platforms) {
      for (const e of p.entries) if (e.position === 1) seen.add(e.country);
    }
  }
  return seen.size;
})();

/**
 * The song beside the live panel's figure, on both layouts (TodaysNumber on
 * desktop, the phone hero in MobileHome): its cover, its title under it and
 * its own page behind both. Paul, 13 Dec 2026: "change the homepage from
 * bigger to hello", so “Hello”, his single with No Limit, Tiakola and Skread
 * (out 11 Dec 2026). “Bigger”, his track on Grand Theft Auto VI: The Album,
 * held it from 19 Nov 2026, in place of “Dai Dai”, which had linked /dai-dai.
 * One slug, so the next swap is this line: a data/songs.ts page, or "dai-dai",
 * whose story is its own page (/dai-dai) and so not a songs.ts row. A slug
 * that is neither fails here, at build time, rather than drawing an empty
 * cover on the home page.
 */
export const HOME_FEATURED_SONG = "hello";

/** A featured slug's title, page and cover (HOME_FEATURED_SONG's resolver). */
export function featuredSong(slug: string): { title: string; href: string; cover: string } {
  if (`/${slug}` === daiDaiStoryPage.href) {
    return { title: daiDaiStoryPage.title, href: daiDaiStoryPage.href, cover: daiDaiStoryPage.cover };
  }
  const song = songBySlug(slug);
  if (!song) throw new Error(`HOME_FEATURED_SONG “${slug}” is not a song page in data/songs.ts, nor the Dai Dai story`);
  return { title: song.title, href: `/music/${song.slug}`, cover: song.cover };
}

export const homeFeaturedSong = featuredSong(HOME_FEATURED_SONG);

/** Countries where a release topped that country's own official chart. */
export const boardCountryTotal = officialOnes.length;
export const careerNumberOnes = numberOnes;
// The No. 1 board's button, both layouts (Paul, 24 Sep 2026). It read "All 46
// career No. 1s" directly under "Career total: 44 No. 1s across 30 countries",
// two different counts one line apart; it now says where the extra two come
// from. Both counts are the data's, and the clause goes when the globals do.
const globalNumberOnes = allChartItems.reduce(
  (n, r) => n + r.entries.filter((e) => e.peak === 1 && (e.c === "GLB" || e.c === "GLBX")).length,
  0,
);
export const careerNumberOnesLabel = `${careerNumberOnes} No. 1s${globalNumberOnes > 0 ? ", including Billboard's global charts" : ""}`;

// Countries the feed just reported topping lead the board — they are the reason
// to look at it — and only they carry the NEW mark.
const allBoardCells: BoardCell[] = [...officialOnes].reverse().map((code) => {
  const name = CHART_COUNTRIES[code].name;
  const isNew = isRecentNumberOne(name);
  // Every cell credits the song that topped the country — NEW cells take the
  // title from the feed item that reported it, the rest from the chart data
  // (most recent No. 1 wins, so Nigeria shows "Love", South Africa "Last
  // Last", and Dai Dai only the countries it actually topped).
  const title = (isNew ? recentNumberOneTitle(name) : undefined) ?? numberOneTitleFor(code);
  const art = title ? coverFor(title) : undefined;
  return {
    code,
    flag: CHART_COUNTRIES[code].flag,
    name,
    chart: CHART_COUNTRIES[code].body.replace(/\s*\(.*\)$/, ""),
    isNew,
    cover: art ? spotifyImage(art, 300) : undefined,
    coverTitle: title,
  };
});

// Curated at the margins (Aug 2026, Paul's call): Lebanon credits "We Pray" —
// Coldplay's Lebanese No. 1 with Burna — over the more recent "Dai Dai", and
// Panama and Luxembourg (the board's two most marginal charts) give up their
// visible slots so the UK, the biggest chart the catalogue has topped, can
// show both of its No. 1s: "Own It" on the Official Singles Chart and the
// "I Told Them…" album on the Official Albums Chart. All three remain real
// No. 1 countries and stay in the 31-count — they are just not among the 24
// cells shown. The board otherwise keeps its natural order.
function specialCell(title: string, chart: string): BoardCell {
  const art = coverFor(title);
  return {
    code: "UK",
    flag: CHART_COUNTRIES.UK.flag,
    name: "United Kingdom",
    chart,
    isNew: false,
    cover: art ? spotifyImage(art, 300) : undefined,
    coverTitle: title,
  };
}
export const ukSinglesCell = specialCell("Own It", "Official Singles Chart");
export const ukAlbumsCell = specialCell("I Told Them…", "Official Albums Chart");

function withOverrides(cell: BoardCell): BoardCell {
  if (cell.code === "LB") {
    const art = coverFor("We Pray");
    return { ...cell, cover: art ? spotifyImage(art, 300) : cell.cover, coverTitle: "We Pray" };
  }
  if (cell.code === "PA") return ukSinglesCell;
  if (cell.code === "LU") return ukAlbumsCell;
  return cell;
}

export const boardCells: BoardCell[] = allBoardCells
  .slice(0, 24)
  .map(withOverrides)
  // The tail already held a UK cell; the curation must never render it twice.
  .filter((c, i, arr) => arr.findIndex((x) => x.code === c.code && x.coverTitle === c.coverTitle) === i);

/** Countries the board shows, not cells: the UK holds two cells (a single and
 *  an album), so "Showing 24 of 30" counted it twice beside a country total. */
export const boardCountriesShown = new Set(boardCells.map((c) => c.code)).size;

/**
 * The one song the board's header names (fix 110): only while a single song
 * holds MORE than half the cells shown — "· 19 of them with “Dai Dai”" — and
 * nothing otherwise, so the clause never states a majority that is not there.
 * "Of them": k counts the cells shown, not every country the song topped
 * (live debug 15 Oct 2026, HA-6; Paul: "yes", question 15).
 */
export function boardDominantSong(cells: { coverTitle?: string }[]): { song: string; k: number } | null {
  const tally = new Map<string, number>();
  for (const c of cells) if (c.coverTitle) tally.set(c.coverTitle, (tally.get(c.coverTitle) ?? 0) + 1);
  const [song, k] = [...tally].sort((a, b) => b[1] - a[1])[0] ?? [];
  return song && k! > cells.length / 2 ? { song, k: k! } : null;
}
export const boardDominant = boardDominantSong(boardCells);

// ── The catalogue ──────────────────────────────────────────────────────────
/**
 * Counts read as words in this design's headings, not digits.
 *
 * Covers 0–99, because the designs spell out numbers well past twenty —
 * "Forty-nine milestones" on screen 15, "Fifty-eight documented appearances" on
 * screen 13. Anything larger stays a numeral: past a hundred the word is longer
 * than the figure and stops being easier to read.
 */
const WORDS = ["Zero","One","Two","Three","Four","Five","Six","Seven","Eight","Nine","Ten",
  "Eleven","Twelve","Thirteen","Fourteen","Fifteen","Sixteen","Seventeen","Eighteen","Nineteen","Twenty"];
const TENS = ["","","Twenty","Thirty","Forty","Fifty","Sixty","Seventy","Eighty","Ninety"];
export const numberWord = (n: number) => {
  if (!Number.isInteger(n) || n < 0 || n > 99) return String(n);
  if (n <= 20) return WORDS[n];
  const unit = n % 10;
  return unit === 0 ? TENS[Math.floor(n / 10)] : `${TENS[Math.floor(n / 10)]}-${WORDS[unit].toLowerCase()}`;
};

export const albumCards = [...studioAlbums]
  .sort((a, b) => a.year - b.year)
  .map((a) => {
    const rec = albumCharts.find((r) => sameTitle(r.title, a.title));
    const best = rec
      ? [...rec.entries].filter((e) => e.c !== "GLB" && e.c !== "GLBX").sort((x, y) => x.peak - y.peak)[0]
      : undefined;
    // The album's OWN plaques: "No Sign of Weakness" the title track is a
    // certified single, and a search of every release would hand it to the card.
    const cert = certAlbums.find((i) => sameTitle(i.title, a.title));
    return {
      title: a.title,
      // The album's own page (SH-02): every card opened /music.
      href: albumPagePath(a.title),
      year: a.year,
      cover: a.cover,
      peak: best ? `${best.c} No. ${best.peak}` : null,
      certs: cert ? count(cert.certs.length, "cert", "certs") : null,
    };
  });

// ── Career records ─────────────────────────────────────────────────────────
// This is his career-records section, so the per-show table is his shows only
// — revenueShows is a cross-artist African leaderboard.
export const topShows = revenueShows.filter((s) => s.artist === "Burna Boy").slice(0, 5);

const grossOf = (g?: string) => (g ? Number.parseFloat(g.replace(/[^0-9.]/g, "")) : 0);
export const topTour = [...tours].sort((a, b) => grossOf(b.gross) - grossOf(a.gross))[0];

/**
 * One headline first from each category, newest first.
 *
 * Sorting all of them by year would return five 2026 rows — every recent
 * milestone is from the World Cup run — which hides the career rather than
 * showing it. Taking the lead item per category gives the spread the design
 * shows, across stadiums, world stages, awards, charts and box office.
 */
// flatMap + slice, not `map(g => g.items[0])`: FirstGroup.items is a plain
// array, so a group left empty mid-edit put `undefined` into this list and the
// comparator below read `.year` off it — a TypeError at module scope, which is
// the whole homepage.
export const homeFirsts = firstGroups
  .flatMap((g) => g.items.slice(0, 1))
  .sort((a, b) => Number(b.year) - Number(a.year));

export { CERT_COUNTRIES };
