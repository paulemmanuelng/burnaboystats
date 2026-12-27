/**
 * Launch day (S2, handoff §8): the Afrobeats Board's pages moved to
 * faveiq.com/afrobeats. This file is the one statement of what moved and
 * where to. Three things answer from it:
 * - next.config.mjs's 308s: its FAVEIQ_REDIRECTS and BURNA_MOVED blocks, and the
 *   reverse-order pair list scripts/build-compare-redirects.mjs writes;
 * - every link a page that stays here draws into the moved section
 *   (`siteHref`), and every link anywhere into Burna Boy's pages that moved on
 *   27 Dec 2026 (`burnaHref`, which SiteLink applies);
 * - tests/faveiqMove.test.ts, which holds Next's own reading of those
 *   redirects to it, address by address.
 *
 * What moved, path for path, with the query and fragment kept:
 * - /afrobeats and everything under it → https://faveiq.com/afrobeats/…;
 * - /compare, the tool, with any query → https://faveiq.com/afrobeats/compare;
 * - /compare/in and /compare/in/<country> → https://faveiq.com/afrobeats/compare/in/…;
 * - /compare/<a>-vs-<b> → FaveIQ's twin (Burna Boy's 24 since 27 Dec 2026).
 *   The reverse order goes straight to the pair's canonical order there
 *   (pairSlug, which FaveIQ's pages use too), never through a second hop;
 * - /records/tours/revenue/countries → https://faveiq.com/afrobeats/box-office/countries;
 * - /records/africas-biggest → https://faveiq.com/africas-biggest (23 Dec 2026): every African
 *   artist alike there, read from this site's /api/v1/africas-biggest.
 * - Burna Boy's pages whose records FaveIQ has (27 Dec 2026, BURNA_MOVED), each to
 *   its FaveIQ page, and his 24 pairs, either way round, to FaveIQ's order. Paul,
 *   26 Dec: everything about Burna Boy that FaveIQ has goes to FaveIQ, the rest
 *   stays here.
 *
 * A moved page's share picture goes to the card FaveIQ draws for the same
 * page, with the query dropped (`movedPicture`; proxy.ts answers it):
 * - /afrobeats/wizkid/opengraph-image/<id>?<hash> → https://faveiq.com/api/og/afrobeats/wizkid/og.png
 *
 * Sent there, though it never had a page here: /faveiq → https://faveiq.com/,
 * and /faveiq/<path> → https://faveiq.com/<path>. Grok, asked about Davido's
 * certifications on 13 Dec 2026, credited FaveIQ's figures to
 * "burnaboystats.com/faveiq" and linked it, a 404 (Paul: "Fix that should be
 * faveiq.com").
 *
 * What stays: everything else. That covers his music, song and album pages,
 * By the Numbers, the cars, Visualized, the analysis, On This Day, Dai Dai,
 * the updates, the open API and /methodology.
 *
 * Kept free of the data (no comparePairs import), so the nav and footer lists
 * can call it without pulling the units engine into a client bundle. A pair
 * link is always written in canonical order, so links need no reordering.
 */

export const FAVEIQ_ORIGIN = "https://faveiq.com";

/** An address on FaveIQ, as the move gives it. */
export type FaveiqAddress = `${typeof FAVEIQ_ORIGIN}/${string}`;

/** FaveIQ's full box-office list, which the reshaped /records/tours/revenue links to. */
export const FAVEIQ_BOX_OFFICE = `${FAVEIQ_ORIGIN}/afrobeats/box-office`;

/**
 * Burna Boy's pages whose records FaveIQ has, each with its FaveIQ page (27 Dec
 * 2026). next.config.mjs's BURNA_MOVED is the same list, and
 * tests/faveiqMove.test.ts holds the two together. What has no FaveIQ page
 * stays: By the Numbers, the cars and Visualized, under /records, among them.
 */
export const BURNA_MOVED: Readonly<Record<string, `/${string}`>> = {
  "/certifications": "/afrobeats/burna-boy",
  "/records/charts": "/afrobeats/burna-boy/charts",
  "/live-charts": "/afrobeats/burna-boy/live",
  "/records": "/afrobeats/burna-boy/career",
  "/records/awards": "/afrobeats/burna-boy/career/awards",
  "/records/firsts": "/afrobeats/burna-boy/career/firsts",
  "/records/tours": "/afrobeats/burna-boy/career/tours",
  "/records/tours/festivals": "/afrobeats/burna-boy/career/festivals",
  "/records/tours/map": "/afrobeats/burna-boy/career/places",
  "/records/tours/revenue": "/afrobeats/burna-boy/career/biggest-shows",
  "/records/film-tv-brands": "/afrobeats/burna-boy/career/film-tv",
  "/timeline": "/afrobeats/burna-boy/career/timeline",
};

/** The FaveIQ address a burnaboystats path moved to, query and fragment
 *  kept, or null where the page stays. */
export function movedTo(href: string): FaveiqAddress | null {
  if (!href.startsWith("/") || href.startsWith("//")) return null;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  const rest = cut < 0 ? "" : href.slice(cut);
  // Every path below starts with its /, so each address is FaveIQ's origin and a path.
  const to = (p: string) => `${FAVEIQ_ORIGIN}${p}${rest}` as FaveiqAddress;
  if (path === "/afrobeats" || path.startsWith("/afrobeats/")) return to(path);
  if (path === "/compare") return to("/afrobeats/compare");
  if (path.startsWith("/compare/")) return to(`/afrobeats${path}`);
  // Every key starts with "/", so no key of Object's own can answer here.
  const burna = BURNA_MOVED[path];
  if (burna) return to(burna);
  const countries = "/records/tours/revenue/countries";
  if (path === countries || path.startsWith(`${countries}/`)) return to(`/afrobeats/box-office${path.slice("/records/tours/revenue".length)}`);
  if (path === "/records/africas-biggest") return to("/africas-biggest");
  if (path === "/faveiq") return to("/");
  if (path.startsWith("/faveiq/")) return to(path.slice("/faveiq".length));
  return null;
}

/** A page's share picture: its path, then /opengraph-image, then the id Next
 *  gives the picture, which changes whenever the card's figures do. */
const PICTURE = /^(.*)\/opengraph-image(?:\/[^/]+)?$/;

/**
 * Where a moved page's share picture lives now: the card FaveIQ draws for the
 * same page. Null where the page stays, or where the path is not a picture's.
 *
 * X keeps asking for the pictures of links posted before the move: 608 of its
 * 1,330 picture requests in the 23 hours to 07:36 on 16 Dec 2026. The pages'
 * own redirects sent them to the same path on FaveIQ, where no picture is.
 *
 * The address carries no query. FaveIQ answers a card address that has one
 * with a 404, and the old picture addresses all carry Next's "?<hash>".
 */
export function movedPicture(path: string): string | null {
  const page = PICTURE.exec(path)?.[1];
  // Burna Boy's pages moved by their exact address (27 Dec 2026), so each one's
  // own picture, beneath it, is still served here.
  if (page !== undefined && BURNA_MOVED[page] !== undefined) return null;
  const twin = page ? movedTo(page) : null;
  if (!twin?.startsWith(`${FAVEIQ_ORIGIN}/afrobeats`) && twin !== `${FAVEIQ_ORIGIN}/africas-biggest`) return null;
  return `${FAVEIQ_ORIGIN}/api/og${twin.slice(FAVEIQ_ORIGIN.length)}/og.png`;
}

/** A link's href on a page that stays here: the FaveIQ address where it
 *  points into the moved section, otherwise as given. */
export const siteHref = <T extends string>(href: T): T | FaveiqAddress => movedTo(href) ?? href;

/** One of Burna Boy's pairs, either way round. */
const BURNA_PAIR = /^\/compare\/(?:burna-boy-vs-[a-z0-9-]+|[a-z0-9-]+-vs-burna-boy)$/;

/**
 * A link's href wherever it is drawn: the FaveIQ address where it points at
 * one of Burna Boy's pages that moved on 27 Dec 2026 (BURNA_MOVED, and his
 * pairs), otherwise as given. SiteLink applies it to every link, because
 * hundreds of links name those pages, from data lists as well as literals.
 *
 * Links into what moved on launch day are wrapped where a page that stays
 * draws them (`siteHref`), so a page that moved then keeps those as they were.
 */
export function burnaHref<T extends string>(href: T): T | FaveiqAddress {
  const twin = movedTo(href);
  if (twin === null) return href;
  const cut = href.search(/[?#]/);
  const path = cut < 0 ? href : href.slice(0, cut);
  return BURNA_MOVED[path] !== undefined || BURNA_PAIR.test(path) ? twin : href;
}
