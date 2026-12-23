/**
 * Launch day (S2, handoff §8): the Afrobeats Board's pages moved to
 * faveiq.com/afrobeats. This file is the one statement of what moved and
 * where to. Three things answer from it:
 * - next.config.mjs's 308s: its FAVEIQ_REDIRECTS block, and the reverse-order
 *   pair list scripts/build-compare-redirects.mjs writes from `pairStays`;
 * - every link a page that stays here draws into the moved section
 *   (`siteHref`);
 * - tests/faveiqMove.test.ts, which holds Next's own reading of those
 *   redirects to it, address by address.
 *
 * What moved, path for path, with the query and fragment kept:
 * - /afrobeats and everything under it → https://faveiq.com/afrobeats/…;
 * - /compare, the tool, with any query → https://faveiq.com/afrobeats/compare;
 * - /compare/in and /compare/in/<country> → https://faveiq.com/afrobeats/compare/in/…;
 * - /compare/<a>-vs-<b>, unless Burna Boy is one of the two → FaveIQ's twin.
 *   The reverse order goes straight to the pair's canonical order there
 *   (pairSlug, which FaveIQ's pages use too), never through a second hop;
 * - /records/tours/revenue/countries → https://faveiq.com/afrobeats/box-office/countries;
 * - /records/africas-biggest → https://faveiq.com/africas-biggest (23 Dec 2026): every African
 *   artist alike there, read from this site's /api/v1/africas-biggest.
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
 * What stays: everything else. That covers:
 * - Burna Boy's 24 pairs, asked either way round (the reverse order still
 *   redirects here, to /compare/burna-boy-vs-<artist>), where the canonicals
 *   of FaveIQ's copies point;
 * - his own pages;
 * - /records/tours/revenue, reshaped to his own shows;
 * - /methodology.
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

const BURNA = "burna-boy";

/** A /compare/<pair> segment that stays here: Burna Boy is one of the two. */
export const pairStays = (pair: string) => pair.startsWith(`${BURNA}-vs-`) || pair.endsWith(`-vs-${BURNA}`);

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
  if (path.startsWith("/compare/")) {
    const pair = path.slice("/compare/".length).split("/")[0];
    return pairStays(pair) ? null : to(`/afrobeats${path}`);
  }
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
  const twin = page ? movedTo(page) : null;
  if (!twin?.startsWith(`${FAVEIQ_ORIGIN}/afrobeats`) && twin !== `${FAVEIQ_ORIGIN}/africas-biggest`) return null;
  return `${FAVEIQ_ORIGIN}/api/og${twin.slice(FAVEIQ_ORIGIN.length)}/og.png`;
}

/** A link's href on a page that stays here: the FaveIQ address where it
 *  points into the moved section, otherwise as given. */
export const siteHref = <T extends string>(href: T): T | FaveiqAddress => movedTo(href) ?? href;
