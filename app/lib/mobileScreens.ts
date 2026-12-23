/**
 * Which pieces of mobile chrome a route supplies for itself.
 *
 * Checked screen by screen against designs/mobile/Burna Boy Stats - Mobile.dc.html:
 *
 * - Every mobile screen except home opens with a sticky BACK BAR, which stands
 *   in for the site nav. Only routes whose screen actually draws one belong in
 *   BACK_BAR_ROUTES — otherwise hiding the nav would leave a page with no
 *   navigation at all.
 * - The five-tab bar is the bottom of nearly every screen, home included.
 *   Certifications is the single exception: it replaces the tab bar with a
 *   page action bar ("Make a stat card" plus a filter control).
 */

/** Screens with their own sticky back bar — the site nav hides on these. */
export const BACK_BAR_ROUTES = new Set<string>([
  "/certifications",
  "/timeline",
  "/afrobeats",
  // Screen 27's sticky search field stands in for the nav. It is NOT in
  // ACTION_BAR_ROUTES: the design keeps the five-tab bar at its foot.
  "/search",
  "/music",
  "/live-charts",
  "/records",
  "/records/charts",
  "/records/awards",
  "/records/firsts",
  "/records/film-tv-brands",
  "/records/cars",
  "/records/tours",
  "/records/tours/revenue",
  // Box office by country: back bar to the revenue board, and an action bar
  // back to every show ranked, as the board itself carries one.
  "/records/tours/revenue/countries",
  "/records/tours/festivals",
  "/records/tours/map",
  "/records/by-the-numbers",
  "/records/africas-biggest",
  "/records/visualized",
  // FAQ and Contact keep the five-tab bar, so neither is an ACTION_BAR route.
  "/faq",
  "/contact",
  // Naija @ 66 (Oct 2026) draws /contact's back bar and keeps the five tabs.
  "/naija66",
  "/about",
  "/updates",
  "/analysis",
  "/methodology",
  "/api",
  "/share",
  // Keeps the five-tab bar: four snippets to copy, so no single action for a
  // bottom bar to carry. Not an ACTION_BAR route.
  "/embed",
  "/dai-dai",
  // The calendar keeps the five-tab bar; its day pages are matched by
  // isOnThisDayPage below.
  "/on-this-day",
  // The pages about the site itself (design response items 42–44 and 58,
  // 30 Sep 2026). Each got a phone screen with its own back bar, and each
  // keeps the five-tab bar, as /about, /faq and /embed do: none has a single
  // main action for a bottom bar. So they are NOT ACTION_BAR routes.
  "/curator",
  "/press",
  "/analysis/spotify-unmerge",
]);

/**
 * Deep screens — the five-tab bar hides on all of these.
 *
 * NUMBERS-AND-STATES.md, "Tab bar vs action bar": the five-tab bar belongs to
 * screens 01–09, the top-level routes. Screens 10–27 are reached by a back
 * button, not lateral nav, so they get "an action bar or nothing" — and five of
 * them (awards, festivals, firsts, africa's biggest, visualized) get nothing,
 * because the screen is already the full list and the bar had nowhere to go.
 * They still belong in this set: the tab bar hides either way. Cars left this
 * set in September 2026 — see the note beside its old line.
 */
export const ACTION_BAR_ROUTES = new Set<string>([
  "/certifications",
  "/records/charts",
  "/records/awards",
  "/records/firsts",
  "/records/film-tv-brands",
  // NOT /records/cars: the September 2026 car-collection design (CARS-HANDOFF
  // §5.1–5.2) draws the five-tab bar under both the tiled index and every car
  // page, Records lit — a reader deep in the garage can still thumb straight to
  // home, music or certifications. The car pages are matched by isCarPage.
  "/records/tours",
  "/records/tours/revenue",
  "/records/tours/revenue/countries",
  "/records/tours/festivals",
  "/records/tours/map",
  "/records/by-the-numbers",
  "/records/africas-biggest",
  "/records/visualized",
  "/analysis",
  "/methodology",
  "/api",
  "/share",
  // NOT /dai-dai: Paul's call (9 Aug 2026) — the story pages carry the
  // standard five-tab footer, in English and in Spanish, instead of their own
  // action bar. They keep their back bar, so they stay in BACK_BAR_ROUTES.
]);

/**
 * Every deep screen under /music/ — a song page (screen 26), an album page
 * (/music/albums/<slug>) and the listeners map (/music/listeners) — draws its
 * own back bar and action bar. Song and album paths are dynamic, so none of
 * them can sit in the sets above; this predicate is their one home. `/music`
 * itself is screen 04 and keeps the five-tab bar, hence the trailing slash.
 */
const isSongPage = (pathname: string) => pathname.startsWith("/music/");

/**
 * The Afrobeats Board's pages — the grid, each artist, each artist's charts.
 *
 * They draw their own back bar, so the nav hides. They do NOT take an action
 * bar: Paul's call (17 Aug 2026) is that the board keeps the standard five-tab
 * footer, the same decision already made for the story pages, so a reader can
 * jump straight to home, music or certifications from any artist.
 */
const isBoardPage = (pathname: string) => pathname.startsWith("/afrobeats/");

/**
 * A board ARTIST page — /afrobeats/<slug>, not the hub, a chart board or a
 * live board — carries the Compare action bar since the compare page shipped
 * (MobileCerts `showActionBar`, 11 Sep 2026). Two pinned bars stacked at the
 * foot, the gold button half-hidden under the tab row (Paul, 12 Sep 2026:
 * "should only show the compare button in the bottom"). So the tab bar
 * stands down here, the way it does on /certifications, which has carried the
 * same bar all along. The chart and live boards keep the five tabs.
 */
const isBoardArtistPage = (pathname: string) => /^\/afrobeats\/[^/]+$/.test(pathname);

/**
 * A car page — /records/cars/<slug>. Its own back bar (back to the garage),
 * and the five-tab bar at its foot like the index above it.
 */
const isCarPage = (pathname: string) => pathname.startsWith("/records/cars/");

/**
 * An On this day page — /on-this-day/<day>. Its own back bar (back to the
 * calendar), and the five-tab bar at its foot like the calendar above it.
 */
const isOnThisDayPage = (pathname: string) => pathname.startsWith("/on-this-day/");

/**
 * The compare family — /compare, every /compare/<a>-vs-<b> pair page,
 * /compare/in and every /compare/in/<country> board. Each draws its own phone
 * back bar with the menu button (design review 8 Oct 2026, J2-12, fixes 48 and
 * 49: "‹ COMPARE", "‹ BY COUNTRY", "‹ {COUNTRY}", "‹ {A} VS {B}"), so the nav
 * hides below 900px. Each keeps the five-tab bar with Certs lit (ALSO in
 * MobileTabBar), so it is NOT an action-bar route.
 */
const isComparePage = (pathname: string) => pathname === "/compare" || pathname.startsWith("/compare/");

/**
 * Language editions inherit their parent screen's chrome.
 *
 * The sets above are exact-match, so /dai-dai/es did not count as /dai-dai and
 * the five-tab bar rendered UNDER the page's own action bar — two pinned bars
 * stacked at the foot of the Spanish page. A translation is the same screen in
 * another language, so it gets the same chrome.
 */
const LOCALES = new Set(["es"]);
const withoutLocale = (pathname: string) => {
  const parts = pathname.split("/");
  return LOCALES.has(parts[parts.length - 1]) ? parts.slice(0, -1).join("/") || "/" : pathname;
};

export const hasOwnMobileChrome = (pathname: string) =>
  BACK_BAR_ROUTES.has(withoutLocale(pathname)) ||
  isSongPage(pathname) ||
  isBoardPage(pathname) ||
  isCarPage(pathname) ||
  isOnThisDayPage(pathname) ||
  isComparePage(pathname);
export const hasOwnActionBar = (pathname: string) =>
  ACTION_BAR_ROUTES.has(withoutLocale(pathname)) || isSongPage(pathname) || isBoardArtistPage(pathname);
