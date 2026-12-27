/**
 * The mobile nav sheet's contents.
 *
 * From designs/desktop/App States.dc.html, panel G. Three groups by depth —
 * Browse, Deep data, The site — covering 22 of the 27 routes. The five it
 * leaves out are third-level (`/records/tours/*`, `/music/[song]`) and reached
 * from their parent page; `/search` is the field at the top of the sheet.
 *
 * This is a SERVER module. The sheet itself is a client component and takes
 * the finished array as a prop, so none of the data below reaches the browser
 * bundle — only the ~22 label/href/meta strings it produces.
 *
 * Every `meta` is derived. The mockup's own figures (22 updates, 65 live No.1s)
 * were a snapshot for checking against, not values to copy — see the handoff's
 * NUMBERS-AND-STATES.md.
 */

import { totalAwards } from "../data/certifications";
import { sweptArtists } from "../data/afrobeats";
import { timelineEntryCount } from "../data/timeline";
import { onThisDayDays } from "./onThisDay";
import { chartEntryCount } from "../data/charts";
import { totalWins } from "../data/awards";
import { tours } from "../data/tours";
import { firstsCount } from "../data/firsts";
import { carCount } from "../data/cars";
import { screenCount } from "../data/filmTvBrands";
import { updates } from "../data/updates";
import { albums, eps, compilations } from "../data/albums";
import { liveNumberOnes } from "../data/liveCharts";
import { comparableArtists } from "./certUnits";
import { recordBooks } from "./recordBooks";
import { africaBoards } from "./africaBoards";
import { findings } from "./analysisFindings";
import { API_VERSION, lastUpdated } from "./api";
import { faqs } from "../data/faqs";
import { stats as byTheNumbers } from "../data/byTheNumbers";
import { JUMP as visualizedCharts } from "./visualizedSections";
import { enGbDate } from "./dates";
import { siteHref } from "./faveiqMove";

export interface NavRow {
  label: string;
  href: string;
  /** Right-hand figure. Empty string renders no count. */
  meta: string;
  /** The label's language when it is not the sheet's English. */
  lang?: string;
}

export interface NavGroup {
  name: string;
  items: NavRow[];
}

const releaseCount = albums.length + eps.length + compilations.length;

/** Declared first so the "Records" row can advertise its own length. */
const deepData: NavRow[] = [
  { label: "Official charts", href: siteHref("/records/charts"), meta: String(chartEntryCount) },
  { label: "Awards", href: siteHref("/records/awards"), meta: `${totalWins} wins` },
  { label: "Tours & live", href: siteHref("/records/tours"), meta: `${tours.length} tours` },
  { label: "Firsts", href: siteHref("/records/firsts"), meta: String(firstsCount) },
  { label: "Africa's biggest", href: siteHref("/records/africas-biggest"), meta: String(africaBoards.length) },
  { label: "By the numbers", href: "/records/by-the-numbers", meta: String(byTheNumbers.length) },
  { label: "Film, TV & brands", href: siteHref("/records/film-tv-brands"), meta: String(screenCount) },
  { label: "Cars", href: "/records/cars", meta: `${carCount} cars` },
  { label: "Visualized", href: "/records/visualized", meta: `${visualizedCharts.length} charts` },
];

export const navGroups: NavGroup[] = [
  {
    name: "Browse",
    items: [
      { label: "Home", href: "/", meta: "" },
      { label: "Music", href: "/music", meta: `${releaseCount} releases` },
      { label: "Certifications", href: siteHref("/certifications"), meta: String(totalAwards()) },
      // "Books" is the hub's own word for the record pages it lists — the
      // same array the hub renders (app/lib/recordBooks.ts), so this row and
      // the hub can never disagree (they did: 8 here, 14 there).
      { label: "Records", href: siteHref("/records"), meta: `${recordBooks.length} books` },
      { label: "Live charts", href: siteHref("/live-charts"), meta: `${liveNumberOnes} No. 1s` },
      // The board's own count: the swept artists plus Burna Boy, as /afrobeats
      // prints "One rule, <N> verified artists". This read 15 beside Compare's
      // "16 artists" until 24 Sep 2026.
      { label: "The Afrobeats Board", href: siteHref("/afrobeats"), meta: String(sweptArtists.length + 1) },
      // 12 Sep 2026: +/compare. Paul asked for it in the mobile nav; the row
      // advertises the artists it can set against each other, derived.
      { label: "Compare", href: siteHref("/compare"), meta: `${comparableArtists.length} artists` },
      { label: "Updates", href: "/updates", meta: String(updates.length) },
    ],
  },
  { name: "Deep data", items: deepData },
  {
    name: "The site",
    items: [
      { label: "The Dai Dai story", href: "/dai-dai", meta: "" },
      // The Spanish edition, listed in its own language so a Spanish reader
      // recognises it. It had exactly one inbound link (from the English
      // page), which is thin for a page whose whole job is ranking in Spanish.
      { label: "Dai Dai en español", href: "/dai-dai/es", meta: "ES", lang: "es" },
      { label: "Stat cards", href: "/share", meta: "" },
      // 26 Sep 2026: +/embed, beside the stat cards as it is in the home
      // footer's "The site" column — the footer is hidden on phones, and this
      // group is its phone counterpart.
      { label: "Embed stats", href: "/embed", meta: "" },
      { label: "Career timeline", href: siteHref("/timeline"), meta: String(timelineEntryCount) },
      // 26 Sep 2026: +/on-this-day, beside the timeline it re-files by date;
      // the row counts the calendar's dated days, as the calendar does.
      { label: "On this day", href: "/on-this-day", meta: `${onThisDayDays.length} dates` },
      { label: "About", href: "/about", meta: "" },
      { label: "Analysis", href: "/analysis", meta: String(findings.length) },
      { label: "Methodology", href: "/methodology", meta: "" },
      { label: "About the curator", href: "/curator", meta: "" },
      { label: "Press & data kit", href: "/press", meta: "" },
      { label: "API", href: "/api", meta: API_VERSION },
      { label: "FAQ", href: "/faq", meta: String(faqs.length) },
      { label: "Contact", href: "/contact", meta: "" },
    ],
  },
];

/** Every route the sheet links to, for the coverage test. */
export const navRoutes = navGroups.flatMap((g) => g.items.map((i) => i.href));

/**
 * The sheet's search placeholder — "Search 221 certs, 260 entries…".
 * The two figures are the site's headline datasets, derived like the rest.
 */
export const navSearchHint = `${totalAwards()} certs, ${chartEntryCount} entries`;

/**
 * The one placeholder every search field reads: the sheet's pill, the header's
 * palette and the /search page's field. They read three different things, the
 * palette "Search charts, awards, cars, FAQ…" and /search "Songs, records,
 * countries, awards, pages…" (design review SH-20, 8 Oct 2026). "certs" rather
 * than "certifications" because the sheet's pill is the tight one: at 320px it
 * already ends in an ellipsis (tests/ui/navSheetSearchOneLine.test.tsx).
 */
export const searchPlaceholder = `Search ${navSearchHint}…`;

/** The footer's status line: when the data was last verified. */
export const navUpdated = enGbDate(new Date(lastUpdated), {
  day: "numeric",
  month: "short",
  year: "numeric",
  timeZone: "UTC",
});
